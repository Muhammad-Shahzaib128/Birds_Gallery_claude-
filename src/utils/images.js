const cache = new Map();

/* Illustrated placeholder used until (or instead of) a real photo. */
export function fallbackSvg(bird) {
  if (cache.has(bird.id)) return cache.get(bird.id);
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500">' +
    '<rect width="400" height="500" fill="#1d3b2c"/>' +
    '<circle cx="270" cy="150" r="90" fill="#c9a23f" opacity=".3"/>' +
    '<path d="M40 390H360" stroke="#8a6a45" stroke-width="12"/>' +
    '<path d="M180 330v60M225 330v60" stroke="#c9a23f" stroke-width="8"/>' +
    '<path d="M60 440Q90 330 130 270Q150 190 230 160Q250 100 305 130L355 150L308 165Q315 290 230 340Q160 370 60 440Z" fill="' +
    bird.col +
    '"/>' +
    '<path d="M150 270Q240 210 275 245Q220 330 90 400Z" fill="#0005"/>' +
    '<circle cx="285" cy="140" r="7" fill="#111" stroke="#fff" stroke-width="3"/>' +
    '</svg>';
  const uri = 'data:image/svg+xml,' + encodeURIComponent(svg);
  cache.set(bird.id, uri);
  return uri;
}
