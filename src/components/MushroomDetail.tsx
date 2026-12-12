import type { Mushroom } from '../types';
import { useLanguage } from '../LanguageContext';

interface Props {
  mushroom: Mushroom;
  sold: boolean;
  onToggleSold: () => void;
  onStartTest: () => void;
  onStartCompat: () => void;
}

export default function MushroomDetail({ mushroom, sold, onToggleSold, onStartTest, onStartCompat }: Props) {
  const { t, traitLabel } = useLanguage();
  return (
    <div className="detail-layout">
      <div className="detail-hero">
        <img
          className="detail-hero-image"
          src={mushroom.image}
          alt={mushroom.name}
          style={{ filter: sold ? 'grayscale(0.7)' : 'none' }}
        />
        {sold && <div className="sold-badge">{t.sold}</div>}
      </div>
      <div className="detail-info">
        <div className="detail-name">{mushroom.name}</div>
        <div className="detail-description">{mushroom.description}</div>
        <div className="detail-tags">
          {mushroom.tags.map((tag) => (
            <div className="tag-chip" key={tag}>{traitLabel(tag)}</div>
          ))}
        </div>
        <div className="detail-actions">
          {!sold && (
            <>
              <button className="primary-button" onClick={onStartTest}>{t.personalityTest}</button>
              <button className="primary-button compat-button" onClick={onStartCompat}>
                {t.compatTest}
              </button>
            </>
          )}
          {sold && (
            <div className="sold-message">{t.soldMessage}</div>
          )}
          <button className="secondary-button" onClick={onToggleSold}>
            {sold ? t.markAvailable : t.markSold}
          </button>
        </div>
      </div>
    </div>
  );
}
