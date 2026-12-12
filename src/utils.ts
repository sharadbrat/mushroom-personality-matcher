import type { Mushroom, Question, TraitGroup } from './types';

export function pickQuizQuestions(pool: Question[], count: number): Question[] {
  const shuffled = [...pool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

export const MATCH_MIN = 85;
export const MATCH_MAX = 99;
export const MATCH_MIN_GAP = 3;

// Random match score in [MATCH_MIN, MATCH_MAX] that is at least MATCH_MIN_GAP
// points away from the previous score shown, so two results in a row never
// look the same.
export function pickMatchPct(previous: number | null): number {
  const candidates: number[] = [];
  for (let n = MATCH_MIN; n <= MATCH_MAX; n++) {
    if (previous === null || Math.abs(n - previous) >= MATCH_MIN_GAP) candidates.push(n);
  }
  return candidates[Math.floor(Math.random() * candidates.length)];
}

export function fuzzyMatch(name: string, query: string): boolean {
  if (!query) return true;
  const n = name.toLowerCase();
  const q = query.toLowerCase();
  if (n.includes(q)) return true;
  let qi = 0;
  for (let i = 0; i < n.length && qi < q.length; i++) {
    if (n[i] === q[qi]) qi++;
  }
  return qi === q.length;
}

const TRAIT_TO_BUCKET: Record<string, string> = {
  confident: 'Bold & Energetic',
  playful: 'Bold & Energetic',
  sassy: 'Bold & Energetic',
  energetic: 'Bold & Energetic',
  silly: 'Bold & Energetic',
  surprised: 'Bold & Energetic',
  alert: 'Bold & Energetic',
  curious: 'Bold & Energetic',
  cheerful: 'Warm & Social',
  happy: 'Warm & Social',
  friendly: 'Warm & Social',
  sweet: 'Warm & Social',
  gentle: 'Warm & Social',
  cozy: 'Warm & Social',
  calm: 'Calm & Grounded',
  serene: 'Calm & Grounded',
  sleepy: 'Calm & Grounded',
  dreamy: 'Calm & Grounded',
  chill: 'Calm & Grounded',
  quiet: 'Calm & Grounded',
  mysterious: 'Calm & Grounded',
  wise: 'Calm & Grounded',
  grumpy: 'Careful & Steady',
  stubborn: 'Careful & Steady',
  serious: 'Careful & Steady',
  angry: 'Careful & Steady',
  sad: 'Careful & Steady',
  frustrated: 'Careful & Steady',
  nervous: 'Careful & Steady',
  quirky: 'Careful & Steady',
};

// One color family per trait group. `soft` is the card or chip tint, `line` the border,
// `ink` the text on a tint, and `strong` the fill for a selected chip (white text).
export const GROUP_COLORS: Record<string, { soft: string; line: string; ink: string; strong: string }> = {
  'Bold & Energetic': { soft: '#fde6d6', line: '#efb48b', ink: '#8f3f12', strong: '#c8602a' },
  'Warm & Social': { soft: '#fff0c2', line: '#ecc85c', ink: '#6e5206', strong: '#a77b0c' },
  'Calm & Grounded': { soft: '#d9ecf2', line: '#93c3d4', ink: '#1b5368', strong: '#2f7e9a' },
  'Careful & Steady': { soft: '#e8e0f4', line: '#b8a6d9', ink: '#47357a', strong: '#6f58a8' },
};

// Inline style for a trait chip, tinted by the trait's group.
export function chipStyle(trait: string) {
  const c = traitColors(trait);
  return { background: c.soft, color: c.ink, boxShadow: `inset 0 0 0 1px ${c.line}` };
}

export function traitColors(trait: string) {
  return GROUP_COLORS[TRAIT_TO_BUCKET[trait] || 'Bold & Energetic'];
}

const BUCKET_ORDER = ['Bold & Energetic', 'Warm & Social', 'Calm & Grounded', 'Careful & Steady'];

export function buildTraitGroups(mushroomList: Mushroom[]): TraitGroup[] {
  const bucketTags: Record<string, string[]> = {};
  BUCKET_ORDER.forEach((b) => { bucketTags[b] = []; });
  const seenTags = new Set<string>();
  mushroomList.forEach((m) => {
    m.tags.forEach((t) => {
      if (seenTags.has(t)) return;
      seenTags.add(t);
      const bucket = TRAIT_TO_BUCKET[t] || BUCKET_ORDER[0];
      bucketTags[bucket].push(t);
    });
  });
  BUCKET_ORDER.forEach((b) => bucketTags[b].sort());
  return BUCKET_ORDER.map((label) => ({ label, traits: bucketTags[label] }));
}
