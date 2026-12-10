// Almost every source photo is a 1000x1000 square, so object-fit: cover never
// crops anything on its own (image and card frame already match) - these
// mushrooms' subjects sit off-center or small within their square photo, so
// the card looks unbalanced without a manual nudge. Values were derived by
// measuring each photo's foreground bounding box against its background.
// (Shroomita's photo is a non-square phone snapshot, so object-position
// alone - no extra zoom needed - is enough to recenter it.)
export const CARD_FOCUS: Record<string, { x: number; y: number; zoom: number }> = {
  brady: { x: 50, y: 45, zoom: 1.3 },
  churo: { x: 50, y: 62, zoom: 1.15 },
  cinnamon: { x: 50, y: 46, zoom: 1.3 },
  cosmo: { x: 50, y: 44, zoom: 1.3 },
  dolly: { x: 46, y: 49, zoom: 1.3 },
  elfie: { x: 50, y: 46, zoom: 1.3 },
  eternity: { x: 48, y: 48, zoom: 1.3 },
  ever: { x: 47, y: 48, zoom: 1.3 },
  faye: { x: 50, y: 60, zoom: 1.1 },
  fern: { x: 50, y: 63, zoom: 1.19 },
  frustrashroom: { x: 50, y: 62, zoom: 1.16 },
  infinity: { x: 49, y: 48, zoom: 1.3 },
  jingle: { x: 50, y: 44, zoom: 1.3 },
  lennard: { x: 50, y: 63, zoom: 1.2 },
  'lord-giant': { x: 50, y: 61, zoom: 1.14 },
  mikkey: { x: 50, y: 44, zoom: 1.3 },
  monty: { x: 52, y: 44, zoom: 1.4 },
  moss: { x: 50, y: 59, zoom: 1.09 },
  muffin: { x: 49, y: 50, zoom: 1.25 },
  nosewise: { x: 50, y: 58, zoom: 1.4 },
  nugget: { x: 50, y: 66, zoom: 1.28 },
  peter: { x: 50, y: 60, zoom: 1.09 },
  pickle: { x: 50, y: 65, zoom: 1.27 },
  poppy: { x: 51, y: 48, zoom: 1.35 },
  raven: { x: 50, y: 64, zoom: 1.26 },
  secret: { x: 50, y: 65, zoom: 1.25 },
  shroomita: { x: 50, y: 43, zoom: 1 },
  skittles: { x: 50, y: 50, zoom: 1.3 },
  'teeny-and-tiny': { x: 50, y: 63, zoom: 1.19 },
  timmy: { x: 50, y: 48, zoom: 1.3 },
  tofu: { x: 65, y: 64, zoom: 1.21 },
  tove: { x: 50, y: 60, zoom: 1.11 },
  twix: { x: 50, y: 61, zoom: 1.18 },
  victor: { x: 50, y: 62, zoom: 1.17 },
  whisper: { x: 50, y: 59, zoom: 1.09 },
  willy: { x: 50, y: 46, zoom: 1.4 },
  'грибусик': { x: 50, y: 48, zoom: 1.3 },
};
