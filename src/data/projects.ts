import { links } from './site'

/** An image slot. Without `src` it renders a placeholder showing `label`. */
export type Media = { label: string; src?: string; caption?: string }

export type MediaRow = { columns: 1 | 2 | 3; framed?: boolean; items: Media[] }

export type Section =
  | { type: 'text'; title: string; paragraphs: string[]; rows?: MediaRow[] }
  | { type: 'split'; title: string; paragraphs: string[]; media: Media; mediaSide: 'left' | 'right' }
  | { type: 'team'; title: string; name: string; text: string; logo: Media }
  | { type: 'list'; title: string; intro: string; items: { title: string; text: string }[] }

export type Kind = 'Game' | 'Tool' | 'Web'

export type Project = {
  slug: string
  title: string
  kind: Kind
  year: number
  /** Third part of the hero label, e.g. "Shipped on Steam" */
  status: string
  /** One or two sentences for cards */
  summary: string
  /** Hero paragraph on the project page */
  intro: string
  tags: string[]
  image: Media
  link?: { label: string; href: string }
  facts: { label: string; value: string }[]
  sections: Section[]
}

export const projects: Project[] = [
  {
    slug: 'sample-project',
    title: 'Sample project',
    kind: 'Game',
    year: 2026,
    status: 'Work in progress',
    summary: 'A placeholder project that shows how cards and project pages look. Swap in a real one when it is ready.',
    intro:
      'A placeholder project that uses every block the project page supports: text, side-by-side media, galleries, a team card and a list of responsibilities.',
    tags: ['Unity', 'C#', 'Sample'],
    image: { label: 'Cover image' },
    link: { label: 'View on GitHub', href: links.github },
    facts: [
      { label: 'My role', value: 'Gameplay, UI/UX' },
      { label: 'Team', value: 'Solo' },
      { label: 'Built with', value: 'Unity · C#' },
      { label: 'Released', value: 'Not yet' },
    ],
    sections: [
      {
        type: 'text',
        title: 'Overview',
        paragraphs: [
          'Start with what the project is and why it exists. Two short paragraphs is usually enough.',
          'Say what the goal was and how it turned out.',
        ],
      },
      {
        type: 'split',
        title: 'Core mechanic',
        paragraphs: [
          'Describe the main thing the player does and what makes it feel good.',
          'A GIF or short clip works well next to this text.',
        ],
        media: { label: 'Gameplay GIF' },
        mediaSide: 'right',
      },
      {
        type: 'split',
        title: 'Systems',
        paragraphs: ['Explain one system in more depth: how it works and what you learned building it.'],
        media: { label: 'Screenshot' },
        mediaSide: 'left',
      },
      {
        type: 'text',
        title: 'Concept art',
        paragraphs: ['A row of three images with short captions.'],
        rows: [
          {
            columns: 3,
            items: [
              { label: 'Concept', caption: 'First concept' },
              { label: 'Concept', caption: 'Second concept' },
              { label: 'Concept', caption: 'Third concept' },
            ],
          },
        ],
      },
      {
        type: 'text',
        title: 'Environments',
        paragraphs: ['One wide image, then two side by side.'],
        rows: [
          { columns: 1, items: [{ label: 'Wide screenshot', caption: 'Main level' }] },
          {
            columns: 2,
            items: [
              { label: 'Screenshot', caption: 'Second level' },
              { label: 'Screenshot', caption: 'Third level' },
            ],
          },
        ],
      },
      {
        type: 'text',
        title: 'Characters',
        paragraphs: ['Model renders sit on framed tiles.'],
        rows: [
          {
            columns: 3,
            framed: true,
            items: [
              { label: 'Render', caption: 'Hero' },
              { label: 'Render', caption: 'Enemy' },
              { label: 'Render', caption: 'Boss' },
            ],
          },
        ],
      },
      {
        type: 'team',
        title: 'The team',
        name: 'Team name',
        text: 'A sentence or two about who built this and how the team came together.',
        logo: { label: 'Team logo' },
      },
      {
        type: 'list',
        title: 'My part',
        intro: 'Sum up what you were responsible for.',
        items: [
          { title: 'Gameplay programming', text: 'Player movement and combat in C#' },
          { title: 'UI/UX', text: 'Menus and HUD' },
          { title: 'Tools', text: 'Editor scripts for level layout' },
          { title: 'Release', text: 'Build pipeline and store page' },
        ],
      },
    ],
  },
]

export const kindTone = (kind: Kind) => (kind === 'Game' ? 'bg-accent' : 'bg-accent-2')
