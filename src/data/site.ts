// Imported so the built file name changes with its contents and caches never serve an old copy
import resume from '../assets/resume.pdf'

export const links = {
  github: 'https://github.com/Zend-Ry',
  linkedin: 'https://www.linkedin.com/in/rileydaigle/',
  linkedinMessage: 'https://www.linkedin.com/messaging/compose/?to=rileydaigle',
  instagram: 'https://www.instagram.com/riley.cc.daigle/',
  resume,
}

export const areas = [
  {
    title: 'Games',
    icon: 'gamepad',
    tone: 'accent',
    filter: 'games',
    text: 'Unity and Unreal gameplay, systems and UI. One game shipped on Steam.',
  },
  {
    title: 'Tools',
    icon: 'wrench',
    tone: 'accent-2',
    filter: 'tools',
    text: 'Desktop apps and helpers in C# and XAML that make other work faster.',
  },
  {
    title: 'Web',
    icon: 'globe',
    tone: 'accent',
    filter: 'web',
    text: 'React and TypeScript sites, from studio pages to this portfolio.',
  },
  {
    title: 'Infrastructure',
    icon: 'server',
    tone: 'accent-2',
    filter: undefined,
    text: 'A two-node Proxmox homelab with self-hosted services. It runs this site.',
  },
] as const

export const engines = ['Unity', 'Unreal Engine', 'Blender', '3ds Max', 'Git', 'Jira', 'Adobe Suite', 'Proxmox', 'Docker']
export const languages = ['C#', 'C++', 'TypeScript', 'JavaScript', 'Java', 'HTML/CSS', 'XAML']

export const experience = [
  { title: 'Receiver / Team Member', where: 'Canada Computers · Ottawa, ON', when: '2023 – Present', tone: 'accent' },
  { title: 'Game Development, Advanced Diploma', where: 'Algonquin College · Ottawa, ON', when: '2022 – 2025', tone: 'accent-2' },
  { title: 'Technology Consultant (Lead)', where: 'Staples · Huntsville, ON', when: '2018 – 2022', tone: 'accent' },
] as const

export const quotes = [
  'Creating immersive experiences and bringing interactive worlds to life through code and creativity.',
  'Crafting memorable gameplay experiences that captivate and inspire players.',
  'Turning imagination into interactive reality, one line of code at a time.',
  'Building worlds where players become heroes and stories come alive.',
  'Blending art, technology, and storytelling to create unforgettable gaming experiences.',
  'The best method for accelerating a computer is the one that boosts it by 9.8 m/s^2.',
  '// TODO: Make this fun.',
  'while(alive) { dev(); }',
  'Syntax errors build character.',
  '404: Quote not found',
  "It's not a bug, it's an emergent feature.",
  '"99 little bugs in the code, 99 little bugs... take one down, patch it around, 117 little bugs in the code.',
  'Refactor until morale improves.',
  'Compiles on my machine.',
  'Good design is invisible.',
  "Players won't read - design accordingly.",
  'Design for intent, not control.',
  "Design is solving problems you didn't know you had in ways you don't understand.",
  'Give the player a choice, even if both options are explode.',
  'Game feel is 80% juice and 20% vibes.',
  'Everything you place tells a story. Even that barrel.',
  "Is this technically 'playtesting'?",
  'Not just a pretty interface.',
  'I guess we doin circles now.',
  'Rate my topology. \t❒',
  'Reviewing Cookies...',
  'Also try Terraria!',
  'Also try Minecraft!',
  "Yes, I made this. No, it's not done.",
  'Loading: Existential dread.',
  'NullReferenceException: Brain not found.',
  'Made with love... and bugs.',
  'Why yes, that is intentional jank.',
  'Achievement unlocked: Visited Portfolio',
  "Don't worry, it compiled once.",
  'This website is held together by tape and passion.',
  "Oh hey, you're actually reading this?",
  "You're looking at this way too closely.",
  'You found the secret quote. Congrats?',
  'Made with love, rage, and a few Google searches.',
  'Feel free to pretend this is impressive.',
  'This quote was handcrafted just for you.',
  'You look like someone who appreciates good kerning.',
  'That font? Totally intentional.',
  'Will code for snacks. Or salary. Preferably both.',
  'Looking for a job? So am I!',
  'References available... if you roll a nat 20.',
  'Dear recruiter, I made this for you.',
  'Everything here was totally intentional. Probably.',
  '100% résumé. 0% imposter syndrome. (Okay, maybe 20%)',
  'Nat 20! :D',
  'Nat 1! :(',
  'Enigma\nArchon Plate\n"JahIthBer"',
]
