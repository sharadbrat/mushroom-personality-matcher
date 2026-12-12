import { useMemo } from 'react';
import { mushrooms } from '../data/mushrooms';
import { useBookkeeping, type PaymentMethod } from '../hooks/useBookkeeping';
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

export default function BookkeepingPage({ onBack }: Props) {
  const { lang, t } = useLanguage();
  const { records, addRecord, changeRecord, deleteRecord } = useBookkeeping();

  const total = useMemo(
    () => records.reduce((sum, r) => sum + (parseFloat(r.price.replace(',', '.')) || 0), 0),
    [records]
  );
  const money = new Intl.NumberFormat(lang === 'ru' ? 'ru-RU' : 'en-IE', {
    style: 'currency',
    currency: 'EUR',
  });

  return (
    <div className="bookkeeping-page">
      <div className="bookkeeping-bar">
        <button className="secondary-button bookkeeping-back" onClick={onBack}>
          ← {t.back}
        </button>
        <h1 className="bookkeeping-title">{t.bookkeeping}</h1>
      </div>

      <div className="bookkeeping-table-wrap">
        <table className="bookkeeping-table">
          <thead>
            <tr>
              <th>{t.colMushroom}</th>
              <th>{t.colPrice}</th>
              <th>{t.colPayment}</th>
              <th aria-label={t.deleteRecord} />
            </tr>
          </thead>
          <tbody>
            {records.map((r) => (
              <tr key={r.id}>
                <td>
                  <select
                    className="bookkeeping-input"
                    aria-label={t.colMushroom}
                    value={r.mushroomId}
                    onChange={(e) => changeRecord(r.id, { mushroomId: e.target.value })}
                  >
                    <option value="">{t.selectMushroom}</option>
                    {MUSHROOM_OPTIONS.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    className="bookkeeping-input"
                    aria-label={t.colPrice}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    value={r.price}
                    onChange={(e) => changeRecord(r.id, { price: e.target.value })}
                  />
                </td>
                <td>
                  <select
                    className="bookkeeping-input"
                    aria-label={t.colPayment}
                    value={r.payment}
                    onChange={(e) => changeRecord(r.id, { payment: e.target.value as PaymentMethod })}
                  >
                    <option value="card">{t.payCard}</option>
                    <option value="cash">{t.payCash}</option>
                  </select>
                </td>
                <td>
                  <button
                    className="bookkeeping-delete"
                    aria-label={t.deleteRecord}
                    onClick={() => deleteRecord(r.id)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr>
                <td colSpan={4} className="bookkeeping-empty">
                  {t.noRecords}
                </td>
              </tr>
            )}
          </tbody>
          <tfoot>
            <tr>
              <td>{t.total}</td>
              <td colSpan={3}>{money.format(total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <button className="primary-button bookkeeping-add" onClick={addRecord}>
        + {t.addRecord}
      </button>
    </div>
  );
}
