import { useCallback, useState } from 'react';

export type PaymentMethod = 'card' | 'cash';

// One thing in a sale. A mushroom is picked from the catalog, bags are a count,
// and "other" is free text.
export interface SaleItem {
  id: string;
  type: 'mushroom' | 'bag' | 'other';
  mushroomId: string; // type 'mushroom'
  qty: number; // type 'bag'
  text: string; // type 'other'
}

// One sale. It can hold several items and has one price and one payment method.
export interface BookkeepingRecord {
  id: string;
  items: SaleItem[];
  // Kept as text so the field can be edited freely. Parse it when you add it up.
  price: string;
  payment: PaymentMethod;
}

// One market day: a date and every sale made that day.
export interface BookkeepingDay {
  id: string;
  date: string; // YYYY-MM-DD
  records: BookkeepingRecord[];
}

const STORAGE_KEY = 'mushroom-bookkeeping-days';
// The first version stored one flat list with no dates.
const LEGACY_KEY = 'mushroom-bookkeeping-records';

export function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

const newId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

function readArray(key: string): any[] | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function newItem(type: SaleItem['type']): SaleItem {
  return { id: newId(), type, mushroomId: '', qty: 1, text: '' };
}

// Early versions stored one mushroom per record in a `mushroomId` field.
function normalizeRecord(r: any): BookkeepingRecord {
  const items: SaleItem[] = Array.isArray(r.items)
    ? r.items
    : [{ ...newItem('mushroom'), mushroomId: r.mushroomId ?? '' }];
  return { id: r.id ?? newId(), items, price: r.price ?? '', payment: r.payment ?? 'card' };
}

function loadDays(): BookkeepingDay[] {
  const stored = readArray(STORAGE_KEY);
  const days = stored?.map((d) => ({ ...d, records: (d.records ?? []).map(normalizeRecord) }));
  if (days) return days;
  // Move old undated records into one day so nothing is lost.
  const legacy = readArray(LEGACY_KEY);
  if (legacy && legacy.length > 0) {
    return [{ id: newId(), date: todayISO(), records: legacy.map(normalizeRecord) }];
  }
  return [];
}

function save(days: BookkeepingDay[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(days));
  } catch {
    // localStorage unavailable. Records just won't persist.
  }
}

export function useBookkeeping() {
  const [days, setDays] = useState<BookkeepingDay[]>(loadDays);

  const update = useCallback((fn: (prev: BookkeepingDay[]) => BookkeepingDay[]) => {
    setDays((prev) => {
      const next = fn(prev);
      save(next);
      return next;
    });
  }, []);

  const addDay = useCallback(
    () => update((prev) => [...prev, { id: newId(), date: todayISO(), records: [] }]),
    [update]
  );

  const changeDate = useCallback(
    (dayId: string, date: string) =>
      update((prev) => prev.map((d) => (d.id === dayId ? { ...d, date } : d))),
    [update]
  );

  const deleteDay = useCallback(
    (dayId: string) => update((prev) => prev.filter((d) => d.id !== dayId)),
    [update]
  );

  const mapDay = (dayId: string, fn: (r: BookkeepingRecord[]) => BookkeepingRecord[]) =>
    update((prev) => prev.map((d) => (d.id === dayId ? { ...d, records: fn(d.records) } : d)));

  const addRecord = useCallback(
    (dayId: string) =>
      mapDay(dayId, (r) => [
        ...r,
        { id: newId(), items: [newItem('mushroom')], price: '', payment: 'card' },
      ]),
    [update]
  );

  const changeRecord = useCallback(
    (dayId: string, id: string, patch: Partial<Omit<BookkeepingRecord, 'id'>>) =>
      mapDay(dayId, (r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    [update]
  );

  // Change one sale based on its current state, for example to add or remove an item.
  const editRecord = useCallback(
    (dayId: string, id: string, fn: (r: BookkeepingRecord) => BookkeepingRecord) =>
      mapDay(dayId, (r) => r.map((x) => (x.id === id ? fn(x) : x))),
    [update]
  );

  const deleteRecord = useCallback(
    (dayId: string, id: string) => mapDay(dayId, (r) => r.filter((x) => x.id !== id)),
    [update]
  );

  return { days, addDay, changeDate, deleteDay, addRecord, changeRecord, editRecord, deleteRecord };
}
