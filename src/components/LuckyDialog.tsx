import { useEffect, useMemo, useState } from 'react';
import { useLanguage } from '../LanguageContext';
import type { Mushroom } from '../types';

interface Props {
  pool: Mushroom[];
  onClose: () => void;
  onOpenDetails: (m: Mushroom) => void;
}

const STEPS = 22;
const CONFETTI_COLORS = ['#f3d27a', '#e9a8c6', '#8fd3c9', '#c4703f', '#fff8e6'];

function pick<T>(list: T[], not?: T): T {
  let item = list[Math.floor(Math.random() * list.length)];
  for (let i = 0; i < 5 && list.length > 1 && item === not; i++) {
    item = list[Math.floor(Math.random() * list.length)];
  }
  return item;
}

// A run of random mushrooms that ends on the winner.
function buildRun(pool: Mushroom[]): Mushroom[] {
  const run: Mushroom[] = [];
  for (let i = 0; i < STEPS; i++) run.push(pick(pool, run[run.length - 1]));
  return run;
}

export default function LuckyDialog({ pool, onClose, onOpenDetails }: Props) {
  const { t } = useLanguage();
  const run = useMemo(() => buildRun(pool), [pool]);
  const [step, setStep] = useState(0);
  const done = step >= STEPS - 1;
  const current = run[Math.min(step, STEPS - 1)];

  // Load the photos first so the spin does not stutter.
  useEffect(() => {
    run.forEach((m) => {
      const img = new Image();
      img.src = m.image;
    });
  }, [run]);

  useEffect(() => {
    if (done) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setStep(STEPS - 1);
      return;
    }
    // Starts fast, then slows down towards the end.
    const delay = 70 + Math.pow(step / STEPS, 3) * 460;
    const timer = window.setTimeout(() => setStep((s) => s + 1), delay);
    return () => window.clearTimeout(timer);
  }, [step, done]);

  const confetti = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        duration: 1.6 + ((i * 29) % 100) / 70,
        delay: ((i * 53) % 100) / 100,
      })),
    []
  );

  return (
    <div className="modal-overlay settings-overlay">
      <div className="modal-panel lucky-panel" role="dialog" aria-modal="true" aria-labelledby="lucky-title">
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        {done &&
          confetti.map((c) => (
            <div
              key={c.id}
              className="reveal-confetti-piece"
              style={{ left: `${c.left}%`, background: c.color, animation: `confettiFall ${c.duration}s ease-in ${c.delay}s infinite` }}
            />
          ))}
        <div className="lucky-eyebrow" id="lucky-title">{done ? t.luckyFound : t.luckySpinning}</div>
        <div className={`lucky-photo${done ? ' lucky-photo--won' : ''}`}>
          <img key={step} className="lucky-image" src={current.image} alt={done ? current.name : ''} />
        </div>
        <div className={`lucky-name${done ? ' lucky-name--won' : ''}`} aria-live="polite">
          {current.name}
        </div>
        <button
          className="lucky-details"
          style={{ visibility: done ? 'visible' : 'hidden' }}
          disabled={!done}
          onClick={() => onOpenDetails(current)}
        >
          {t.luckyDetails}
        </button>
      </div>
    </div>
  );
}
