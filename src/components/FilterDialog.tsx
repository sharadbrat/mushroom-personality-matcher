import { useEffect } from 'react';
import { useLanguage } from '../LanguageContext';

interface Props {
  hideSold: boolean;
  onHideSoldChange: (v: boolean) => void;
  onClose: () => void;
}

export default function FilterDialog({ hideSold, onHideSoldChange, onClose }: Props) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="modal-overlay settings-overlay" onClick={onClose}>
      <div
        className="modal-panel settings-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="filter-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        <div className="settings-title" id="filter-title">{t.filters}</div>
        <div className="switch-row">
          <div>
            <div className="switch-text" id="hide-sold-label">{t.hideSold}</div>
            <div className="switch-hint">{t.hideSoldHint}</div>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={hideSold}
            aria-labelledby="hide-sold-label"
            className={`switch${hideSold ? ' switch--on' : ''}`}
            onClick={() => onHideSoldChange(!hideSold)}
          >
            <span className="switch-knob" />
          </button>
        </div>
      </div>
    </div>
  );
}
