// The site's colours rotate once a day between three palettes (see index.css).
export const themes = [
  { id: 'green-violet', label: 'green + violet' },
  { id: 'green-gold', label: 'green + gold' },
  { id: 'violet-green', label: 'violet + green' },
] as const

const MS_PER_DAY = 24 * 60 * 60 * 1000

export function todaysTheme(now = new Date()) {
  // Local calendar day, so the colour changes at the visitor's midnight
  const localDay = Math.floor((now.getTime() - now.getTimezoneOffset() * 60_000) / MS_PER_DAY)
  return themes[localDay % themes.length]
}
