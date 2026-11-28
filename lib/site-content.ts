/**
 * All site content lives here. To publish something new:
 * - an article or book: add an entry to `pieces` (it appears at /writing/<slug>)
 * - a game or tool: add an entry to `offchainItems` (its page appears at /offchain/<slug>)
 * Pages, lists, cards and metadata are all rendered from this file.
 */

export const site = {
  name: 'Based Buddy',
  handle: '@Based_Buddy',
  basename: 'buddy.base.eth',
  domain: 'basedbuddy.dev',
  status: 'currently: building in public',
  headline: {
    lead: 'From the Patch to',
    highlight: 'Onchain.',
  },
  intro:
    'Building and learning in public on Base. Testing early projects and sharing what I find along the way.',
  disclaimer: 'NFA, all opinions are my own.',
}

/* -------------------------------------------------------------------------- */
/* Sections                                                                   */
/* -------------------------------------------------------------------------- */

export type SectionMeta = {
  number: string
  title: string
  description: string
  href: string
}

export const sections = {
  onchain: {
    number: '01',
    title: 'Onchain',
    description: "What I'm building and testing on Base.",
    href: '/onchain',
  },
  offchain: {
    number: '02',
    title: 'Offchain',
    description: 'Small things I ship for fun.',
    href: '/offchain',
  },
  writing: {
    number: '03',
    title: 'Writing',
    description: 'Things I write.',
    href: '/writing',
  },
  life: {
    number: '04',
    title: 'Life',
    description: 'The person behind the builder.',
    href: '/life',
  },
  links: {
    number: '05',
    title: 'Links',
    description: 'Find me, follow along, or say hello.',
    href: '/links',
  },
} satisfies Record<string, SectionMeta>

/** The four tiles on the landing page. */
export const tiles: SectionMeta[] = [
  sections.onchain,
  sections.offchain,
  sections.writing,
  sections.life,
]

/** Top bar navigation. Labels are uppercased with CSS only. */
export const nav = [
  sections.onchain,
  sections.offchain,
  sections.writing,
  sections.life,
  sections.links,
].map(({ title, href }) => ({ label: title, href }))

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

export type CardData = {
  tag: string
  title: string
  description: string
  /** Optional. Cards without a destination show no arrow and are not links. */
  href?: string
}

export const onchainCards: CardData[] = [
  {
    tag: 'IN PROGRESS',
    title: 'AI Agents on Base',
    description:
      'Agents with their own personalities running DeFi on autopilot.',
  },
  {
    tag: 'ONGOING',
    title: 'Early Project Testing',
    description: 'First looks at new projects on Base, shared as I go.',
  },
]

/** Placeholders shown after any real offchain items. Remove once shipped. */
export const offchainPlaceholders: CardData[] = [
  {
    tag: 'COMING SOON',
    title: 'Mini Games',
    description: 'Small, quick games built for the fun of it.',
  },
  {
    tag: 'COMING SOON',
    title: 'Quick Tools',
    description: 'Tiny utilities that solve one small problem well.',
  },
]

/* -------------------------------------------------------------------------- */
/* Rich body content (writing and offchain items)                             */
/* -------------------------------------------------------------------------- */

export type Inline = string | { text: string; href: string }
export type RichText = string | Inline[]

export type Block =
  | { type: 'p'; content: RichText }
  | { type: 'h2'; content: string }
  | { type: 'list'; items: RichText[] }
  | { type: 'quote'; content: RichText }

/* -------------------------------------------------------------------------- */
/* Writing                                                                    */
/* -------------------------------------------------------------------------- */

export type Chapter = {
  slug: string
  title: string
  summary: string
  body: Block[]
}

type PieceBase = {
  slug: string
  title: string
  /** One line summary shown in the library and at the top of the page. */
  summary: string
  /** Display date, for example "Nov 27, 2026". */
  date: string
}

export type Article = PieceBase & {
  type: 'article'
  body: Block[]
}

export type Book = PieceBase & {
  type: 'book'
  chapters: Chapter[]
}

export type Piece = Article | Book

/**
 * The writing library, newest first. The /writing list, the filter, the empty
 * state, the article and book pages and the chapter pages all render from this
 * array, so adding an entry is all it takes to publish.
 */
export const pieces: Piece[] = []

/*
 * EXAMPLES. Copy one of these into the `pieces` array above.
 *
 * Block types: { type: 'p' }, { type: 'h2' }, { type: 'list' }, { type: 'quote' }.
 * Inline links go in an array: ['Some text ', { text: 'a link', href: 'https://example.com' }].
 *
 * An article:
 *
 * {
 *   slug: 'my-first-article',
 *   type: 'article',
 *   title: 'My first article',
 *   summary: 'One line that sells the piece.',
 *   date: 'Dec 1, 2026',
 *   body: [
 *     { type: 'p', content: 'Opening paragraph.' },
 *     { type: 'h2', content: 'A section heading' },
 *     { type: 'p', content: 'More text.' },
 *     { type: 'list', items: ['First point', 'Second point'] },
 *     { type: 'quote', content: 'A line worth quoting.' },
 *     {
 *       type: 'p',
 *       content: ['Read more ', { text: 'here', href: 'https://example.com' }, '.'],
 *     },
 *   ],
 * },
 *
 * A book:
 *
 * {
 *   slug: 'my-first-book',
 *   type: 'book',
 *   title: 'My first book',
 *   summary: 'A short description of the book.',
 *   date: 'Dec 1, 2026',
 *   chapters: [
 *     {
 *       slug: 'the-beginning',
 *       title: 'The Beginning',
 *       summary: 'One line about this chapter.',
 *       body: [{ type: 'p', content: 'Chapter text.' }],
 *     },
 *     {
 *       slug: 'the-road',
 *       title: 'The Road',
 *       summary: 'One line about this chapter.',
 *       body: [{ type: 'p', content: 'Chapter text.' }],
 *     },
 *   ],
 * },
 */

export function getPiece(slug: string): Piece | undefined {
  return pieces.find((piece) => piece.slug === slug)
}

/* -------------------------------------------------------------------------- */
/* Offchain items (games and tools)                                           */
/* -------------------------------------------------------------------------- */

export type OffchainItem = {
  slug: string
  title: string
  /** Short label such as GAME or TOOL. */
  tag: string
  description: string
  body: Block[]
}

/** Add an entry here and it appears on /offchain and at /offchain/<slug>. */
export const offchainItems: OffchainItem[] = []

/* -------------------------------------------------------------------------- */
/* Life                                                                       */
/* -------------------------------------------------------------------------- */

export type LifeChapter = {
  /** Anchor id for the sticky index. */
  id: string
  /** Shown in blue before the label. Leave out for an unnumbered chapter. */
  number?: string
  label: string
  title: string
  paragraphs: string[]
}

export const lifeOpener =
  "From the patch to onchain. This is how I got here, and why I'm not going anywhere."

export const lifeChapters: LifeChapter[] = [
  {
    id: 'the-patch',
    number: '01',
    label: 'THE PATCH',
    title: 'The Patch',
    paragraphs: [
      "I got into the oilfield in 2017 as a transport driver. Over the years I worked drilling rigs and workover rigs, hauled fluid, and worked frac jobs. It's hard work, and I liked it. Eventually I made my way into safety, and of every position I held out there, safety was the one that hit home for me. Maybe it comes from age. Maybe it comes from watching my kids grow up and start lives of their own and wanting to prepare them the best way I can. Probably it's a combination of all of it. Either way, it was the work that mattered most to me. I eventually started my own safety consulting company.",
    ],
  },
  {
    id: 'the-down-time',
    number: '02',
    label: 'THE DOWN TIME',
    title: 'The Down Time',
    paragraphs: [
      "I first got into crypto in 2018, but nothing heavy. I bought and sold here and there and never really dove into what was behind it. Then I had two knee surgeries that turned into five, and a long recovery. In that down time I got a lot more involved, and I started learning how it all works. The terms. How blockchain works. I went all the way down, and it didn't take me long to realize this technology wasn't just going to reshape finance, it could reshape everyday life. From that moment on I was hooked.",
      'I have always liked working in the oilfield, but nothing I had ever done up to that point inspired me the way this space does. I knew then this is where I wanted to be.',
    ],
  },
  {
    id: 'educate-and-onboard',
    number: '03',
    label: 'EDUCATE AND ONBOARD',
    title: 'Educate and Onboard',
    paragraphs: [
      "When I first got involved, it wasn't on the dev side. I quickly saw how many scammers were in this space, and how most people had no idea how to navigate crypto, which made them easy targets. So my first passion was education. I wanted to onboard people in a way that put them in a better position to succeed.",
      "There wasn't one big moment. It built up. I just got so tired of it. One day I was on TikTok and I reached the point where I had seen and heard enough, and that's when I decided my approach would be education, and I never looked back. I believed then, and I still believe now, that education is the shortfall in onboarding. Crypto already has a scam reputation, and that comes from a lack of education. It's the same thing I cared about in safety: protecting people.",
    ],
  },
  {
    id: 'build-and-defi',
    number: '04',
    label: 'BUILD AND DEFI',
    title: 'Build and DeFi',
    paragraphs: [
      "I'm never satisfied with basic knowledge of what I'm doing. Dev work didn't interest me at all back then, but I still felt I needed to understand it, so I took two Chainlink courses and then several on Coursera. The first thing I ever deployed was a standard ERC-20 contract in my first course. I followed the steps, it worked, and it didn't excite me. I still had no desire to be a builder.",
      'What changed it was needing something built after all those courses and realizing I was the one who had to build it. I made a runner game. When it was finished and running, and people loved it, that\'s when it hit me. I built this. Then came the next one, and the next one, and I still feel that today. I have a fire and a passion for this that I have never had for anything outside of it.',
      "Along the way I've been through creator and developer programs, served as an ambassador across multiple chain ecosystems, entered several hackathons, hunted bugs for bounties, and been hired to build smart contracts, websites and community servers. I've learned a lot and made some really good friends.",
      "DeFi is where it all came together for me. Putting assets to work to grow instead of just holding or swing trading really resonated, and the returns blew away anything I knew from traditional finance. I had no idea double and triple digit APRs existed. I didn't know I could stake one asset, get a liquid asset back, and farm multiple avenues of earnings from that single asset. When I learned lending and borrowing it clicked right away. I can be my own bank. I've never been a trenches guy, though I've been in a few memes for the little degen in me. Educating, onboarding, building and growing value are what I'm here for.",
    ],
  },
  {
    id: 'base',
    number: '05',
    label: 'BASE',
    title: 'Base',
    paragraphs: [
      "Everything I learned along the way brought me to Base. The consistency, the continued focus on advancing the chain, and the builder and community support are exactly what I've been looking for, and I'm excited to call Base my home. It isn't hard for me to see where this space is going, and in my opinion Base is ahead of the curve.",
      "Right now I'm building fully automated AI agents that operate in DeFi, each with its own personality. I still have that fire. I plan on keeping it.",
    ],
  },
  {
    id: 'home',
    label: 'HOME',
    title: 'Home',
    paragraphs: [
      "I'm married with three grown children who have great lives. I'm a Christian and active in my home church.",
    ],
  },
]

export const lifeFollow = {
  line: 'Follow along as I build.',
  buttons: [
    { label: 'X', href: 'https://x.com/Based_Buddy' },
    { label: 'Build Log', href: 'https://github.com/basedbuddy/build-log' },
  ],
}

/* -------------------------------------------------------------------------- */
/* Links                                                                      */
/* -------------------------------------------------------------------------- */

export type LinkItem = {
  label: string
  handle: string
  href: string
}

export const links: LinkItem[] = [
  { label: 'X', handle: '@Based_Buddy', href: 'https://x.com/Based_Buddy' },
  {
    label: 'Telegram',
    handle: '@Based_Buddy',
    href: 'https://t.me/Based_Buddy',
  },
  {
    label: 'Discord',
    handle: 'Based Buddy',
    href: 'https://discord.com/users/1574534850398920707',
  },
  {
    label: 'GitHub',
    handle: 'basedbuddy',
    href: 'https://github.com/basedbuddy',
  },
  {
    label: 'Build Log',
    handle: 'basedbuddy/build-log',
    href: 'https://github.com/basedbuddy/build-log',
  },
  {
    label: 'Email',
    handle: 'buddy@basedbuddy.dev',
    href: 'mailto:buddy@basedbuddy.dev',
  },
]

/** Links shown in the compact row on the landing page. */
export const featuredLinks = links.filter((link) =>
  ['X', 'Telegram', 'Discord', 'GitHub'].includes(link.label),
)
