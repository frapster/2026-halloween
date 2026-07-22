function svg(bg: string, glyph: string, accent: string): string {
  const raw = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0%" stop-color="${bg}"/><stop offset="100%" stop-color="${accent}"/>
  </linearGradient></defs>
  <rect width="400" height="400" fill="url(#g)"/>
  <circle cx="200" cy="180" r="90" fill="rgba(0,0,0,0.18)"/>
  <text x="200" y="210" text-anchor="middle" font-size="96">${glyph}</text>
</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(raw)}`
}

export const art = {
  candy: svg('#3d1f0a', '🍬', '#e85d04'),
  skull: svg('#1a0a0a', '💀', '#9b2226'),
  ghost: svg('#1a1520', '👻', '#6c757d'),
  pumpkin: svg('#2a1508', '🎃', '#f48c06'),
  bat: svg('#0d1117', '🦇', '#3d5a3d'),
  potion: svg('#0f1a14', '🧪', '#2a9d8f'),
  toilet: svg('#1a1210', '🚽', '#9a8f7f'),
  heart: svg('#2a0a12', '💋', '#c1121f'),
  broom: svg('#1a1408', '🧹', '#e9c46a'),
  curse: svg('#12081a', '🧿', '#7209b7'),
}
