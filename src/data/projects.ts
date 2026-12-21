import arcanaCard from '../assets/projects/arcana/card.webp'
import arcanaCollection from '../assets/projects/arcana/collection.webp'
import arcanaHome from '../assets/projects/arcana/home.webp'
import arcanaPackCard from '../assets/projects/arcana/pack-card.webp'
import arcanaPack from '../assets/projects/arcana/pack-reveal.webp'
import arcanaPackSummary from '../assets/projects/arcana/pack-summary.webp'
import arcanaPackTear from '../assets/projects/arcana/pack-tear.webp'
import arcanaScan from '../assets/projects/arcana/scan.webp'
import arcanaScanned from '../assets/projects/arcana/scanned-list.webp'
import arcanaSearch from '../assets/projects/arcana/search.webp'
import prBear from '../assets/projects/pantry-raid/bear.webp'
import prCaffiendLogo from '../assets/projects/pantry-raid/caffiend-logo.webp'
import prDiner from '../assets/projects/pantry-raid/diner.webp'
import prFast from '../assets/projects/pantry-raid/fast-action.webp'
import prHero from '../assets/projects/pantry-raid/hero.webp'
import prIcy from '../assets/projects/pantry-raid/icy.webp'
import prKitchen from '../assets/projects/pantry-raid/kitchen.webp'
import prLogo from '../assets/projects/pantry-raid/logo.svg'
import prSavory from '../assets/projects/pantry-raid/savory.webp'
import prScarecrow from '../assets/projects/pantry-raid/scarecrow.webp'
import prSketch from '../assets/projects/pantry-raid/sketch.webp'
import prSnail from '../assets/projects/pantry-raid/snail.webp'
import prSour from '../assets/projects/pantry-raid/sour.webp'
import prSpicy from '../assets/projects/pantry-raid/spicy.webp'
import prTreasure from '../assets/projects/pantry-raid/treasure.webp'

/** An image slot. Without `src` it renders a placeholder showing `label`. */
export type Media = {
  label: string
  src?: string
  caption?: string
  /** Small tag in the corner, e.g. "GIF" */
  badge?: string
  /** Crop from the top instead of the centre (tall screenshots) */
  top?: boolean
}

/** `aspect` overrides the default image shape, e.g. "390/844" for phone screens */
export type MediaRow = { columns: 1 | 2 | 3; framed?: boolean; aspect?: string; items: Media[] }

export type Section =
  | { type: 'text'; title: string; paragraphs: string[]; rows?: MediaRow[] }
  | { type: 'split'; title: string; paragraphs: string[]; media: Media; mediaSide: 'left' | 'right' }
  | { type: 'team'; title: string; name: string; text: string; logo: Media; logoBackground?: string }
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
  /** Hero background; without it the hero uses the swirl */
  hero?: string
  /** Shown in the hero in place of the title */
  logo?: string
  link?: { label: string; href: string }
  facts: { label: string; value: string }[]
  sections: Section[]
}

export const projects: Project[] = [
  {
    slug: 'arcana',
    title: 'Arcana',
    kind: 'Tool',
    year: 2026,
    status: 'In development',
    summary: 'A Magic: The Gathering collection app for tracking card prices, searching and opening packs.',
    intro:
      'A Magic: The Gathering collection app for desktop and phone. It tracks what your collection is worth, finds any printing and opens real booster packs.',
    tags: ['UI/UX', 'React Native', 'Mobile'],
    image: { label: 'Arcana home screen', src: arcanaHome, top: true },
    facts: [
      { label: 'My role', value: 'Design and development' },
      { label: 'Team', value: 'Solo' },
      { label: 'Built with', value: 'Penpot, Expo, React Native' },
      { label: 'Released', value: 'In development' },
    ],
    sections: [
      {
        type: 'text',
        title: 'Overview',
        paragraphs: [
          'Arcana is a collection manager for Magic: The Gathering players. It shows what your cards are worth, how their prices move, and gets new cards into your collection fast.',
          'Every screen is designed for desktop and phone, including loading, empty and offline states.',
          'The app runs on phones and in the browser. Prices come from Scryfall, from TCGplayer or Cardmarket in your currency, and refresh daily in the background with alerts for big moves. Your collection stays on your device, with CSV import, export and backups.',
        ],
      },
      {
        type: 'split',
        title: 'Home',
        paragraphs: [
          'The home screen leads with your collection’s value, split by collection, and how it changed today.',
          'Price movers show the biggest changes among your cards and your watchlist.',
        ],
        media: { label: 'Home screen', src: arcanaHome, top: true },
        mediaSide: 'right',
      },
      {
        type: 'split',
        title: 'Search',
        paragraphs: [
          'Results show as a grid or a list. Each card has quick actions to add it to a collection, watch its price or compare printings.',
        ],
        media: { label: 'Search results', src: arcanaSearch, top: true },
        mediaSide: 'left',
      },
      {
        type: 'split',
        title: 'Card details',
        paragraphs: [
          'A card page has its price history, every printing with regular and foil prices, rules text and format legality.',
        ],
        media: { label: 'Card page', src: arcanaCard, top: true },
        mediaSide: 'right',
      },
      {
        type: 'text',
        title: 'On your phone',
        paragraphs: [
          'The scanner is designed to add a card by pointing the camera at it, with a scanned list to fix quantities before adding them all at once. The camera preview and scanned list are built; card recognition is next.',
        ],
        rows: [
          {
            columns: 3,
            aspect: '390/844',
            items: [
              { label: 'Scanner', src: arcanaScan, caption: 'Scanner' },
              { label: 'Scanned list', src: arcanaScanned, caption: 'Scanned list' },
              { label: 'Pack reveal', src: arcanaPack, caption: 'Pack reveal' },
            ],
          },
        ],
      },
      {
        type: 'text',
        title: 'Collections',
        paragraphs: [
          'Cards sit in real and virtual collections, like a trade binder or a list of staples, each with its own value and daily change.',
        ],
        rows: [{ columns: 1, aspect: '1440/900', items: [{ label: 'Collection', src: arcanaCollection, caption: 'Collection' }] }],
      },
      {
        type: 'text',
        title: 'Opening packs',
        paragraphs: [
          'Pick any set and booster type and open a pack or a whole box. Contents follow each set’s real booster sheets from MTGJSON.',
          'Drag across the top to tear the pack, then swipe through the cards one at a time. The summary shows the pack’s value and best pull, and can add every card to a virtual collection.',
        ],
        rows: [
          {
            columns: 2,
            aspect: '1440/900',
            items: [
              { label: 'Tearing a pack', src: arcanaPackTear, caption: 'Tear to open' },
              { label: 'Card reveal', src: arcanaPackCard, caption: 'Reveal' },
            ],
          },
          { columns: 1, aspect: '1440/900', items: [{ label: 'Pack summary', src: arcanaPackSummary, caption: 'Pack summary' }] },
        ],
      },
      {
        type: 'list',
        title: 'My part',
        intro: 'I designed the app in Penpot and built it in Expo and React Native.',
        items: [
          { title: 'UI/UX design', text: 'Every screen for desktop and phone' },
          { title: 'Development', text: 'Search, collections, prices and pack opening' },
          { title: 'Design system', text: 'Colours, type and components' },
          { title: 'States', text: 'Loading, empty, offline and error screens' },
        ],
      },
    ],
  },
  {
    slug: 'pantry-raid',
    title: 'Pantry Raid',
    kind: 'Game',
    year: 2025,
    status: 'Shipped on Steam',
    summary: 'A food-themed roguelike with fast combat and runs that change every time. Our capstone project, shipped on Steam.',
    intro:
      'A food-themed roguelike where every run plays out differently. Our capstone project at Algonquin College, built by an 11-person team and released on Steam.',
    tags: ['Unity', 'C#', 'Team lead'],
    image: { label: 'The diner', src: prHero },
    hero: prHero,
    logo: prLogo,
    link: { label: 'View on Steam', href: 'https://store.steampowered.com/app/3582510/Pantry_Raid/' },
    facts: [
      { label: 'My role', value: 'Gameplay, UI/UX, project lead, release' },
      { label: 'Team', value: 'Caffiend · 11 people' },
      { label: 'Built with', value: 'Unity · C#' },
      { label: 'Released', value: 'April 2025 · Steam' },
    ],
    sections: [
      {
        type: 'text',
        title: 'Overview',
        paragraphs: [
          'You’re dropped into a kitchen gone wrong, fighting through waves of rogue food enemies across randomized runs that never play out the same way twice.',
          'The goal was simple: make something fun, polished and actually shippable. We got it on Steam.',
        ],
      },
      {
        type: 'split',
        title: 'Fast-paced action',
        paragraphs: [
          'Combat moves fast. Enemies push you to keep moving, and standing still is rarely an option.',
          'You feel the improvement run over run, and hitting a good rhythm is genuinely satisfying.',
        ],
        media: { label: 'Combat', src: prFast, badge: 'GIF' },
        mediaSide: 'right',
      },
      {
        type: 'split',
        title: 'Replayability',
        paragraphs: [
          'Level layouts shift, buff drops vary, and unlocking new recipes opens new build paths.',
          'You can play a dozen runs and still find new strategies.',
        ],
        media: { label: 'The kitchen', src: prKitchen },
        mediaSide: 'left',
      },
      {
        type: 'text',
        title: 'The buff system',
        paragraphs: [
          'Each buff ties to a flavour. Spicy pushes fire attacks, Salty tightens ice defences, and so on. The fun part is when two buffs stack in ways you didn’t see coming.',
        ],
        rows: [
          {
            columns: 3,
            items: [
              { label: 'Spicy concept', src: prSpicy, caption: 'Spicy concept' },
              { label: 'Sour concept', src: prSour, caption: 'Sour concept' },
              { label: 'Savory concept', src: prSavory, caption: 'Savory concept' },
            ],
          },
        ],
      },
      {
        type: 'text',
        title: 'Environments',
        paragraphs: [
          'The kitchen setting gave us room to play with lighting and atmosphere. From the greasy warmth of the diner to the cold snap of the ice maps, each place has its own feel, and that shaped how enemies behave in it.',
        ],
        rows: [
          { columns: 1, items: [{ label: 'The diner', src: prDiner, caption: 'The diner' }] },
          {
            columns: 2,
            items: [
              { label: 'Icy map', src: prIcy, caption: 'Icy map' },
              { label: 'Treasure map', src: prTreasure, caption: 'Treasure map' },
            ],
          },
        ],
      },
      {
        type: 'text',
        title: 'Characters & enemies',
        paragraphs: [
          'Every character stays true to the food theme: quirky, readable and distinct enough to spot a threat at a glance.',
        ],
        rows: [
          {
            columns: 3,
            framed: true,
            items: [
              { label: 'Bear chef', src: prBear, caption: 'Bear chef' },
              { label: 'Scarecrow', src: prScarecrow, caption: 'Scarecrow' },
              { label: 'Snail', src: prSnail, caption: 'Snail' },
            ],
          },
        ],
      },
      {
        type: 'split',
        title: 'From sketch to screen',
        paragraphs: [
          'We spent a lot of early production on concept art to pin down the visual language of the flavour system.',
          'Each damage type got its own colour palette and shape language before any modelling started, which saved a lot of back-and-forth later.',
        ],
        media: { label: 'First sketch', src: prSketch },
        mediaSide: 'left',
      },
      {
        type: 'team',
        title: 'The team',
        name: 'Caffiend',
        text: 'An 11-person team that came together at Algonquin College. Half caffeine, half fiend, which described the last few months of crunch pretty well.',
        logo: { label: 'Caffiend logo', src: prCaffiendLogo },
        logoBackground: '#F4EFE6',
      },
      {
        type: 'list',
        title: 'My part',
        intro: 'Coordinating 11 people from whiteboard pitch to a live store page taught me as much as the technical work.',
        items: [
          { title: 'Gameplay programming', text: 'Unity and C#' },
          { title: 'UI/UX', text: 'Implementation in Unity' },
          { title: 'Project management', text: 'An 11-person team, from pitch to release' },
          { title: 'Release', text: 'Build and Steam release pipeline' },
        ],
      },
    ],
  },
]

export const kindTone = (kind: Kind) => (kind === 'Game' ? 'bg-accent' : 'bg-accent-2')
