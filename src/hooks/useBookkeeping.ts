import { useCallback, useState } from 'react';

export type PaymentMethod = 'card' | 'cash';

export interface BookkeepingRecord {
  id: string;
  mushroomId: string;
  // Kept as text so the field can be edited freely. Parse it when you add it up.
  price: string;
  payment: PaymentMethod;
}

const STORAGE_KEY = 'mushroom-bookkeeping-records';

function loadRecords(): BookkeepingRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function save(records: BookkeepingRecord[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  } catch {
    // localStorage unavailable. Records just won't persist.
  }
}

export function useBookkeeping() {
  const [records, setRecords] = useState<BookkeepingRecord[]>(loadRecords);

  const update = useCallback((fn: (prev: BookkeepingRecord[]) => BookkeepingRecord[]) => {
    setRecords((prev) => {
      const next = fn(prev);
      save(next);
      return next;
    });
  }, []);

  const addRecord = useCallback(() => {
    const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
    update((prev) => [...prev, { id, mushroomId: '', price: '', payment: 'card' }]);
  }, [update]);

  const changeRecord = useCallback(
    (id: string, patch: Partial<Omit<BookkeepingRecord, 'id'>>) =>
      update((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r))),
    [update]
  );

  const deleteRecord = useCallback(
    (id: string) => update((prev) => prev.filter((r) => r.id !== id)),
    [update]
  );

  return { records, addRecord, changeRecord, deleteRecord };
}
