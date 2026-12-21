import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Nav from '../components/Nav'
import ProjectCard from '../components/ProjectCard'
import Swirl, { heroFades } from '../components/Swirl'
import { projects, type Kind } from '../data/projects'

// `type` is the ?type= value in the address, so a filter can be linked to
const filters: { label: string; type?: string; kind?: Kind }[] = [
  { label: 'All' },
  { label: 'Games', type: 'games', kind: 'Game' },
  { label: 'Tools', type: 'tools', kind: 'Tool' },
  { label: 'Web', type: 'web', kind: 'Web' },
]

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const kind = filters.find((f) => f.type && f.type === params.get('type'))?.kind
  const [newestFirst, setNewestFirst] = useState(true)

  const shown = projects.filter((p) => !kind || p.kind === kind)
  const years = [...new Set(shown.map((p) => p.year))].sort((a, b) => (newestFirst ? b - a : a - b))

  return (
    <main>
      <header className="relative min-h-[460px] max-lg:min-h-[380px]">
        <Swirl tint="hero" fades={heroFades} />
        <Nav current="Work" />
        <div className="wrap relative flex flex-col items-start gap-[18px] pt-[62px] max-lg:pt-10">
          <Link to="/" className="-my-3 py-3 text-sm leading-[1.35] font-medium text-soft hover:text-text">←  Home</Link>
          <p className="eyebrow text-sm tracking-[3px] text-accent">Projects</p>
          <h1 className="font-title text-[64px] leading-[1.05] font-bold max-lg:text-[40px]">All projects</h1>
          <p className="text-xl leading-[1.35] text-soft max-lg:text-base">
            Games, tools and websites, {newestFirst ? 'newest' : 'oldest'} first.
          </p>
        </div>
      </header>

      <div className="wrap flex items-center justify-between gap-4 py-2 max-lg:flex-col max-lg:items-start">
        <div className="flex flex-wrap gap-2.5">
          {filters.map((f) => {
            const active = f.kind === kind
            const count = projects.filter((p) => !f.kind || p.kind === f.kind).length
            return (
              <button
                key={f.label}
                type="button"
                onClick={() => setParams(f.type ? { type: f.type } : {}, { replace: true })}
                aria-pressed={active}
                className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-[15px] leading-[1.35] font-semibold ${
                  active ? 'bg-accent text-ink' : 'border border-line bg-card text-text hover:border-accent/50'
                }`}
              >
                {f.label}
                <span className={`font-label text-[13px] ${active ? 'text-ink' : 'text-muted'}`}>{count}</span>
              </button>
            )
          })}
        </div>
        <label className="relative">
          <span className="sr-only">Sort</span>
          <select
            value={newestFirst ? 'newest' : 'oldest'}
            onChange={(e) => setNewestFirst(e.target.value === 'newest')}
            className="appearance-none rounded-lg border border-line bg-bg py-2.5 pr-9 pl-4 text-[15px] leading-[1.35] font-medium text-soft"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[13px] text-muted">▾</span>
        </label>
      </div>

      <div className="wrap flex flex-col gap-14 pt-12 pb-24 max-lg:gap-10 max-lg:pt-8 max-lg:pb-14">
        {years.map((year) => {
          const inYear = shown.filter((p) => p.year === year)
          return (
            <section key={year} className="flex flex-col gap-6">
              <div className="flex items-center gap-5">
                <h2 className="font-label text-[28px] leading-[1.35] font-bold tracking-[1px]">{year}</h2>
                <span className="h-px flex-1 bg-line" />
                <span className="font-label text-[13px] font-semibold tracking-[2px] text-muted">
                  {inYear.length} {inYear.length === 1 ? 'project' : 'projects'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1 max-lg:gap-5">
                {inYear.map((project) => (
                  <ProjectCard key={project.slug} project={project} variant="list" />
                ))}
              </div>
            </section>
          )
        })}
        {years.length === 0 && <p className="text-muted">No projects here yet.</p>}
      </div>
    </main>
  )
}
