import { LANGUAGES } from '../i18n';
import { useLanguage } from '../LanguageContext';

interface Props {
  onClose: () => void;
  onOpenBookkeeping: () => void;
}

export default function SettingsDialog({ onClose, onOpenBookkeeping }: Props) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div className="modal-overlay settings-overlay">
      <div
        className="modal-panel settings-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
      >
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        <div className="settings-title" id="settings-title">{t.settings}</div>
        <div className="settings-label" id="settings-language-label">{t.language}</div>
        <div className="language-switch" role="group" aria-labelledby="settings-language-label">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              className={`language-option${lang === l.code ? ' language-option--active' : ''}`}
              aria-pressed={lang === l.code}
              onClick={() => setLang(l.code)}
            >
              {l.label}
            </button>
          ))}
        </div>
        <div className="settings-section">
          <button className="settings-action" onClick={onOpenBookkeeping}>
            {t.bookkeeping}
          </button>
        </div>
      </div>
    </div>
  );
}
