import type { ReactNode } from 'react';
import type { Mushroom, QuizPhase } from '../types';
import MushroomDetail from './MushroomDetail';
import { useLanguage } from '../LanguageContext';

interface Props {
  mushroom: Mushroom;
  sold: boolean;
  phase: QuizPhase;
  onClose: () => void;
  onToggleSold: () => void;
  onStartTest: () => void;
  onStartCompat: () => void;
  quizContent: ReactNode;
}

export default function DetailModal({ mushroom, sold, phase, onClose, onToggleSold, onStartTest, onStartCompat, quizContent }: Props) {
  const { t } = useLanguage();
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        {phase === 'detail' && (
          <MushroomDetail mushroom={mushroom} sold={sold} onToggleSold={onToggleSold} onStartTest={onStartTest} onStartCompat={onStartCompat} />
        )}
        {phase !== 'detail' && quizContent}
      </div>
    </div>
  );
}
