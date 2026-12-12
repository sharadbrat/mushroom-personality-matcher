import { useLanguage } from '../LanguageContext';

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
  onFindMushroom: () => void;
  onOpenFilters: () => void;
  filtersActive: boolean;
}

export default function Header({ query, onQueryChange, onFindMushroom, onOpenFilters, filtersActive }: Props) {
  const { t } = useLanguage();
  return (
    <div className="header-bar">
      <div className="header-title-group">
        <div className="header-title">Shroomarium</div>
        <div className="header-subtitle">{t.subtitle}</div>
      </div>
      <div className="header-controls">
        <div className="search-box">
          <svg width="18" height="18" viewBox="0 0 18 18">
            <circle cx="8" cy="8" r="6" fill="none" stroke="#8a7a63" strokeWidth={2} />
            <line x1="12.4" y1="12.4" x2="17" y2="17" stroke="#8a7a63" strokeWidth={2} strokeLinecap="round" />
          </svg>
          <input
            type="text"
            placeholder={t.searchPlaceholder}
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </div>
        <button
          className={`filter-button${filtersActive ? ' filter-button--active' : ''}`}
          onClick={onOpenFilters}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 4h14M5 9h8M7.5 14h3" stroke="currentColor" strokeWidth={2} strokeLinecap="round" fill="none" />
          </svg>
          {t.filterButton}
        </button>
        <button className="find-mushroom-button" onClick={onFindMushroom}>
          {t.findMyMushroomLink}
        </button>
      </div>
    </div>
  );
}
