import type { Lang } from './i18n';

// An adoption certificate lives entirely in the link. Nothing is stored on a server.
// The link looks like  https://site/#adopt=<base64url of JSON>.
export interface Adoption {
  mushroomId: string;
  name: string;
  note: string;
  lang: Lang;
  date: string; // YYYY-MM-DD
}

export const NAME_MAX = 40;
export const NOTE_MAX = 120;
const PREFIX = '#adopt=';

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let bin = '';
  bytes.forEach((b) => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(data: string): string {
  const b64 = data.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
}

export function buildAdoptionUrl(a: Adoption): string {
  const payload = toBase64Url(
    JSON.stringify({ m: a.mushroomId, n: a.name, t: a.note, l: a.lang, d: a.date })
  );
  return `${window.location.origin}${window.location.pathname}${PREFIX}${payload}`;
}

export function readAdoption(hash: string = window.location.hash): Adoption | null {
  if (!hash.startsWith(PREFIX)) return null;
  try {
    const raw = JSON.parse(fromBase64Url(hash.slice(PREFIX.length)));
    const name = String(raw.n ?? '').trim().slice(0, NAME_MAX);
    if (!raw.m || !name) return null;
    const lang: Lang = raw.l === 'ru' || raw.l === 'nl' ? raw.l : 'en';
    const date = /^\d{4}-\d{2}-\d{2}$/.test(String(raw.d)) ? String(raw.d) : '';
    return {
      mushroomId: String(raw.m),
      name,
      note: String(raw.t ?? '').trim().slice(0, NOTE_MAX),
      lang,
      date,
    };
  } catch {
    return null;
  }
}

export function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
