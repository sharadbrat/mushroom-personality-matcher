import type { Mushroom } from '../types';
import { useLanguage } from '../LanguageContext';

interface Props {
  results: Mushroom[];
  selectedTraits: string[];
  onSelect: (m: Mushroom) => void;
}

export default function MatchResults({ results, selectedTraits, onSelect }: Props) {
  const { t } = useLanguage();
  return (
    <div className="match-flow-content">
      <div className="match-flow-title">{t.resultsTitle}</div>
      <div className="match-flow-subtitle">{t.resultsSubtitle}</div>
      <div className="match-results-grid">
        {results.map((m) => {
          const shared = m.tags.filter((t) => selectedTraits.includes(t)).length;
          return (
            <button key={m.id} className="match-result-card" onClick={() => onSelect(m)}>
              <div className="match-result-portrait">
                <img className="match-result-portrait-image" src={m.image} alt={m.name} />
              </div>
              <div className="match-result-body">
                <div className="match-result-name">{m.name}</div>
                <div className="match-result-label">{t.sharedTraits(shared, m.tags.length)}</div>
              </div>
            </button>
          );
        })}
      </div>
      {results.length === 0 && (
        <div className="match-results-empty">{t.resultsEmpty}</div>
      )}
    </div>
  );
}
