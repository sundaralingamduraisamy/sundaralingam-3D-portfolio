/** Encodes asset paths that contain spaces so the texture loader can fetch them. */
export const assetUrl = (p: string) => encodeURI(p);

/** Maps an original asset path to its lightweight WebGL thumbnail (see scripts/make-thumbs.mjs). */
export const thumbUrl = (p: string) =>
  encodeURI(p.replace(/^assets\//, 'assets/thumbs/').replace(/\.[^.]+$/, '.jpg'));
