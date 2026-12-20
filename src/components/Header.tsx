import { useLanguage } from '../LanguageContext';
import logo from '../assets/logo.svg';

interface Props {
  query: string;
  onQueryChange: (v: string) => void;
  onFindMushroom: () => void;
  onOpenFilters: () => void;
  onLucky: () => void;
  filtersActive: boolean;
}

export default function Header({ query, onQueryChange, onFindMushroom, onOpenFilters, onLucky, filtersActive }: Props) {
  const { t } = useLanguage();
  return (
    <div className="header-bar">
      <h1 className="header-title">
        <img className="header-logo" src={logo} alt="Shroomarium" />
      </h1>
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
        <button className="lucky-button" onClick={onLucky}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M9 1.5l2 4.6 5 .5-3.8 3.3 1.2 4.9L9 12.1l-4.4 2.7 1.2-4.9L2 6.6l5-.5z" fill="currentColor" />
          </svg>
          {t.luckyButton}
        </button>
        <button className="find-mushroom-button" onClick={onFindMushroom}>
          {t.findMyMushroomLink}
        </button>
      </div>
    </div>
  );
}
