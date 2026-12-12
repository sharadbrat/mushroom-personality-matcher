import { useMemo } from 'react';
import { mushrooms } from '../data/mushrooms';
import {
  newItem,
  useBookkeeping,
  type BookkeepingRecord,
  type PaymentMethod,
  type SaleItem,
} from '../hooks/useBookkeeping';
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
// Round to cents and drop trailing zeros, so 11 + 0.5 shows as 11.5 and not 11.500000001.
const fmtPrice = (n: number) => String(Math.round(Math.max(0, n) * 100) / 100);
const PRICE_STEPS = [-10, -1, -0.5, 0.5, 1, 10];
// 0.5 shows as ½ to keep the buttons narrow.
const stepLabel = (d: number) => `${d > 0 ? '+' : '−'}${Math.abs(d) === 0.5 ? '½' : Math.abs(d)}`;

const sum = (records: BookkeepingRecord[]) => records.reduce((s, r) => s + amount(r), 0);

export default function BookkeepingPage({ onBack }: Props) {
  const { lang, t } = useLanguage();
  const { days, addDay, changeDate, deleteDay, addRecord, changeRecord, editRecord, deleteRecord } =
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

  const renderItem = (dayId: string, r: BookkeepingRecord, item: SaleItem) => {
    const change = (patch: Partial<SaleItem>) =>
      editRecord(dayId, r.id, (x) => ({
        ...x,
        items: x.items.map((i) => (i.id === item.id ? { ...i, ...patch } : i)),
      }));
    const remove = () =>
      editRecord(dayId, r.id, (x) => ({ ...x, items: x.items.filter((i) => i.id !== item.id) }));

    return (
      <div className="bk-item" key={item.id}>
        {item.type === 'mushroom' && (
          <select
            className="bk-input"
            aria-label={t.colMushroom}
            value={item.mushroomId}
            onChange={(e) => change({ mushroomId: e.target.value })}
          >
            <option value="">{t.selectMushroom}</option>
            {MUSHROOM_OPTIONS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        )}
        {item.type === 'bag' && (
          <div className="bk-bag">
            <span className="bk-bag-label">{t.bags}</span>
            <div className="bk-stepper">
              <button
                className="bk-step"
                aria-label={`${t.bags} −1`}
                disabled={item.qty <= 1}
                onClick={() => change({ qty: Math.max(1, item.qty - 1) })}
              >
                −
              </button>
              <input
                className="bk-input bk-qty"
                aria-label={t.bags}
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={item.qty}
                onChange={(e) => change({ qty: Math.max(1, parseInt(e.target.value, 10) || 1) })}
              />
              <button
                className="bk-step"
                aria-label={`${t.bags} +1`}
                onClick={() => change({ qty: item.qty + 1 })}
              >
                +
              </button>
            </div>
          </div>
        )}
        {item.type === 'other' && (
          <input
            className="bk-input"
            aria-label={t.other}
            type="text"
            placeholder={t.otherPlaceholder}
            value={item.text}
            onChange={(e) => change({ text: e.target.value })}
          />
        )}
        <button className="bk-icon" aria-label={t.deleteItem} onClick={remove}>
          −
        </button>
      </div>
    );
  };

  const addItem = (dayId: string, recordId: string, type: SaleItem['type']) =>
    editRecord(dayId, recordId, (x) => ({ ...x, items: [...x.items, newItem(type)] }));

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

            {day.records.map((r) => (
              <div className="bk-sale" key={r.id}>
                <div className="bk-items">{r.items.map((item) => renderItem(day.id, r, item))}</div>
                <div className="bk-sale-foot">
                  <div className="bk-adders">
                    <button onClick={() => addItem(day.id, r.id, 'mushroom')}>+ {t.colMushroom}</button>
                    <button onClick={() => addItem(day.id, r.id, 'bag')}>+ {t.bags}</button>
                    <button onClick={() => addItem(day.id, r.id, 'other')}>+ {t.other}</button>
                  </div>
                  <div className="bk-sale-pay">
                    <div className="bk-money" role="group" aria-label={t.colPrice}>
                      {PRICE_STEPS.filter((d) => d < 0).map((d) => (
                        <button
                          key={d}
                          className="bk-m bk-m-minus"
                          aria-label={`${t.colPrice} ${stepLabel(d)}`}
                          onClick={() => changeRecord(day.id, r.id, { price: fmtPrice(amount(r) + d) })}
                        >
                          {stepLabel(d)}
                        </button>
                      ))}
                      <label className="bk-money-value">
                        <span aria-hidden="true">€</span>
                        <input
                          aria-label={t.colPrice}
                          type="number"
                          inputMode="decimal"
                          min="0"
                          step="0.01"
                          placeholder="0"
                          value={r.price}
                          onChange={(e) => changeRecord(day.id, r.id, { price: e.target.value })}
                        />
                      </label>
                      {PRICE_STEPS.filter((d) => d > 0).map((d) => (
                        <button
                          key={d}
                          className="bk-m bk-m-plus"
                          aria-label={`${t.colPrice} ${stepLabel(d)}`}
                          onClick={() => changeRecord(day.id, r.id, { price: fmtPrice(amount(r) + d) })}
                        >
                          {stepLabel(d)}
                        </button>
                      ))}
                    </div>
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
                </div>
              </div>
            ))}

            <button className="bk-add-entry" onClick={() => addRecord(day.id)}>
              + {t.addEntry}
            </button>
          </section>
        );
      })}
    </div>
  );
}
