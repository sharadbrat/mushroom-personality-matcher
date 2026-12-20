import { useEffect, useState } from 'react';
import type { ConfettiPiece, Mushroom } from '../types';
import { QUIZ_TEXT, REVEAL_MESSAGES_RU, TRAIT_LABELS, type Lang } from '../i18n';
import { chipStyle } from '../utils';
import { useLanguage } from '../LanguageContext';
import AdoptDialog from './AdoptDialog';

interface Props {
  matchPct: number;
  mushroom: Mushroom;
  confetti: ConfettiPiece[];
  onRetake: () => void;
  onClose: () => void;
  onBackToMushroom: () => void;
  messageIndex?: number;
  lang?: Lang;
}

export default function QuizReveal({ matchPct, mushroom, confetti, onRetake, onClose, onBackToMushroom, messageIndex = 0, lang = 'en' }: Props) {
  const t = QUIZ_TEXT[lang];
  const { t: ui } = useLanguage();
  const [adoptOpen, setAdoptOpen] = useState(false);
  // Count up from 0 to the score in whole-number steps.
  const [shownPct, setShownPct] = useState(0);
  useEffect(() => {
    setShownPct(0);
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShownPct(matchPct);
      return;
    }
    const duration = 1800;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setShownPct(Math.round(eased * matchPct));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [matchPct]);
  return (
    <div className="reveal-phase">
      {confetti.map((c) => (
        <div
          key={c.id}
          className="reveal-confetti-piece"
          style={{ left: `${c.left}%`, background: c.color, animation: `confettiFall ${c.duration}s ease-in ${c.delay}s infinite` }}
        />
      ))}
      <div className="reveal-main">
        <div className="reveal-photo">
          <img className="reveal-mushroom-image" src={mushroom.image} alt={mushroom.name} />
        </div>
        <div className="reveal-info">
          <div className="reveal-eyebrow">★ {t.revealEyebrow} ★</div>
          <div className="reveal-score">
            <div className="reveal-pct">{shownPct}%</div>
            <div className="reveal-mushroom-name">{mushroom.name}</div>
          </div>
          {mushroom.description && <div className="reveal-catchphrase">“{mushroom.description}”</div>}
          <div className="reveal-message">
            {lang === 'ru'
              ? REVEAL_MESSAGES_RU[messageIndex % REVEAL_MESSAGES_RU.length]
              : t.revealMessage(mushroom.name)}
          </div>
          <div className="reveal-mushroom-tags">
            {mushroom.tags.map((tag) => (
              <span key={tag} className="tag-chip" style={chipStyle(tag)}>{TRAIT_LABELS[lang]?.[tag] ?? tag}</span>
            ))}
          </div>
          <button className="reveal-adopt" onClick={() => setAdoptOpen(true)}>{ui.adoptButton}</button>
        </div>
      </div>
      {adoptOpen && <AdoptDialog mushroom={mushroom} onClose={() => setAdoptOpen(false)} />}
      <div className="reveal-actions">
        <button className="primary-button" onClick={onBackToMushroom}>{t.backToMushroom(mushroom.name)}</button>
        <button className="secondary-button" onClick={onRetake}>{t.retake}</button>
        <button className="secondary-button" onClick={onClose}>{t.back}</button>
      </div>
    </div>
  );
}
