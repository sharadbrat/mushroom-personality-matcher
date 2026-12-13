import type { ConfettiPiece, Mushroom } from '../types';
import { QUIZ_TEXT, REVEAL_MESSAGES_RU, TRAIT_RU, type Lang } from '../i18n';
import { chipStyle } from '../utils';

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
            <div className="reveal-pct">{matchPct}%</div>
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
              <span key={tag} className="tag-chip" style={chipStyle(tag)}>{lang === 'ru' ? TRAIT_RU[tag] ?? tag : tag}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="reveal-actions">
        <button className="primary-button" onClick={onBackToMushroom}>{t.backToMushroom(mushroom.name)}</button>
        <button className="secondary-button" onClick={onRetake}>{t.retake}</button>
        <button className="secondary-button" onClick={onClose}>{t.back}</button>
      </div>
    </div>
  );
}
