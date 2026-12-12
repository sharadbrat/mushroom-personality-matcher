import type { ReactNode } from 'react';
import { useLanguage } from '../LanguageContext';

interface Props {
  onClose: () => void;
  children: ReactNode;
}

export default function MatchFlowModal({ onClose, children }: Props) {
  const { t } = useLanguage();
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel modal-panel--narrow" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        {children}
      </div>
    </div>
  );
}
