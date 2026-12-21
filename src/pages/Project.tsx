import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import Nav from '../components/Nav'
import Swirl, { bandFade, heroFades, imageHeroFadeMobile, imageHeroFades, nextFade } from '../components/Swirl'
import { Button, Dot, MediaBox } from '../components/ui'
import { projects, type Media, type MediaRow, type Section } from '../data/projects'
import NotFound from './NotFound'

const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const pad = (n: number) => String(n).padStart(2, '0')

/** Id of the section nearest the top of the viewport */
function useActiveSection(idKey: string) {
  const [active, setActive] = useState(idKey.split(' ')[0])
  useEffect(() => {
    const ids = idKey.split(' ')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      // Only the top 40% of the viewport counts as "reading"
      { rootMargin: '0px 0px -60% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [idKey])
  return active
}

const number = (n: number) => (
  <p className="eyebrow text-sm tracking-[3px] text-accent max-lg:text-[11px] max-lg:tracking-[2.5px]">{pad(n)}</p>
)
const heading = (title: string, small = false) => (
  <h2 className={`font-title leading-[1.15] font-bold max-lg:text-[26px] max-lg:leading-[1.2] ${small ? 'text-[32px]' : 'text-4xl'}`}>
    {title}
  </h2>
)
const paragraphs = (items: string[], small = false) =>
  items.map((p) => (
    <p key={p} className={`max-w-[760px] text-soft max-lg:text-base max-lg:leading-[1.65] ${small ? 'text-[17px] leading-[1.7]' : 'text-lg leading-[1.7]'}`}>
      {p}
    </p>
  ))

// Image proportions from the Penpot project page (3-up 282×282, wide 880×440, 2-up 432×260)
const rowAspect = { 1: 'aspect-[2/1]', 2: 'aspect-[432/260]', 3: 'aspect-square' }
const rowCols = { 1: 'grid-cols-1', 2: 'grid-cols-2', 3: 'grid-cols-3' }

type Open = (media: Media) => void

/** Wraps an image so a click or tap opens it full size */
function Zoom({ media, onOpen, className, children }: { media: Media; onOpen: Open; className: string; children: ReactNode }) {
  if (!media.src) return <div className={className}>{children}</div>
  return (
    <button type="button" onClick={() => onOpen(media)} aria-label={`Open ${media.caption ?? media.label} full size`} className={`block cursor-zoom-in ${className}`}>
      {children}
    </button>
  )
}

/** Full-screen view of one image; click, tap or Esc closes it */
function Lightbox({ media, onClose }: { media: Media | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    if (media) ref.current?.showModal()
  }, [media])
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={() => ref.current?.close()}
      className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/90"
    >
      {/* On portrait screens wide images keep their height and scroll sideways */}
      {media && (
        <div className="max-w-[96vw] overflow-x-auto rounded-lg">
          <img
            src={media.src}
            alt={media.caption ?? media.label}
            className="max-h-[92vh] max-w-[96vw] cursor-zoom-out object-contain portrait:h-[80vh] portrait:max-h-none portrait:w-auto portrait:max-w-none"
          />
        </div>
      )}
    </dialog>
  )
}

function Row({ row, onOpen }: { row: MediaRow; onOpen: Open }) {
  return (
    <div className={`grid gap-4 max-lg:gap-2 ${rowCols[row.columns]}`}>
      {row.items.map((item, i) => (
        <figure key={i} className="flex flex-col gap-2.5">
          {row.framed ? (
            <Zoom media={item} onOpen={onOpen} className="relative aspect-[282/320] w-full overflow-hidden rounded-xl border border-line bg-card">
              <MediaBox media={item} contain className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] rounded-lg max-lg:inset-2 max-lg:h-[calc(100%-1rem)] max-lg:w-[calc(100%-1rem)]" />
            </Zoom>
          ) : (
            // overflow-hidden stops a tall image from stretching the box past its aspect ratio
            <div
              style={row.aspect ? { aspectRatio: row.aspect } : undefined}
              className={`relative overflow-hidden rounded-xl max-lg:rounded-lg ${row.aspect ? '' : rowAspect[row.columns]}`}
            >
              <Zoom media={item} onOpen={onOpen} className="absolute inset-0 size-full">
                <MediaBox media={item} className="size-full" />
              </Zoom>
            </div>
          )}
          {item.caption && <figcaption className="eyebrow text-[13px] tracking-[2px] text-muted max-lg:text-[11px]">{item.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

function Block({ section, n, onOpen }: { section: Section; n: number; onOpen: Open }) {
  const id = sectionId(section.title)
  const base = 'flex scroll-mt-6 flex-col gap-5 max-lg:gap-3.5'

  switch (section.type) {
    case 'text':
      return (
        <section id={id} className={base}>
          {number(n)}
          {heading(section.title)}
          {paragraphs(section.paragraphs)}
          {section.rows?.map((row, i) => <Row key={i} row={row} onOpen={onOpen} />)}
        </section>
      )
    case 'split':
      return (
        <section
          id={id}
          className={`flex scroll-mt-6 items-center gap-10 max-lg:flex-col max-lg:items-stretch max-lg:gap-3.5 ${section.mediaSide === 'left' ? 'flex-row-reverse' : ''}`}
        >
          <div className="flex flex-1 flex-col gap-5 max-lg:gap-3.5">
            {number(n)}
            {heading(section.title, true)}
            {paragraphs(section.paragraphs, true)}
          </div>
          <Zoom media={section.media} onOpen={onOpen} className="aspect-[440/300] w-[440px] shrink-0 overflow-hidden rounded-xl max-lg:aspect-[342/192] max-lg:w-full">
            <MediaBox media={section.media} className="size-full" />
          </Zoom>
        </section>
      )
    case 'team':
      return (
        <section id={id} className={base}>
          {number(n)}
          {heading(section.title)}
          <div className="flex items-center gap-10 rounded-[14px] border border-line bg-card p-8 max-lg:flex-col max-lg:items-start max-lg:gap-5 max-lg:p-5">
            <div
              style={{ background: section.logoBackground }}
              className="flex h-[150px] w-[300px] shrink-0 items-center justify-center rounded-[10px] px-5 max-lg:w-full"
            >
              <MediaBox media={section.logo} contain className="size-full rounded-[10px]" />
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="font-title text-2xl leading-[1.35] font-bold">{section.name}</h3>
              <p className="leading-[1.65] text-soft">{section.text}</p>
            </div>
          </div>
        </section>
      )
    case 'list':
      return (
        <section id={id} className={base}>
          {number(n)}
          {heading(section.title)}
          {paragraphs([section.intro])}
          <div className="grid grid-cols-2 gap-4 max-lg:grid-cols-1 max-lg:gap-2.5">
            {section.items.map((item) => (
              <div key={item.title} className="flex flex-col gap-1.5 rounded-xl border border-line bg-card p-5">
                <div className="flex items-center gap-2.5">
                  <Dot className="bg-accent" />
                  <h3 className="font-title text-[17px] leading-[1.35] font-bold">{item.title}</h3>
                </div>
                <p className="text-[15px] leading-[1.35] text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      )
  }
}

export default function Project() {
  const { slug } = useParams()
  const ordered = [...projects].sort((a, b) => b.year - a.year)
  const index = ordered.findIndex((p) => p.slug === slug)
  const project = ordered[index]

  const [viewing, setViewing] = useState<Media | null>(null)
  const active = useActiveSection(project?.sections.map((s) => sectionId(s.title)).join(' ') ?? '')

  if (!project) return <NotFound />

  // Next project runs newest to oldest and wraps to the start
  const next = ordered[(index + 1) % ordered.length]
  const activeTitle = project.sections.find((s) => sectionId(s.title) === active)?.title

  return (
    <main>
      <header className="relative min-h-[720px] max-lg:min-h-[640px]">
        {project.hero ? (
          <div aria-hidden="true" className="absolute inset-0">
            <img src={project.hero} alt="" className="size-full object-cover" />
            {imageHeroFades.map((f) => <div key={f} className="absolute inset-0 max-lg:hidden" style={{ background: f }} />)}
            <div className="absolute inset-0 lg:hidden" style={{ background: imageHeroFadeMobile }} />
          </div>
        ) : (
          <Swirl tint="hero" fades={heroFades} />
        )}
        <Nav current="Work" />
        <div className="wrap relative flex flex-col items-start gap-6 pt-[82px] pb-16 max-lg:gap-4 max-lg:pt-[46px]">
          <Link to="/projects" className="-my-3 py-3 text-sm leading-[1.35] font-medium text-soft hover:text-text">←  All projects</Link>
          <p className="eyebrow text-sm tracking-[3px] whitespace-pre text-accent max-lg:text-[11px] max-lg:tracking-[2.5px]">
            {`${project.kind}  ·  ${project.year}  ·  ${project.status}`}
          </p>
          {project.logo ? (
            <h1>
              <img src={project.logo} alt={project.title} className="h-[195px] max-w-full max-lg:h-32" />
            </h1>
          ) : (
            <h1 className="max-w-[640px] font-title text-7xl leading-[1.05] font-bold max-lg:text-5xl">{project.title}</h1>
          )}
          <p className="max-w-[580px] text-xl leading-[1.55] text-soft max-lg:text-base">{project.intro}</p>
          {project.link && (
            <Button href={project.link.href} icon="arrowUpRight" className="max-lg:w-full">{project.link.label}</Button>
          )}
        </div>
      </header>

      <div className="wrap grid grid-cols-4 gap-0 rounded-[14px] border border-line bg-card px-8 py-7 max-lg:grid-cols-2 max-lg:gap-2.5 max-lg:border-0 max-lg:bg-transparent max-lg:p-0">
        {project.facts.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-2 max-lg:gap-1.5 max-lg:rounded-xl max-lg:border max-lg:border-line max-lg:bg-card max-lg:p-3.5">
            <p className="eyebrow text-sm tracking-[3px] text-muted max-lg:text-[11px] max-lg:tracking-[2px]">{fact.label}</p>
            <p className="leading-[1.35] font-medium max-lg:text-sm">{fact.value}</p>
          </div>
        ))}
      </div>

      <div className="wrap flex gap-20 pt-24 pb-16 max-lg:flex-col max-lg:gap-8 max-lg:pt-4 max-lg:pb-12">
        {/* Desktop: sticky list. Mobile: dropdown. */}
        <nav aria-label="On this page" className="w-60 shrink-0 max-lg:hidden">
          <div className="sticky top-8 flex flex-col gap-3.5">
            <p className="eyebrow text-sm tracking-[3px] text-muted">On this page</p>
            {project.sections.map((s) => {
              const on = sectionId(s.title) === active
              return (
                <a
                  key={s.title}
                  href={`#${sectionId(s.title)}`}
                  className={`border-l-2 pl-3 text-[15px] leading-[1.35] ${on ? 'border-accent font-semibold text-text' : 'border-line text-muted hover:text-soft'}`}
                >
                  {s.title}
                </a>
              )
            })}
          </div>
        </nav>
        <details className="group rounded-[10px] border border-line bg-card lg:hidden">
          <summary className="flex h-12 cursor-pointer list-none items-center justify-between px-4 text-[15px] font-medium">
            On this page: {activeTitle}
            <span className="text-muted transition-transform group-open:rotate-180">▾</span>
          </summary>
          <div className="flex flex-col pb-2">
            {project.sections.map((s) => (
              <a key={s.title} href={`#${sectionId(s.title)}`} className="px-4 py-2 text-[15px] text-soft">
                {s.title}
              </a>
            ))}
          </div>
        </details>

        <div className="flex min-w-0 flex-1 flex-col gap-[72px] max-lg:gap-12">
          {project.sections.map((section, i) => (
            <Block key={section.title} section={section} n={i + 1} onOpen={setViewing} />
          ))}
        </div>
      </div>

      {next !== project && (
        <div className="wrap pt-8 pb-16">
          <Link to={`/projects/${next.slug}`} className="group relative block overflow-hidden rounded-2xl">
            {next.image.src ? (
              <div aria-hidden="true" className="absolute inset-0">
                <img src={next.image.src} alt="" className="size-full object-cover" />
                {nextFade.map((f) => <div key={f} className="absolute inset-0" style={{ background: f }} />)}
              </div>
            ) : (
              <Swirl tint="alt" fades={bandFade} />
            )}
            <div className="relative flex flex-col gap-3 px-14 py-16 max-lg:px-6 max-lg:py-10">
              <p className="eyebrow text-sm tracking-[3px] text-accent">Next project</p>
              <p className="font-title text-[44px] leading-[1.2] font-bold max-lg:text-3xl">
                {next.title}  <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
              <p className="eyebrow text-[13px] tracking-[2px] whitespace-pre text-muted">
                {`${next.kind}  ·  ${next.year}`}
              </p>
            </div>
          </Link>
        </div>
      )}
      <Lightbox media={viewing} onClose={() => setViewing(null)} />
    </main>
  )
}
