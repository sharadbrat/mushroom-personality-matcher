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
  quizContent: ReactNode;
}

export default function DetailModal({ mushroom, sold, phase, onClose, onToggleSold, onStartTest, quizContent }: Props) {
  const { t } = useLanguage();
  const page = phase === 'reveal';
  return (
    <div className={`modal-overlay${page ? ' modal-overlay--page' : ''}`}>
      <div className={`modal-panel${page ? ' modal-panel--page' : ''}`}>
        <button className="modal-close" onClick={onClose} aria-label={t.close}>✕</button>
        {phase === 'detail' && (
          <MushroomDetail mushroom={mushroom} sold={sold} onToggleSold={onToggleSold} onStartTest={onStartTest} />
        )}
        {phase !== 'detail' && quizContent}
      </div>
    </div>
  );
}
