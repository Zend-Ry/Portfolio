import { Link } from 'react-router-dom'
import { kindTone, type Project } from '../data/projects'
import Icon from './Icon'
import { Chip, Dot, MediaBox } from './ui'

/**
 * "home": larger title, "Read more" in the meta row (Home · Selected work).
 * "list": smaller title, "Read more" under the tags (All projects).
 */
export default function ProjectCard({ project, variant }: { project: Project; variant: 'home' | 'list' }) {
  const home = variant === 'home'
  const readMore = (
    <span className="inline-flex items-center gap-1.5 text-sm leading-[1.35] font-semibold text-accent">
      Read more
      <Icon name="arrowRight" size={15} />
    </span>
  )

  return (
    <Link
      to={`/projects/${project.slug}`}
      className="group flex flex-col overflow-hidden rounded-[14px] border border-line bg-card transition-colors hover:border-accent/50"
    >
      <MediaBox media={project.image} className={`w-full ${home ? 'aspect-[588/330]' : 'aspect-[588/320]'}`} />
      <div className={`flex flex-col max-lg:gap-2.5 max-lg:p-5 ${home ? 'gap-3.5 p-7' : 'gap-3 px-7 pt-6 pb-7'}`}>
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2.5">
            <Dot className={kindTone(project.kind)} />
            <span className="eyebrow text-[13px] tracking-[2px] whitespace-pre text-muted">
              {`${project.kind}  ·  ${project.year}`}
            </span>
          </span>
          {home && <span className="max-lg:hidden">{readMore}</span>}
        </div>
        <h3
          className={`font-title leading-[1.35] font-bold max-lg:text-xl ${home ? 'text-[30px]' : 'text-[22px] leading-[1.2]'}`}
        >
          {project.title}
        </h3>
        <p className={`leading-[1.55] max-lg:text-sm max-lg:text-soft ${home ? 'text-base text-muted' : 'text-[15px] text-soft'}`}>
          {project.summary}
        </p>
        <div className={`flex flex-wrap ${home ? 'gap-2' : 'gap-1.5'}`}>
          {project.tags.map((tag) => (
            <Chip key={tag}>{tag}</Chip>
          ))}
        </div>
        {!home && readMore}
      </div>
    </Link>
  )
}
