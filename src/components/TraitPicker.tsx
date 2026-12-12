import type { TraitGroup } from '../types';
import { useLanguage } from '../LanguageContext';
import { GROUP_COLORS } from '../utils';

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
        {traitGroups.map((group) => {
          const c = GROUP_COLORS[group.label];
          return (
            <section
              key={group.label}
              className="trait-group-card"
              style={{ background: c.soft, borderColor: c.line }}
            >
              <div className="trait-group-label" style={{ color: c.ink }}>
                {groupLabel(group.label)}
              </div>
              <div className="trait-chip-row">
                {group.traits.map((trait) => {
                  const active = selectedTraits.includes(trait);
                  return (
                    <button
                      key={trait}
                      className={`trait-chip${active ? ' trait-chip--active' : ''}`}
                      aria-pressed={active}
                      style={
                        active
                          ? { background: c.strong, borderColor: c.strong, color: '#ffffff' }
                          : { borderColor: c.line, color: c.ink }
                      }
                      onClick={() => onToggleTrait(trait)}
                    >
                      {traitLabel(trait)}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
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
