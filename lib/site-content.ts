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
  basedLinks: {
    number: '06',
    title: 'Based Links',
    description: 'The tools I would point a friend to on Base.',
    href: '/based-links',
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
  sections.basedLinks,
].map(({ title, href }) => ({ label: title, href }))

/* -------------------------------------------------------------------------- */
/* Cards                                                                      */
/* -------------------------------------------------------------------------- */

export type CardData = {
  /** Optional. Cards without a tag show no badge. */
  tag?: string
  title: string
  description: string
  /** Optional. Cards without a destination show no arrow and are not links. */
  href?: string
  /** Optional items listed inside a card without its own href, such as games. */
  entries?: { title: string; description?: string; href: string }[]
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
    title: 'Mini Games',
    description: 'Small, quick games built for the fun of it.',
    entries: [
      {
        title: 'Base IQ',
        description: 'How well do you really know Base? 🟦',
        href: '/offchain/base-iq',
      },
    ],
  },
  {
    title: 'Quick Tools',
    description: 'Tiny utilities that solve one small problem well.',
    entries: [
      {
        title: 'Base Wrapped',
        description: "See your wallet's year on Base.",
        href: '/offchain/base-wrapped',
      },
    ],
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
  /** Listed on the book page but not readable yet. Leave body empty. */
  comingSoon?: boolean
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
export const pieces: Piece[] = [
  {
    slug: 'it-started-with-bitcoin',
    type: 'book',
    title: 'It Started with Bitcoin...',
    summary:
      'From the origins of crypto to where this space is going, and everything in between.',
    date: 'Dec 2, 2026',
    chapters: [
      // Part 1, The problem
      {
        slug: 'money-before-money',
        title: 'Money before money',
        summary: 'Barter, gold, and how we got to paper.',
        body: [
          {
            type: 'p',
            content: `Before we talk about Bitcoin, we have to talk about money, because Bitcoin only makes sense once you understand the problem it was built to solve. And that problem is much older than computers.`,
          },
          {
            type: 'p',
            content: `Let's start at the very beginning. Before there was money, there was trade. You had something I wanted, I had something you wanted, and we swapped. That's barter, and it works fine in a small village where everyone knows everyone.`,
          },
          {
            type: 'p',
            content: `The trouble shows up fast. Say I have a goat and I need a pair of sandals. The sandal maker doesn't want a goat. He wants bread. So now I have to find a baker who wants a goat, trade for bread, then go back to the sandal maker. Economists call this the double coincidence of wants. In plain English, it means both sides have to want exactly what the other has, at exactly the same time. That almost never happens, and every missed trade is lost time and lost value.`,
          },
          {
            type: 'p',
            content: `So people did something smart. They picked one thing that everybody agreed was worth having, and they traded in that instead. Shells, salt, cattle, beads, all of them have been used as money somewhere in history. Whatever the item was, it had to do three jobs. It had to work as a way to pay for things, a way to measure what things are worth, and a way to save value for later. Money has always been those three jobs, and every form of money since has been judged on how well it does them.`,
          },
          {
            type: 'p',
            content: `Not every item did them well. Cattle are valuable, but you can't split a cow to buy a loaf of bread, and the cow can die. Salt is useful, but it dissolves. Shells are easy to carry, but anyone who finds a beach full of them gets rich overnight. A good money has to be easy to carry, easy to divide, hard to fake, and hard to make more of.`,
          },
          {
            type: 'p',
            content: `That last part matters more than anything else in this book, so hold onto it. Money works when it is scarce. If anyone can make more of it whenever they like, it stops being worth anything.`,
          },
          {
            type: 'p',
            content: `This is why metals won. Gold and silver don't rust, they split into small pieces and melt back together, they're easy to recognize, and you can't just dig up more whenever you feel like it. Around 600 BCE, the kingdom of Lydia, in what is now Turkey, started stamping metal into standard coins. A stamp from the ruler said the weight and purity were real. That was a big step. You no longer had to weigh and test the metal at every trade. You trusted the stamp.`,
          },
          {
            type: 'p',
            content: `And that is the moment I want you to notice. The coin was only as good as whoever stamped it. Trust had quietly moved from the metal itself to the person standing behind it.`,
          },
          {
            type: 'p',
            content: `Carrying heavy coins gets old, though, especially at large amounts. So people found a better way. In China, merchants started leaving their coins with trusted dealers and carrying paper receipts instead. By the early 11th century, during the Song dynasty, the government itself was issuing paper money. Centuries later, European goldsmiths did something similar. People stored their gold with them for safekeeping, and the goldsmith handed back a paper note that could be traded in place of the gold.`,
          },
          {
            type: 'p',
            content: `Here's where it gets interesting. The goldsmiths noticed that almost nobody came to collect their gold all at once. So they started lending out more notes than they had gold in the vault. That's the seed of modern banking, and it's also the seed of every banking crisis since. A note that promises gold is only as good as the vault behind it, and the vault was never as full as people thought.`,
          },
          {
            type: 'p',
            content: `Look at where we are. We started with a shell or a piece of metal that had value in itself. We ended up with paper that is only a promise. Each step made money easier to use, and each step also moved the trust further away from you and closer to someone else.`,
          },
          {
            type: 'p',
            content: `For a long time, governments kept that promise attached to gold. Then, in the twentieth century, they cut the string. How that happened, and what it did to the dollar in your wallet, is the next chapter.`,
          },
        ],
      },
      {
        slug: 'fiat-and-why-it-fails',
        title: 'Fiat and why it fails',
        summary: 'Printing, inflation, and what a dollar buys over time.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'the-broken-financial-system',
        title: 'The broken financial system',
        summary: 'Banks, middlemen, fees, delays, and who gets left out.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'centralized-vs-decentralized',
        title: 'Centralized vs decentralized',
        summary: 'Who holds the power, and what happens when they fail.',
        body: [],
        comingSoon: true,
      },
      // Part 2, The origins
      {
        slug: 'before-bitcoin',
        title: 'Before Bitcoin',
        summary: 'The cypherpunks and the failed attempts at digital money.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'the-whitepaper-and-the-genesis-block',
        title: 'The whitepaper and the genesis block',
        summary: 'Satoshi, 2008 and 2009.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'early-days',
        title: 'Early days',
        summary: 'Pizza day, Mt. Gox, Silk Road, and the first hard lessons.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'how-blockchain-actually-works',
        title: 'How blockchain actually works',
        summary: "Blocks, consensus, and why you can't fake it.",
        body: [],
        comingSoon: true,
      },
      // Part 3, The build out
      {
        slug: 'ethereum-and-smart-contracts',
        title: 'Ethereum and smart contracts',
        summary: 'Money becomes programmable.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'ico-fever',
        title: 'ICO fever',
        summary: '2017, the first big wave.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'defi-summer',
        title: 'DeFi summer',
        summary: 'Lending, swaps, and yield for anyone.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'stablecoins',
        title: 'Stablecoins',
        summary: 'Digital dollars that move anywhere.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'nfts-and-culture',
        title: 'NFTs and culture',
        summary: 'Ownership goes mainstream.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'daos-and-community',
        title: 'DAOs and community',
        summary: 'Organizing without a boss.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'scaling-up',
        title: 'Scaling up',
        summary: 'Why blockchains got congested and how L2s fixed it.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'the-long-winter',
        title: 'The long winter',
        summary: 'What survived the crashes and why builders stayed.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'self-custody',
        title: 'Self custody',
        summary: 'Your keys, your coins.',
        body: [],
        comingSoon: true,
      },
      // Part 4, Where it's going
      {
        slug: 'tradfi-comes-onchain',
        title: 'TradFi comes onchain',
        summary: 'Banks and asset managers move in.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'real-world-assets-and-tokenization',
        title: 'Real world assets and tokenization',
        summary: 'Stocks, bonds, real estate and funds as tokens.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'stablecoins-take-over-payment-rails',
        title: 'Stablecoins take over payment rails',
        summary: 'Cross border payments, payroll, and merchants.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'ai-agents-and-the-machine-economy',
        title: 'AI agents and the machine economy',
        summary: 'Software with its own wallet.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'onchain-identity-and-reputation',
        title: 'Onchain identity and reputation',
        summary: 'Proving who you are without handing over everything.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'privacy-and-zero-knowledge',
        title: 'Privacy and zero knowledge',
        summary: 'Proving things without revealing them.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'depin',
        title: 'DePIN',
        summary:
          'Networks for storage, wireless and compute owned by the people running them.',
        body: [],
        comingSoon: true,
      },
      {
        slug: 'what-comes-next',
        title: 'What comes next',
        summary: 'The ideas still being talked about and not yet built.',
        body: [],
        comingSoon: true,
      },
    ],
  },
]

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

/* -------------------------------------------------------------------------- */
/* Based Links                                                                */
/* -------------------------------------------------------------------------- */

/**
 * To add a tool to /based-links, add one entry to the right category below.
 * `logo` is a path under /public. Leave it out to show a letter badge instead.
 */
export type BasedLink = {
  name: string
  logo?: string
  description: string
  website: string
  /** Defaults to "Website". */
  websiteLabel?: string
  /** X profile. Cards without one only show the first button. */
  x?: string
}

export type BasedSocialIcon = 'x' | 'discord' | 'github' | 'reddit' | 'linkedin'

export type BasedSocial = {
  label: string
  href: string
  icon: BasedSocialIcon
}

type BasedLinkCategoryBase = {
  /** Anchor id used by the jump links. */
  id: string
  /** Small mono label shown above the heading. */
  label: string
  title: string
  intro?: string
}

export type BasedLinkCategory =
  | (BasedLinkCategoryBase & { layout: 'cards'; links: BasedLink[] })
  | (BasedLinkCategoryBase & { layout: 'pills'; links: BasedSocial[] })

export const basedLinks: BasedLinkCategory[] = [
  {
    id: 'wallets',
    label: 'Hold',
    title: 'Wallets',
    intro:
      'There are other compatible wallets out there, but from experience these are the ones I would suggest.',
    layout: 'cards',
    links: [
      {
        name: 'Coinbase Wallet',
        logo: '/logos/coinbase-wallet-logo.jpg',
        description:
          'The native wallet for Base and the easiest place to start. It is built by the team behind Base, and you can connect it to your Coinbase account.',
        website: 'https://www.coinbase.com/wallet',
        x: 'https://x.com/coinbasewallet',
      },
      {
        name: 'Rabby',
        logo: '/logos/rabby-logo.jpg',
        description:
          'The best EVM wallet if you are into DeFi. You can see and manage your positions right from the wallet, so claiming, harvesting, unstaking and pulling LP are all a few clicks away. It also previews what a transaction will do before you sign it.',
        website: 'https://rabby.io',
        x: 'https://x.com/Rabby_io',
      },
      {
        name: 'Ledger',
        logo: '/logos/ledger-logo.png',
        description:
          'A hardware wallet that keeps your keys offline, so nothing moves without you confirming on the device. It is the one I would use for anything you cannot afford to lose, and it pairs with wallets like Rabby.',
        website: 'https://www.ledger.com',
        x: 'https://x.com/Ledger',
      },
    ],
  },
  {
    id: 'get-onto-base',
    label: 'Onramp',
    title: 'Get onto Base',
    layout: 'cards',
    links: [
      {
        name: 'Coinbase',
        logo: '/logos/coinbase-logo.png',
        description:
          'The easiest way to get onto Base if you are new. Buy crypto, then withdraw to your wallet and select the Base network. Always double check the network before you hit send.',
        website: 'https://www.coinbase.com',
        x: 'https://x.com/Coinbase',
      },
      {
        name: 'Relay',
        logo: '/logos/relay-logo.jpg',
        description:
          'The bridge I always use to get onto Base. Low fees, and it is fast, usually done in seconds instead of minutes. It also handles Solana to Base.',
        website: 'https://relay.link',
        x: 'https://x.com/RelayProtocol',
      },
      {
        name: 'deBridge',
        logo: '/logos/debridge-logo.png',
        description:
          'A solid second option that moves assets between Base, Solana and other major chains. This is the one to reach for when you are coming over from Solana.',
        website: 'https://debridge.com',
        x: 'https://x.com/debridge',
      },
    ],
  },
  {
    id: 'swap-and-trade',
    label: 'Trade',
    title: 'Swap and trade',
    layout: 'cards',
    links: [
      {
        name: 'Aero',
        logo: '/logos/aero-logo.png',
        description:
          'The go-to DEX on Base, formerly Aerodrome. Swap, provide liquidity and earn, all in one place.',
        website: 'https://app.aero.xyz/swap',
        websiteLabel: 'Open app',
        x: 'https://x.com/aeroxyz',
      },
      {
        name: 'Uniswap',
        logo: '/logos/uniswap-logo.jpg',
        description:
          'The most recognized DEX in crypto and a safe, familiar place to swap on Base.',
        website: 'https://app.uniswap.org',
        websiteLabel: 'Open app',
        x: 'https://x.com/Uniswap',
      },
      {
        name: 'SushiSwap',
        logo: '/logos/sushiswap-logo.jpg',
        description:
          'A long running multichain DEX with Base support and cross-chain swaps.',
        website: 'https://www.sushi.com',
        x: 'https://x.com/SushiSwap',
      },
    ],
  },
  {
    id: 'explorers-and-analytics',
    label: 'Inspect',
    title: 'Explorers and analytics',
    layout: 'cards',
    links: [
      {
        name: 'Basescan',
        logo: '/logos/basescan-logo.png',
        description:
          'The Base explorer from the Etherscan team. If you have ever used Etherscan, you already know how to use it.',
        website: 'https://basescan.org',
      },
      {
        name: 'Blockscout',
        logo: '/logos/blockscout-logo.jpg',
        description:
          'An open source explorer for Base. A solid second option for looking up transactions, wallets and contracts.',
        website: 'https://base.blockscout.com',
        x: 'https://x.com/blockscout',
      },
      {
        name: 'DefiLlama',
        logo: '/logos/defillama-logo.jpg',
        description:
          'The easiest way to see what is happening in DeFi. TVL, volume, fees and yields in one clean place.',
        website: 'https://defillama.com',
        x: 'https://x.com/DefiLlama',
      },
      {
        name: 'Dune',
        logo: '/logos/dune-logo.png',
        description:
          'Custom dashboards built on onchain data. It is more technical than DefiLlama, but it is powerful once you learn it.',
        website: 'https://dune.com',
        x: 'https://x.com/Dune',
      },
    ],
  },
  {
    id: 'safety',
    label: 'Protect',
    title: 'Safety',
    layout: 'cards',
    links: [
      {
        name: 'Revoke.cash',
        logo: '/logos/revokecash-logo.png',
        description:
          'The tool I would use to see what your wallet has already approved and cancel anything you do not recognize. Most drains start with an approval nobody remembers giving, so run it regularly.',
        website: 'https://revoke.cash',
        x: 'https://x.com/RevokeCash',
      },
      {
        name: 'GoPlus',
        logo: '/logos/goplus-logo.png',
        description:
          'Check a token before you buy it. It scans for common red flags so you are not finding out after the fact.',
        website: 'https://gopluslabs.io',
        x: 'https://x.com/GoplusSecurity',
      },
    ],
  },
  {
    id: 'learn-and-build',
    label: 'Learn',
    title: 'Learn and build',
    layout: 'cards',
    links: [
      {
        name: 'Base',
        logo: '/logos/base-logo.png',
        description:
          'The home of Base. Browse projects built on the network, find builder resources, and see the Base Ecosystem Fund.',
        website: 'https://www.base.org',
        x: 'https://x.com/base',
      },
      {
        name: 'Base Docs',
        logo: '/logos/base-logo.png',
        description:
          'The official docs for building on Base. If you want to learn how it works or build your own app, start here.',
        website: 'https://docs.base.org',
        x: 'https://x.com/base',
      },
    ],
  },
  {
    id: 'nft-marketplaces',
    label: 'Collect',
    title: 'NFT marketplaces',
    layout: 'cards',
    links: [
      {
        name: 'OpenSea',
        logo: '/logos/opensea-logo.png',
        description:
          'The NFT marketplace I use for Base. Buy, sell and browse Base NFTs in one place.',
        website: 'https://opensea.io',
        x: 'https://x.com/opensea',
      },
      {
        name: 'Rarible',
        logo: '/logos/rarible-logo.jpg',
        description:
          'Another place to trade and discover NFTs on Base, with creator tools if you want to launch your own.',
        website: 'https://rarible.com',
        x: 'https://x.com/rarible',
      },
    ],
  },
  {
    id: 'basenames',
    label: 'Identity',
    title: 'Basenames',
    layout: 'cards',
    links: [
      {
        name: 'Basenames',
        logo: '/logos/base-logo.png',
        description:
          'Your name on Base. Register a human-readable name like buddy.base.eth for your wallet, so people can send to a name instead of a long address. It is onchain and built on the same tech as ENS.',
        website: 'https://www.base.org/names',
        websiteLabel: 'Get a name',
        x: 'https://x.com/base',
      },
    ],
  },
  {
    id: 'socials',
    label: 'Social',
    title: 'Socials',
    layout: 'cards',
    links: [
      {
        name: 'Farcaster',
        logo: '/logos/farcaster-logo.png',
        description:
          'A decentralized social network where you own your account and identity. It is where a lot of Base builders hang out and share what they are working on.',
        website: 'https://farcaster.xyz',
        x: 'https://x.com/farcaster_xyz',
      },
    ],
  },
  {
    id: 'base-tokens',
    label: 'Track',
    title: 'Base tokens',
    layout: 'cards',
    links: [
      {
        name: 'DexScreener',
        logo: '/logos/dexscreener-logo.jpg',
        description:
          'Live charts, volume and liquidity for tokens on Base. I check it before I touch anything new, since it shows what is actually trading.',
        website: 'https://dexscreener.com/base',
        websiteLabel: 'Open Base page',
        x: 'https://x.com/dexscreener',
      },
    ],
  },
  {
    id: 'base-socials',
    label: 'Follow',
    title: 'Base socials',
    layout: 'pills',
    links: [
      { label: 'X', href: 'https://x.com/base', icon: 'x' },
      { label: 'Build on Base', href: 'https://x.com/buildonbase', icon: 'x' },
      { label: 'Baseposting', href: 'https://x.com/baseposting', icon: 'x' },
      {
        label: 'Discord',
        href: 'https://discord.gg/buildonbase',
        icon: 'discord',
      },
      { label: 'GitHub', href: 'https://github.com/base-org', icon: 'github' },
      { label: 'Reddit', href: 'https://reddit.com/r/base', icon: 'reddit' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/company/buildonbase',
        icon: 'linkedin',
      },
    ],
  },
  {
    id: 'builder',
    label: 'Build',
    title: 'Builder',
    layout: 'cards',
    links: [
      {
        name: 'Builder Grant Program',
        logo: '/logos/base-logo.png',
        description:
          'Building on Base? Apply for a grant of up to $5,000 plus support from the Base team.',
        website: 'https://forms.gle/urqjBJYJjR6Vqqre6',
        websiteLabel: 'Apply',
      },
      {
        name: 'Base Ecosystem Fund',
        logo: '/logos/base-logo.png',
        description:
          'Pre-seed and seed funding from Base and Coinbase Ventures for teams building onchain businesses.',
        website: 'https://www.base.org/ecosystem-fund',
        websiteLabel: 'Learn more',
      },
      {
        name: 'Base Batches',
        logo: '/logos/base-logo.png',
        description:
          'A virtual accelerator for early-stage teams, ending in a demo day in front of investors.',
        website: 'https://www.base.org/batches',
        websiteLabel: 'Learn more',
      },
      {
        name: 'Builder Quests',
        logo: '/logos/base-logo.png',
        description:
          'Themed build challenges with rewards. Follow @buildonbase to see the next one.',
        website: 'https://x.com/buildonbase',
        websiteLabel: 'Follow',
      },
      {
        name: 'Builder Codes',
        logo: '/logos/base-logo.png',
        description:
          "Tag your app's transactions so Base can see the activity you are driving. It is the first step toward grants.",
        website: 'https://docs.base.org/specifications/builder-codes/overview',
        websiteLabel: 'Learn more',
      },
    ],
  },
]
