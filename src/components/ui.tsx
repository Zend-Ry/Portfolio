import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Media } from '../data/projects'
import Icon, { type IconName } from './Icon'

const buttonBase = 'inline-flex items-center justify-center gap-2.5 rounded-lg px-[22px] py-3.5 text-base font-semibold leading-[1.35] transition-opacity hover:opacity-85'
const buttonStyles = {
  primary: 'bg-accent text-ink',
  outline: 'border border-white/25 text-text',
  light: 'bg-white text-bg',
}

type ButtonProps = {
  href: string
  variant?: keyof typeof buttonStyles
  icon?: IconName
  iconFirst?: boolean
  className?: string
  children: ReactNode
}

/** Internal pages ("/...") use the router; files and other sites open in a new tab. */
export function Button({ href, variant = 'primary', icon, iconFirst, className = '', children }: ButtonProps) {
  const content = (
    <>
      {iconFirst && icon && <Icon name={icon} />}
      {children}
      {!iconFirst && icon && <Icon name={icon} />}
    </>
  )
  const cls = `${buttonBase} ${buttonStyles[variant]} ${className}`
  const isPage = href.startsWith('/') && !/\.\w+$/.test(href)
  return isPage ? (
    <Link to={href} className={cls}>{content}</Link>
  ) : (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>{content}</a>
  )
}

export function Chip({ children, size = 'sm' }: { children: ReactNode; size?: 'sm' | 'md' }) {
  const sizing = size === 'sm' ? 'px-2.5 py-[5px] text-[13px]' : 'px-[11px] py-1.5 text-sm'
  return (
    <span className={`rounded-md bg-chip font-label font-medium leading-[1.35] tracking-[0.5px] text-soft ${sizing}`}>
      {children}
    </span>
  )
}

export function Dot({ className }: { className: string }) {
  return <span className={`size-2 shrink-0 rounded-full ${className}`} />
}

/** Eyebrow label + big title used at the top of each Home section */
export function SectionTitle({ label, title }: { label: string; title: string }) {
  return (
    <div className="flex flex-col gap-3 max-lg:gap-5">
      <p className="eyebrow text-sm tracking-[3px] text-accent max-lg:text-xs max-lg:tracking-[2.5px]">{label}</p>
      <h2 className="font-title text-5xl leading-[1.05] font-bold max-lg:text-[30px] max-lg:leading-[1.15]">{title}</h2>
    </div>
  )
}

/** Image, or a placeholder until a real image is added */
export function MediaBox({ media, contain, className = '' }: { media: Media; contain?: boolean; className?: string }) {
  if (media.src) {
    const fit = contain ? 'object-contain' : `object-cover ${media.top ? 'object-top' : ''}`
    const img = <img src={media.src} alt={media.caption ?? media.label} loading="lazy" className={`${fit} ${className}`} />
    if (!media.badge) return img
    return (
      <div className={`relative ${className}`}>
        <img src={media.src} alt={media.caption ?? media.label} loading="lazy" className={`size-full ${fit} rounded-[inherit]`} />
        <span className="absolute top-3 left-3 rounded-md bg-black/70 px-2 py-1 font-label text-[11px] leading-[1.35] font-bold tracking-[2px] text-white">
          {media.badge}
        </span>
      </div>
    )
  }
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2.5 bg-chip text-muted ${className}`}
    >
      <Icon name="image" size={28} />
      <span className="font-mono text-[13px]">{media.label}</span>
    </div>
  )
}
