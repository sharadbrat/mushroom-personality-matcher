import type { TraitGroup } from '../types';
import { useLanguage } from '../LanguageContext';

interface Props {
  traitGroups: TraitGroup[];
  selectedTraits: string[];
  onToggleTrait: (t: string) => void;
  onConfirm: () => void;
}

export default function TraitPicker({ traitGroups, selectedTraits, onToggleTrait, onConfirm }: Props) {
  const { t, traitLabel, groupLabel } = useLanguage();
  const canConfirm = selectedTraits.length >= 3;
  return (
    <div className="match-flow-content">
      <div className="match-flow-title">{t.matchTitle}</div>
      <div className="match-flow-subtitle">
        {t.matchSubtitle(selectedTraits.length)}
      </div>
      <div className="trait-groups">
        {traitGroups.map((group) => (
          <div key={group.label}>
            <div className="trait-group-label">{groupLabel(group.label)}</div>
            <div className="trait-chip-row">
              {group.traits.map((trait) => {
                const active = selectedTraits.includes(trait);
                return (
                  <button
                    key={trait}
                    className={`trait-chip${active ? ' trait-chip--active' : ''}`}
                    onClick={() => onToggleTrait(trait)}
                  >
                    {traitLabel(trait)}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <button
        className={`confirm-button${canConfirm ? '' : ' confirm-button--disabled'}`}
        onClick={onConfirm}
        disabled={!canConfirm}
      >
        {t.findMyMushroomButton}
      </button>
    </div>
  );
}
