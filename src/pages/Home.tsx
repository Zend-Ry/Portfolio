import { useState } from 'react'
import { Link } from 'react-router-dom'
import Icon, { type IconName } from '../components/Icon'
import Nav from '../components/Nav'
import ProjectCard from '../components/ProjectCard'
import Swirl, { bandFade, heroFades } from '../components/Swirl'
import { Button, Chip, Dot, SectionTitle } from '../components/ui'
import { projects } from '../data/projects'
import { areas, engines, experience, languages, links, quotes } from '../data/site'

const randomQuote = () => quotes[Math.floor(Math.random() * quotes.length)]

// Home shows the newest projects; the rest are on /projects
const SELECTED_COUNT = 4

function Hero() {
  const [quote, setQuote] = useState(randomQuote)

  return (
    <header className="relative min-h-[860px] max-lg:min-h-[760px]">
      <Swirl tint="hero" fades={heroFades} />
      <Nav />
      <div className="wrap relative flex flex-col items-start gap-7 pt-[142px] max-lg:gap-5 max-lg:pt-[86px]">
        <p className="eyebrow text-[15px] tracking-[3px] text-accent max-lg:text-[11px] max-lg:tracking-[2.5px]">
          Developer  ·  Designer  ·  Programmer
        </p>
        <h1 className="max-w-[720px] font-label text-[112px] leading-[0.95] font-bold tracking-[-1px] max-lg:text-[64px] max-lg:tracking-normal">
          RILEY DAIGLE
        </h1>
        <p className="max-w-[600px] text-2xl leading-[1.45] text-soft max-lg:text-lg max-lg:leading-[1.5]">
          I build games, tools and websites, and the servers they run on.
        </p>
        <div className="flex max-w-full items-center gap-3 rounded-[10px] border border-white/8 bg-black/45 px-4 py-3 max-lg:gap-2.5 max-lg:px-3.5 max-lg:py-2.5">
          <span className="font-mono text-sm leading-[1.35] whitespace-pre-line text-quote max-lg:text-[13px]">{quote}</span>
          <button
            type="button"
            onClick={() => setQuote(randomQuote())}
            aria-label="Show another quote"
            className="shrink-0 text-accent hover:opacity-80"
          >
            <Icon name="refresh" size={16} />
          </button>
        </div>
        <div className="flex gap-3 max-lg:w-full max-lg:flex-col max-lg:gap-2.5">
          <Button href="/#work" icon="arrowRight">See my work</Button>
          <Button href={links.github} variant="outline" icon="github">GitHub</Button>
        </div>
      </div>
    </header>
  )
}

function BuildsAnything() {
  return (
    <section className="wrap flex flex-col gap-8 pt-6 pb-24 max-lg:gap-4 max-lg:pt-4 max-lg:pb-14">
      <p className="eyebrow text-sm tracking-[3px] text-accent max-lg:text-xs max-lg:tracking-[2.5px]">Builds anything</p>
      <div className="grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-lg:gap-2.5">
        {areas.map((area) => {
          const content = (
            <>
              <span
                className={`flex size-11 items-center justify-center rounded-[10px] max-lg:size-9 max-lg:rounded-lg ${
                  area.tone === 'accent' ? 'bg-accent/14 text-accent' : 'bg-accent-2/14 text-accent-2'
                }`}
              >
                <Icon name={area.icon as IconName} size={22} />
              </span>
              <h3 className="font-title text-[22px] leading-[1.35] font-bold max-lg:text-base">{area.title}</h3>
              <p className="text-[15px] leading-[1.55] text-muted max-lg:text-[13px] max-lg:leading-[1.5]">{area.text}</p>
            </>
          )
          const cls = 'flex flex-col gap-3.5 rounded-xl border border-line bg-card p-6 max-lg:gap-2.5 max-lg:p-4'
          // Areas with a project type link to /projects filtered to it
          return area.filter ? (
            <Link key={area.title} to={`/projects?type=${area.filter}`} className={`${cls} transition-colors hover:border-accent/50`}>
              {content}
            </Link>
          ) : (
            <div key={area.title} className={cls}>{content}</div>
          )
        })}
      </div>
    </section>
  )
}

function SelectedWork() {
  const selected = [...projects].sort((a, b) => b.year - a.year).slice(0, SELECTED_COUNT)

  return (
    <section id="work" className="wrap flex scroll-mt-6 flex-col gap-12 pt-16 pb-28 max-lg:gap-5 max-lg:pt-6 max-lg:pb-14">
      <div className="flex items-end justify-between">
        <SectionTitle label="Selected work" title="Things I've built" />
        <Link to="/projects" className="flex items-center gap-2 text-[15px] font-semibold text-accent max-lg:hidden">
          All projects
          <Icon name="arrowRight" size={16} />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-6 max-lg:grid-cols-1 max-lg:gap-5">
        {selected.map((project) => (
          <ProjectCard key={project.slug} project={project} variant="home" />
        ))}
      </div>
      <Link
        to="/projects"
        className="flex h-12 items-center justify-center gap-2 rounded-lg border border-accent text-[15px] font-semibold text-accent lg:hidden"
      >
        All projects
        <Icon name="arrowRight" size={16} />
      </Link>
    </section>
  )
}

function About() {
  const chipGroup = (label: string, items: string[]) => (
    <div className="flex flex-col gap-3 max-lg:gap-2.5">
      <p className="eyebrow text-sm tracking-[3px] text-muted max-lg:text-[11px] max-lg:tracking-[2.5px]">{label}</p>
      <div className="flex flex-wrap gap-2 max-lg:gap-1.5">
        {items.map((item) => (
          <Chip key={item} size="md">{item}</Chip>
        ))}
      </div>
    </div>
  )
  const social = 'flex size-12 items-center justify-center rounded-lg border border-white/25 hover:bg-white/5 max-lg:h-11 max-lg:w-auto max-lg:flex-1'

  return (
    <section id="about" className="wrap flex scroll-mt-6 flex-col gap-12 pt-4 pb-28 max-lg:gap-5 max-lg:pt-6 max-lg:pb-14">
      <SectionTitle label="About" title="Hey, I'm Riley" />
      <div className="flex gap-14 max-lg:flex-col max-lg:gap-5">
        <div className="relative flex h-[480px] w-[400px] shrink-0 items-center justify-center overflow-hidden rounded-2xl max-lg:h-[300px] max-lg:w-full max-lg:rounded-[14px]">
          <Swirl tint="alt" />
          <div className="relative flex h-80 w-[260px] flex-col items-center justify-center gap-2.5 rounded-[14px] border-2 border-dashed border-white/80 bg-black/30 text-white max-lg:h-[220px] max-lg:w-[180px]">
            <Icon name="image" size={30} />
            <span className="font-mono text-[13px]">Illustration of Riley</span>
          </div>
        </div>
        <div className="flex flex-col gap-[26px] max-lg:gap-5">
          <p className="text-[21px] leading-[1.6] font-medium max-lg:text-[17px]">
            Some of my favourite memories are playing Diablo II with my parents. That, and wanting to know how things
            work, led me to game development. I like writing clean, fast code and building systems that feel good to
            use.
          </p>
          <p className="max-w-[700px] text-[17px] leading-[1.6] text-muted max-lg:text-[15px]">
            Off the clock I play RPGs and racing games, chip away at a Pokémon Living Dex, play Magic: The Gathering and
            I'm learning D&D and Warhammer.
          </p>
          {chipGroup('Engines & tools', engines)}
          {chipGroup('Languages', languages)}
          <div className="flex gap-3 max-lg:flex-col max-lg:gap-5">
            <Button href={links.resume} icon="arrowUpRight">View my CV</Button>
            <div className="flex gap-2 max-lg:gap-2.5">
              <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={social}>
                <Icon name="github" size={20} />
              </a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={social}>
                <Icon name="linkedin" size={20} />
              </a>
              <a href={links.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={social}>
                <Icon name="instagram" size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="wrap flex scroll-mt-6 flex-col gap-12 pt-4 pb-28 max-lg:gap-5 max-lg:pt-6 max-lg:pb-14">
      <SectionTitle label="Experience" title="Work & school" />
      <div className="border-t border-line">
        {experience.map((row) => (
          <div
            key={row.title}
            className="flex items-center justify-between border-b border-line py-7 max-lg:flex-col-reverse max-lg:items-start max-lg:gap-1.5 max-lg:py-[18px]"
          >
            <div className="flex items-center gap-[18px] max-lg:flex-col max-lg:items-start max-lg:gap-1.5">
              <Dot className={`max-lg:hidden ${row.tone === 'accent' ? 'bg-accent' : 'bg-accent-2'}`} />
              <h3 className="font-title text-[22px] leading-[1.35] font-bold max-lg:text-lg">{row.title}</h3>
              <p className="leading-[1.35] text-muted max-lg:text-sm">{row.where}</p>
            </div>
            <p className="eyebrow flex items-center gap-2.5 text-sm tracking-[2px] text-muted max-lg:text-[11px]">
              <Dot className={`lg:hidden ${row.tone === 'accent' ? 'bg-accent' : 'bg-accent-2'}`} />
              {row.when}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="wrap scroll-mt-6 pt-4 pb-12 max-lg:pt-2">
      <div className="relative overflow-hidden rounded-2xl">
        <Swirl tint="alt" fades={bandFade} />
        <div className="relative flex flex-col items-start gap-[18px] px-16 py-[72px] max-lg:px-6 max-lg:py-10">
          <p className="eyebrow text-sm tracking-[3px] text-contact-label max-lg:text-xs">Contact</p>
          <h2 className="font-title text-6xl leading-none font-bold text-white max-lg:text-4xl max-lg:leading-[1.1]">
            Let's build something.
          </h2>
          <p className="text-[19px] leading-[1.35] text-contact-body max-lg:text-base">
            Open to development roles and fun side projects.
          </p>
          <div className="flex gap-3 max-lg:w-full max-lg:flex-col max-lg:gap-2.5">
            <Button href={links.linkedinMessage} variant="light" icon="linkedin" iconFirst>Message on LinkedIn</Button>
            <Button href={links.github} variant="outline" icon="github">GitHub</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main>
      <Hero />
      <BuildsAnything />
      <SelectedWork />
      <About />
      <Experience />
      <Contact />
    </main>
  )
}
