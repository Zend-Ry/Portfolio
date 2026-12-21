import { useState } from 'react'
import { Link } from 'react-router-dom'
import { links } from '../data/site'
import Icon from './Icon'

const items = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Contact', to: '/#contact' },
]

/** `current` highlights a link, e.g. "Work" on project pages */
export default function Nav({ current }: { current?: string }) {
  const [open, setOpen] = useState(false)

  return (
    <nav className="relative z-20">
      <div className="wrap flex h-[88px] items-center justify-between max-lg:h-16">
        <Link to="/" className="font-label text-lg leading-[1.35] font-bold tracking-[2px] max-lg:text-[15px]">
          RILEY DAIGLE
        </Link>

        <div className="flex items-center gap-9 max-lg:hidden">
          {items.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`text-[15px] leading-[1.35] font-medium hover:text-text ${item.label === current ? 'text-text' : 'text-soft'}`}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={links.resume}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-accent px-4 py-2.5 text-[15px] leading-[1.35] font-semibold text-accent hover:bg-accent/10"
          >
            Résumé
            <Icon name="download" size={16} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex size-10 items-center justify-center rounded-lg border border-white/20 lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {open && (
        <div className="wrap absolute inset-x-0 top-16 flex flex-col gap-1 rounded-xl border border-line bg-card p-3 lg:hidden">
          {items.map((item) => (
            <Link key={item.label} to={item.to} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 font-medium text-soft hover:bg-chip">
              {item.label}
            </Link>
          ))}
          <a href={links.resume} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-lg px-3 py-3 font-semibold text-accent hover:bg-chip">
            Résumé
            <Icon name="download" size={16} />
          </a>
        </div>
      )}
    </nav>
  )
}
