import { useMemo } from 'react';
import { mushrooms } from '../data/mushrooms';
import { useBookkeeping, type BookkeepingRecord, type PaymentMethod } from '../hooks/useBookkeeping';
import { useLanguage } from '../LanguageContext';

interface Props {
  onBack: () => void;
}

// One option per name. Multi-piece mushrooms share a name, so show them once.
const MUSHROOM_OPTIONS = (() => {
  const seen = new Set<string>();
  return mushrooms
    .filter((m) => (seen.has(m.name) ? false : (seen.add(m.name), true)))
    .sort((a, b) => a.name.localeCompare(b.name));
})();

const amount = (r: BookkeepingRecord) => parseFloat(r.price.replace(',', '.')) || 0;
const sum = (records: BookkeepingRecord[]) => records.reduce((s, r) => s + amount(r), 0);

export default function BookkeepingPage({ onBack }: Props) {
  const { lang, t } = useLanguage();
  const { days, addDay, changeDate, deleteDay, addRecord, changeRecord, deleteRecord } =
    useBookkeeping();

  // Newest day first. Days with the same date keep the order they were added.
  const sortedDays = useMemo(
    () => [...days].sort((a, b) => b.date.localeCompare(a.date)),
    [days]
  );
  const money = new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  });

  const askDeleteDay = (id: string, count: number) => {
    if (count === 0 || window.confirm(t.confirmDeleteDay)) deleteDay(id);
  };

  return (
    <div className="bookkeeping-page">
      <div className="bookkeeping-bar">
        <button className="secondary-button bookkeeping-back" onClick={onBack}>
          ← {t.back}
        </button>
        <h1 className="bookkeeping-title">{t.bookkeeping}</h1>
        <button className="primary-button bookkeeping-add-day" onClick={addDay}>
          + {t.addDay}
        </button>
      </div>

      {sortedDays.length === 0 && <div className="bookkeeping-empty">{t.noDays}</div>}

      {sortedDays.map((day) => {
        const card = sum(day.records.filter((r) => r.payment === 'card'));
        const cash = sum(day.records.filter((r) => r.payment === 'cash'));
        return (
          <section className="bk-day" key={day.id}>
            <div className="bk-day-head">
              <input
                className="bk-input bk-date"
                type="date"
                aria-label={t.colDate}
                value={day.date}
                onChange={(e) => e.target.value && changeDate(day.id, e.target.value)}
              />
              <div className="bk-day-sums">
                <strong>{money.format(card + cash)}</strong>
                <span>
                  {t.payCard} {money.format(card)} · {t.payCash} {money.format(cash)}
                </span>
              </div>
              <button
                className="bk-icon"
                aria-label={t.deleteDay}
                onClick={() => askDeleteDay(day.id, day.records.length)}
              >
                ✕
              </button>
            </div>

            {day.records.length > 0 && (
              <div className="bk-rows">
                {day.records.map((r) => (
                  <div className="bk-row" key={r.id}>
                    <select
                      className="bk-input bk-mushroom"
                      aria-label={t.colMushroom}
                      value={r.mushroomId}
                      onChange={(e) => changeRecord(day.id, r.id, { mushroomId: e.target.value })}
                    >
                      <option value="">{t.selectMushroom}</option>
                      {MUSHROOM_OPTIONS.map((m) => (
                        <option key={m.id} value={m.id}>
                          {m.name}
                        </option>
                      ))}
                    </select>
                    <input
                      className="bk-input bk-price"
                      aria-label={t.colPrice}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="0.01"
                      placeholder="€"
                      value={r.price}
                      onChange={(e) => changeRecord(day.id, r.id, { price: e.target.value })}
                    />
                    <select
                      className="bk-input bk-pay"
                      aria-label={t.colPayment}
                      value={r.payment}
                      onChange={(e) =>
                        changeRecord(day.id, r.id, { payment: e.target.value as PaymentMethod })
                      }
                    >
                      <option value="card">{t.payCard}</option>
                      <option value="cash">{t.payCash}</option>
                    </select>
                    <button
                      className="bk-icon"
                      aria-label={t.deleteRecord}
                      onClick={() => deleteRecord(day.id, r.id)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button className="bk-add-entry" onClick={() => addRecord(day.id)}>
              + {t.addEntry}
            </button>
          </section>
        );
      })}
    </div>
  );
}
