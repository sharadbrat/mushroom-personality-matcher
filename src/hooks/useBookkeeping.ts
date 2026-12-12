import { useCallback, useState } from 'react';

export type PaymentMethod = 'card' | 'cash';

export interface BookkeepingRecord {
  id: string;
  mushroomId: string;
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

function loadDays(): BookkeepingDay[] {
  const days = readArray(STORAGE_KEY);
  if (days) return days;
  // Move old undated records into one day so nothing is lost.
  const legacy = readArray(LEGACY_KEY);
  if (legacy && legacy.length > 0) {
    return [{ id: newId(), date: todayISO(), records: legacy }];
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
      mapDay(dayId, (r) => [...r, { id: newId(), mushroomId: '', price: '', payment: 'card' }]),
    [update]
  );

  const changeRecord = useCallback(
    (dayId: string, id: string, patch: Partial<Omit<BookkeepingRecord, 'id'>>) =>
      mapDay(dayId, (r) => r.map((x) => (x.id === id ? { ...x, ...patch } : x))),
    [update]
  );

  const deleteRecord = useCallback(
    (dayId: string, id: string) => mapDay(dayId, (r) => r.filter((x) => x.id !== id)),
    [update]
  );

  return { days, addDay, changeDate, deleteDay, addRecord, changeRecord, deleteRecord };
}
