import type { Mushroom } from '../types';
import MushroomCard from './MushroomCard';
import { useLanguage } from '../LanguageContext';

interface Props {
  mushrooms: Mushroom[];
  soldIds: string[];
  onOpen: (m: Mushroom) => void;
}

export default function MushroomGrid({ mushrooms, soldIds, onOpen }: Props) {
  const { t } = useLanguage();
  if (mushrooms.length === 0) {
    return <div className="mushroom-grid-empty">{t.gridEmpty}</div>;
  }
  return (
    <div className="mushroom-grid">
      {mushrooms.map((m) => (
        <MushroomCard key={m.id} mushroom={m} sold={soldIds.includes(m.id)} onOpen={onOpen} />
      ))}
    </div>
  );
}
