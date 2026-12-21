import type { CSSProperties } from 'react'
import swirl from '../assets/swirl.webp'

type Props = {
  /** "hero" uses the page's main tint, "alt" the second colour (About, Contact) */
  tint: 'hero' | 'alt'
  /** CSS gradients layered on top to fade into the page */
  fades?: string[]
  className?: string
}

/** Swirl backdrop: image, colour tint (blend mode), then fades. Fills its positioned parent. */
export default function Swirl({ tint, fades = [], className = '' }: Props) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 isolate overflow-hidden ${className}`}>
      <img src={swirl} alt="" className="size-full object-cover" />
      <div
        className="absolute inset-0"
        style={{ background: `var(--${tint}-tint)`, mixBlendMode: `var(--${tint}-tint-blend)` as CSSProperties['mixBlendMode'] }}
      />
      {fades.map((f) => (
        <div key={f} className="absolute inset-0" style={{ background: f }} />
      ))}
    </div>
  )
}

// Gradient stops from the Penpot "Fade left" / "Fade bottom" layers
const bg = (alpha: number) => `color-mix(in srgb, var(--bg) ${alpha * 100}%, transparent)`
export const heroFades = [
  `linear-gradient(to right, ${bg(0.95)} 0%, ${bg(0.55)} 55%, ${bg(0.1)} 100%)`,
  `linear-gradient(to bottom, ${bg(0)} 55%, ${bg(1)} 100%)`,
]
export const bandFade = [`linear-gradient(to right, ${bg(0.9)} 0%, ${bg(0.2)} 100%)`]
export const nextFade = [`linear-gradient(to right, ${bg(0.95)} 0%, ${bg(0.7)} 50%, ${bg(0.2)} 100%)`]
export const imageHeroFades = [
  `linear-gradient(to right, ${bg(0.92)} 0%, ${bg(0.5)} 50%, ${bg(0)} 85%)`,
  `linear-gradient(to bottom, ${bg(0.6)} 0%, ${bg(0)} 20%, ${bg(0)} 50%, ${bg(1)} 100%)`,
]
// Phones: one top-to-bottom fade ("Mobile · Pantry Raid" board)
export const imageHeroFadeMobile = `linear-gradient(to bottom, ${bg(0.6)} 0%, ${bg(0.55)} 35%, ${bg(1)} 100%)`
