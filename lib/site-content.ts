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
        body: [
          {
            type: 'p',
            content: `At the end of the last chapter, we were at the point where money had become a promise. A note in your pocket said you could trade it for gold. For a long time, that promise held, because the government had to keep real gold in a vault to back it up.`,
          },
          {
            type: 'p',
            content: `Let's talk about what happened when that promise went away.`,
          },
          {
            type: 'p',
            content: `After World War II, forty-four countries met in Bretton Woods, New Hampshire, and agreed on a system built around the dollar. The dollar was fixed to gold at $35 an ounce, and other currencies were fixed to the dollar. That meant the whole world's money was tied to gold through one currency, and the United States had to keep enough gold behind its dollars to honor that.`,
          },
          {
            type: 'p',
            content: `It didn't last. The country was spending heavily, including on a war overseas, and other nations started asking for gold in exchange for the dollars they held. On August 15, 1971, President Nixon announced a new economic policy that marked the beginning of the end for Bretton Woods. The most important piece was that the government would no longer cash in foreign held dollars for gold. The string was cut.`,
          },
          {
            type: 'p',
            content: `From that day on, the dollar became what we now call fiat money. The word comes from Latin and means "let it be done." A fiat currency has value for one reason only. The government says it does, and enough people go along with it. There's no gold behind it, no vault, no limit except the one the people running the system choose for themselves.`,
          },
          {
            type: 'p',
            content: `Think about what that means. Remember the lesson from Chapter 1? Money works because it's scarce. Fiat money has no built in scarcity. Someone decides how much gets made, and that someone also has to pay bills.`,
          },
          {
            type: 'p',
            content: `I want to be fair here. Governments and central banks have reasons for the system. Being able to expand the money supply lets them respond to a crisis fast, and most of them aim for a small, steady amount of inflation on purpose. Supporters say that flexibility is a feature. That's the case for fiat, and it's worth knowing.`,
          },
          {
            type: 'p',
            content: `But look at what a small, steady amount of inflation does over decades. Something that cost $1 in 1971 costs about $8.25 today. Put another way, a dollar today buys only about 12 percent of what it could buy back then, which means the dollar has lost roughly 88 percent of its value. Nobody voted for that. It happened slowly, a few percent a year, which is exactly why most people never notice it as a single event.`,
          },
          {
            type: 'p',
            content: `That's the quiet problem. Inflation works like a tax you never see on a bill. If you save money, it shrinks. If you hold cash, it shrinks. The people who benefit are the ones who get new money first, and the people who suffer are the ones who get it last, usually the ones living on a paycheck or a savings account. Economists have a name for this, the Cantillon effect, after an eighteenth century thinker who noticed that newly created money doesn't spread evenly. It lands somewhere first and pushes prices up as it moves outward.`,
          },
          {
            type: 'p',
            content: `Then there's the loud version of the problem, which is hyperinflation. When a government decides printing is easier than any other way to pay its debts, things can spiral. Germany in the early 1920s is the classic case. The new government owed massive reparations, and it chose to print more money to pay them. The more it printed, the less each mark was worth, so it printed even more. At its peak in October 1923, inflation hit about 29,500 percent in a single month, and prices were doubling roughly every 3.7 days. Workers were paid twice a day and ran to the stores to spend it before it lost value. Savings built over a lifetime were wiped out almost overnight.`,
          },
          {
            type: 'p',
            content: `Germany isn't alone. History has plenty of paper currencies that ended this way, in different places and different centuries. The details change, but the pattern doesn't. When one group controls the money supply and has a reason to expand it, the temptation is always there.`,
          },
          {
            type: 'p',
            content: `So why does fiat fail? It doesn't always collapse in a dramatic way. Most of the time it just leaks. But the design depends on trust in the people who run it, and every part of the system, the printing, the interest rates, the rules, is decided by a small group of people you can't remove and can't audit in real time.`,
          },
          {
            type: 'p',
            content: `That's the idea I want you to take into the next chapter. Fiat doesn't fail because the people running it are evil. It fails because it asks everyone to trust a system where the rules can change without their say. And that trust doesn't only run through the printing press. It runs through banks, payment companies and middlemen, and that's what's next.`,
          },
        ],
      },
      {
        slug: 'the-broken-financial-system',
        title: 'The broken financial system',
        summary: 'Banks, middlemen, fees, delays, and who gets left out.',
        body: [
          {
            type: 'p',
            content: `In the last chapter, we looked at the money itself. Now let's look at the system that moves it around, because that's where most people actually feel the problem.`,
          },
          {
            type: 'p',
            content: `Think about what happens when you send money to someone. It feels simple. You tap a button, and it's gone. But behind that button is a chain of banks, processors and networks, and every link in the chain wants a cut, a delay, or both.`,
          },
          {
            type: 'p',
            content: `Start with the cost. The World Bank tracks what it costs to send money across borders, and globally, the average is about 6.4 percent of the amount sent. Picture a man named Luis who works construction in Texas and sends $200 home to his mother every other Friday. At that average rate, roughly $13 disappears each time, skimmed off a little at a time by the companies in the middle. Over a year of paychecks, that adds up to real money from a family that needs every dollar. The G20 has set a goal of getting the average down to 3 percent by 2030. After years of effort, it's still more than double that.`,
          },
          {
            type: 'p',
            content: `Then there's the speed. Money moves at the speed of the slowest bank in the chain. According to the Financial Stability Board's latest report, just 59.8 percent of retail cross border payments reached the recipient within a day, and that figure had gone backwards since 2023. In a world where I can send a video to the other side of the planet in a second, my money still needs business days.`,
          },
          {
            type: 'p',
            content: `And then there's the part that costs people the most, which is who gets left out entirely. The World Bank's latest Global Findex data says about 1.3 billion adults still don't have a bank account. The reasons they gave most often were lack of money, distance to the nearest financial institution, and not having the right documents. A system that requires you to already have money, live near a branch and carry the right paperwork is a system that works best for people who need it least.`,
          },
          {
            type: 'p',
            content: `Now let's talk about the part that isn't about fees or speed. It's about trust.`,
          },
          {
            type: 'p',
            content: `Remember the goldsmiths from Chapter 1, who lent out more notes than they had gold? Modern banks work on the same principle, just at a much bigger scale. When you deposit money, the bank doesn't keep it in a drawer with your name on it. It lends most of it out and keeps a fraction on hand, betting that everyone won't ask for their money at the same time.`,
          },
          {
            type: 'p',
            content: `Most days, that bet pays off. Then one day it doesn't. In March 2023, Silicon Valley Bank collapsed. Depositors tried to pull as much as $42 billion out of the bank in a single day. The previous largest bank run in modern US history, at Washington Mutual in 2008, totaled $16.7 billion over ten days. And of the deposits SVB held, an estimated 86.4 percent were uninsured. The money people believed was sitting safely in an account turned out to be a promise, and the promise ran out of time.`,
          },
          {
            type: 'p',
            content: `In 2008, it was worse, and the response made the problem even clearer. When the biggest banks got into trouble, the public stepped in to rescue them. The people who took the risks kept the upside when things went well, and the public covered the downside when they didn't. That's what happens when a few large institutions sit at the center of everything. They become too important to be allowed to fail.`,
          },
          {
            type: 'p',
            content: `Put all of this together and you get a pattern. The system is slow because it relies on many middlemen who each hold a piece. It's expensive because every middleman charges. It's closed because access depends on permission. And it's fragile because it runs on trust in institutions that can fail, make mistakes, or change the rules.`,
          },
          {
            type: 'p',
            content: `None of this means banks are evil, and a lot of good people work in them. It means the design has built in costs. Every time money moves, someone in the middle has to approve it, record it and take a fee.`,
          },
          {
            type: 'p',
            content: `Now picture removing the middle. A network where anyone with a phone can hold their own money, send it to anyone anywhere at any hour of the day, and settle it in minutes instead of days. No branch, no paperwork, no permission slip. The rules are written in code that everyone can read, and nobody has to take anybody's word for it. That's what this book is about, and over the next chapters we'll look at how it came to exist, how it works, and where it still falls short, because it does have tradeoffs.`,
          },
          {
            type: 'p',
            content: `But first, we have to answer a more basic question. Who should be in charge of money in the first place? That's the question behind centralized versus decentralized, and it's where we go next.`,
          },
        ],
      },
      {
        slug: 'centralized-vs-decentralized',
        title: 'Centralized vs decentralized',
        summary: 'Who holds the power, and what happens when they fail.',
        body: [
          {
            type: 'p',
            content: `We ended the last chapter on a question. Who should be in charge of money? To answer it, we need two words you'll see all through this book, centralized and decentralized. They sound technical, but the idea is simple.`,
          },
          {
            type: 'p',
            content: `A centralized system has one person or organization in the middle. That middle is in charge. It keeps the records, makes the rules, and decides who gets in. Your bank is centralized. So is the company that runs your favorite app, and so is the government that prints your currency.`,
          },
          {
            type: 'p',
            content: `A decentralized system has no middle. The records are shared among many participants, and the rules are enforced by the network itself, not by any single boss.`,
          },
          {
            type: 'p',
            content: `Here's the easiest way to picture it. Imagine a small town where everyone trades with each other. In the first version, there's one person, call her the town clerk, who keeps a notebook recording who owes whom. If you pay your neighbor, the clerk updates the notebook. It works well. It's fast, it's simple, and if there's a dispute, you know who to go to.`,
          },
          {
            type: 'p',
            content: `But think about what the clerk can do. She can make a mistake. She can lose the notebook in a fire. She can change a number when no one's looking, favor her friends, or refuse to record a payment she doesn't like. Everyone in town has to simply trust her.`,
          },
          {
            type: 'p',
            content: `Now picture a second version. There's no clerk. Instead, every household keeps its own copy of the notebook, and when a payment happens, everyone updates their copy at the same time. If one household tries to cheat and change a number, everyone else's copies disagree, and the cheater gets outvoted. Nobody needs to trust a single person, because the town as a whole acts as the record keeper.`,
          },
          {
            type: 'p',
            content: `That second town is what a blockchain is. We'll get into exactly how it works in Chapter 8, but this is the core idea. It's a notebook that nobody owns and everybody can check.`,
          },
          {
            type: 'p',
            content: `So what's actually wrong with having one clerk in the middle? The answer is what economists and engineers call a single point of failure. When everything depends on one place, one failure takes down everything.`,
          },
          {
            type: 'p',
            content: `You can see this in the technology we use every day. On October 20, 2025, a problem in a single Amazon Web Services data region in Northern Virginia knocked a huge part of the internet offline. The outage began with a single DNS issue and cascaded into a disruption that lasted about 15 hours. Snapchat, Fortnite, Roblox, Venmo, and even major banking and airline services stopped working. One region, one company, and apps all over the world went dark.`,
          },
          {
            type: 'p',
            content: `It happens in finance too, and it happens in crypto, which is worth being honest about. In November 2022, FTX, one of the biggest crypto exchanges in the world, collapsed. A spike in customer withdrawals exposed an $8 billion hole in its accounts, and on November 11 the company and more than 100 affiliated entities filed for bankruptcy. Due to a lack of funds, FTX halted customer withdrawals. Notice what that was. It was a centralized company asking people to trust it with their money, and that trust was broken. A lot of people learned the hard way that a crypto logo on the door doesn't make an institution decentralized.`,
          },
          {
            type: 'p',
            content: `Now compare that to Bitcoin itself. Nobody owns it, no headquarters runs it, and its computers are spread around the world. According to one uptime tracker, the Bitcoin network has been functional about 99.988 percent of the time since its launch on January 3, 2009. It has gone down only twice, in 2010 and 2013. Both were software bugs that the community fixed, not attacks or shutdowns. Plenty of centralized services can't match that record.`,
          },
          {
            type: 'p',
            content: `I don't want to oversell this, because decentralization isn't magic and it isn't free. Centralized systems have real strengths. When you lose your card, there's a number to call. When someone defrauds you, a bank can sometimes reverse the charge. When a rule needs to change, one organization can change it quickly. Decentralized systems give up some of that on purpose. If you hold your own money and lose your keys, there's no help desk. If the rules are shared by thousands of people, changing them is slow and sometimes messy.`,
          },
          {
            type: 'p',
            content: `It's also not an either or choice. Think of it as a dial. Some networks are very decentralized, and some only look decentralized while a handful of players really control them. Part of understanding this space is learning to ask who actually holds the power in any given system.`,
          },
          {
            type: 'p',
            content: `So when we ask whether to put our money in the hands of a clerk or in the hands of the whole town, the honest answer is that each has a price. With a clerk, you pay in trust. With the town, you pay in responsibility. For most of history, the clerk was the only option, because there was no way for strangers to agree on a notebook without someone in charge.`,
          },
          {
            type: 'p',
            content: `Then, in 2008, someone figured out how. But they didn't come out of nowhere. People had been trying to solve this problem for decades, and nearly every one of them failed. That's where we go next.`,
          },
        ],
      },
      // Part 2, The origins
      {
        slug: 'before-bitcoin',
        title: 'Before Bitcoin',
        summary: 'The cypherpunks and the failed attempts at digital money.',
        body: [
          {
            type: 'p',
            content: `Here's something that surprises a lot of people. Bitcoin wasn't the first attempt at digital money. It wasn't the second, and it wasn't the tenth. People had been trying to build it for decades, and almost every attempt failed. Bitcoin only worked because it learned from all of them.`,
          },
          {
            type: 'p',
            content: `So let's meet the people who tried first.`,
          },
          {
            type: 'p',
            content: `The story starts in late 1992, in the San Francisco Bay Area. Three men named Eric Hughes, Timothy May and John Gilmore founded a small group that met monthly at Gilmore's company. These weren't politicians or bankers. They were cryptographers, programmers and privacy activists who were worried about where the internet was heading. At the first meeting, they spent the afternoon playing a role playing "Crypto Game," acting out things like anonymous remailers and digital money. Think about that for a second. In 1992, before most people had even heard of the web, a room full of people was pretending to use digital cash.`,
          },
          {
            type: 'p',
            content: `They called themselves cypherpunks, and a mailing list followed. By 1994 it had 700 subscribers. The core idea was simple. Eric Hughes wrote in 1993 that privacy is necessary for an open society in the electronic age, and that cypherpunks were dedicated to building anonymous systems, including electronic money. Their motto summed up their whole attitude: cypherpunks write code. They didn't want to argue about privacy. They wanted to build the tools.`,
          },
          {
            type: 'p',
            content: `One of their heroes was a cryptographer named David Chaum. In the early 1980s, he came up with a way to make digital cash that was private, so nobody could trace who paid whom. He turned the idea into a company called DigiCash and a system called ecash, which one US bank offered to its customers from 1995 to 1998. By every account, the technology was brilliant.`,
          },
          {
            type: 'p',
            content: `And almost nobody used it. After a three year trial, the system had signed up merely 5,000 customers. DigiCash declared bankruptcy in 1998. Chaum later explained that as the web grew, the average user cared less about privacy, and it was hard to explain why it mattered. Great tech, wrong time, and a company that was just one more centralized middleman.`,
          },
          {
            type: 'p',
            content: `That last part matters. Another attempt, e-gold, shows the same problem from a different angle. It launched in 1996 and let people make payments in grams of gold, and by 2009 it had grown to five million accounts. People actually used it, which was more than ecash could say. But it ran through a single company. In 2007, the US Department of Justice indicted its owners, and in 2009, just as Bitcoin was taking off, the founder had to close shop. Remember what we said in the last chapter. One company in the middle is a single point of failure. E-gold proved it.`,
          },
          {
            type: 'p',
            content: `While those companies rose and fell, other cypherpunks were working on the missing pieces behind the scenes, and they were thinking about the problem differently. They weren't trying to build a company. They were trying to build ideas.`,
          },
          {
            type: 'p',
            content: `In 1997, a British cryptographer named Adam Back introduced Hashcash, a system to stop email spam. The trick was that to send an email, your computer first had to do a small amount of work, easy for a normal user and expensive for a spammer sending thousands. That idea, proving that you did real work, would later become the heart of Bitcoin mining.`,
          },
          {
            type: 'p',
            content: `In 1998, a computer engineer named Wei Dai published b-money, a proposal for an anonymous, distributed electronic cash system where everyone on the network helps keep the records. Around the same time, Nick Szabo proposed bit gold, which took the idea of making digital money scarce. Neither one was ever built into a working system. B-money never developed beyond the whitepaper stage.`,
          },
          {
            type: 'p',
            content: `So by the early 2000s, the pieces were scattered across the cypherpunk world. Private digital cash from Chaum. Proof of work from Back. A shared ledger from Dai. Scarcity from Szabo. Each person had solved a part. But nobody had put them together in a way that worked, and one big problem still stood in the way. How do you stop someone from spending the same digital coin twice, without a company in the middle to check?`,
          },
          {
            type: 'p',
            content: `That problem is called double spending, and it's the reason digital money kept needing a central referee. Anything digital can be copied, and a copy of money is counterfeiting.`,
          },
          {
            type: 'p',
            content: `I want you to hold onto this idea, because it explains why Bitcoin was such a big deal. It didn't invent privacy, or proof of work, or digital signatures, or shared ledgers. It found a way to combine all of them so that strangers could agree on who owns what without trusting anyone. That's the breakthrough, and it came from someone who read these old papers carefully. In fact, the Bitcoin whitepaper itself references Wei Dai's b-money and Adam Back's Hashcash.`,
          },
          {
            type: 'p',
            content: `Who was that person? Nobody knows for sure, and that's where we go next.`,
          },
        ],
      },
      {
        slug: 'the-whitepaper-and-the-genesis-block',
        title: 'The whitepaper and the genesis block',
        summary: 'Satoshi, 2008 and 2009.',
        body: [
          {
            type: 'p',
            content: `It's Halloween 2008, and the financial world is on fire. Lehman Brothers has collapsed. Banks are being bailed out. Millions of people are watching their homes and savings get caught in a mess they had nothing to do with.`,
          },
          {
            type: 'p',
            content: `That afternoon, a little after 2 p.m. Eastern, an email lands on a mailing list for cryptographers. The sender calls himself Satoshi Nakamoto. He says he's been working on a new electronic cash system that's fully peer to peer, with no trusted third party. Attached is a link to a paper, just nine pages long, titled "Bitcoin: A Peer-to-Peer Electronic Cash System."`,
          },
          {
            type: 'p',
            content: `Now think back to Chapter 5. Everyone before him had solved a piece of the puzzle, and nobody had solved double spending without a referee in the middle. This paper claimed to do exactly that. Instead of a bank deciding which payments are real, the network itself would decide. Every participant would keep a copy of the same record. Adding to that record would require real computing work, the same proof of work idea Adam Back used in Hashcash. And the longest chain of work would be treated as the truth. Honest participants would outnumber cheaters, because honesty paid better than cheating.`,
          },
          {
            type: 'p',
            content: `Here's the part I like most. The reaction wasn't a parade. The first reply came two days later, and it was polite but skeptical. The writer said the world very much needed a system like this, but he didn't think the proposal would scale to the size required. That's a fair point, and it's a debate that has run for the whole life of Bitcoin. In fact, we'll see versions of it again when we get to Ethereum and Layer 2s. A brilliant idea showed up with a skeptic in the first row, which is exactly how it should go.`,
          },
          {
            type: 'p',
            content: `About two months later, on January 3, 2009, Satoshi mined the first block. It's called the genesis block, and it's block zero. Inside it, he tucked a short message, a headline from that day's edition of The Times of London: "Chancellor on brink of second bailout for banks."`,
          },
          {
            type: 'p',
            content: `People read that line in two ways, and both are reasonable. One camp says it's a statement. Bitcoin was built as an answer to a system that kept needing rescues. The other camp says it's simply a timestamp, proof that the block couldn't have been created before that date, since nobody could know the headline in advance. Satoshi never explained it, so you can decide for yourself. I think it's probably a bit of both.`,
          },
          {
            type: 'p',
            content: `A few days later, the software was released to the public, and this is where my favorite part of the story begins. A cryptographer named Hal Finney, someone who had been part of the cypherpunk world for years, was the first person to respond on the mailing list. He downloaded the software and ran it. Then he posted two words: "Running bitcoin."`,
          },
          {
            type: 'p',
            content: `Picture it. The whole Bitcoin network at that moment was basically Satoshi's computer and Hal's computer, two people in two different places, running software that nobody else on Earth was using.`,
          },
          {
            type: 'p',
            content: `On January 12, Satoshi sent Hal 10 bitcoin. It was the first transaction ever between two people on the network. It was recorded in block 170, and by every account it was a test. Hal later described it simply, saying Satoshi sent him ten coins as a test. For the next several days, they traded emails. Hal reported bugs, and Satoshi fixed them. That's it. No launch party, no press release, no price. Two programmers quietly checking that the thing worked.`,
          },
          {
            type: 'p',
            content: `I find that moving, because it shows what Bitcoin really was at the start. It wasn't an investment or a movement. It was an experiment that two people were trying to make work. Hal went on to mine bitcoin himself, and he's remembered as one of the earliest believers in it.`,
          },
          {
            type: 'p',
            content: `Satoshi stayed involved for another couple of years, writing code and answering questions. Then the posts got fewer. His last public forum post was in December 2010. In April 2011, he sent a private email saying he'd moved on to other things and that the project was in good hands with Gavin Andresen and everyone else. That's the last anyone heard of him.`,
          },
          {
            type: 'p',
            content: `So who was Satoshi? The honest answer is that nobody knows. The name could be one person or several. Over the years, plenty of people have been suggested, and a few have claimed it, but nothing has ever been proven. Estimates suggest he mined around a million bitcoin in the early days, and those coins have sat untouched, as far as anyone can tell.`,
          },
          {
            type: 'p',
            content: `And that might be the smartest design choice of all. With no founder to follow, no CEO to call, and no face to blame, Bitcoin had to stand on the rules alone. Nobody could change them by asking nicely.`,
          },
          {
            type: 'p',
            content: `But a network that two people run isn't money yet. Money needs people who agree it's worth something. Next, we'll look at the first time that happened, and it involved a pizza.`,
          },
        ],
      },
      {
        slug: 'early-days',
        title: 'Early days',
        summary: 'Pizza day, Mt. Gox, Silk Road, and the first hard lessons.',
        body: [
          {
            type: 'p',
            content: `Here's a question I find fun. What is a bitcoin worth when nobody has ever bought one?`,
          },
          {
            type: 'p',
            content: `For the first nine months, the honest answer was nothing. There was no market and no price. Then, on October 5, 2009, a site called New Liberty Standard published the first exchange rate for Bitcoin against the US dollar, based on the cost of the electricity needed to mine one bitcoin. One dollar bought 1,309.03 bitcoin. That works out to less than a tenth of a cent each. A week later, an early developer named Martti Malmi sold 5,050 bitcoin for $5.02, with PayPal handling the dollar side.`,
          },
          {
            type: 'p',
            content: `Notice what the price was built on. It wasn't hype or a story. It was the cost of power, the real work behind each coin, which fits the proof of work idea from Chapter 6.`,
          },
          {
            type: 'p',
            content: `In those days, mining was something you could do at home. The first miners used ordinary multi-core computer processors. Then in October 2010, code for mining with graphics cards was released to the public, and the race for computing power began. It would keep escalating for years, and we'll see where it led in a later chapter.`,
          },
          {
            type: 'p',
            content: `But the moment everyone remembers happened a few months before that, in May 2010.`,
          },
          {
            type: 'p',
            content: `A programmer in Florida named Laszlo Hanyecz wanted to find out whether bitcoin could buy something real. On May 18, 2010, he posted an offer on the Bitcointalk forum: 10,000 bitcoin for pizza. For a few days, nobody bit. Then someone took him up on it, and two Papa John's pizzas were delivered. They were supplied by a forum member named Jeremy Sturdivant. Hanyecz posted a photo and reported that he had successfully traded 10,000 bitcoin for pizza. At the time, those coins were worth about $41.`,
          },
          {
            type: 'p',
            content: `Today, May 22 is celebrated as Bitcoin Pizza Day, and people love to joke that it was the most expensive pizza in history. And sure, by today's prices it was. But I think that framing misses the point. Before that day, bitcoin was a number on a screen that cryptographers traded among themselves. After it, someone had turned it into dinner. It was proof that strangers could agree it had value and trade it for something in the physical world. Hanyecz himself has said, in a quote from Bitcoin Magazine, "But if I hadn't done that, maybe Bitcoin wouldn't have become so popular." You can decide how much credit he deserves, but nobody can say it didn't matter.`,
          },
          {
            type: 'p',
            content: `The real world started to arrive in other ways, too. The first exchange, Bitcoin Market, launched in February 2010. Then came one you may have heard of. Mt. Gox began as a site for trading Magic: The Gathering cards and was turned into a bitcoin exchange in 2010. It was sold to Mark Karpelès in March 2011 and handled over 70 percent of all bitcoin transactions by early 2013.`,
          },
          {
            type: 'p',
            content: `Hold that thought, because it comes back. We'll get to what happened to Mt. Gox shortly.`,
          },
          {
            type: 'p',
            content: `In February 2011, another milestone arrived. On February 9, one bitcoin traded for one US dollar on Mt. Gox. It was mostly symbolic, and it didn't last. The price fell back to under 70 cents by early April. That up and down pattern became a feature of Bitcoin's life, and it surprised no one who'd been watching since the pizza.`,
          },
          {
            type: 'p',
            content: `That same year brought the less comfortable part of the story. Silk Road, an online black market best known for illegal drugs, launched in 2011 with Bitcoin as a payment option, and the FBI shut it down in 2013, seizing its bitcoin. I'm not going to dress that up. Critics pointed to it as proof that Bitcoin served criminals, and the early press coverage leaned hard on that angle. Defenders answered that cash has always been the tool of choice for crime, and that a technology shouldn't be judged by its worst early users. Both sides had a point. What's clear is that it gave Bitcoin attention, and a reputation it spent years trying to shake.`,
          },
          {
            type: 'p',
            content: `Meanwhile, the supply rules were running exactly as designed. The reward for mining a block is cut in half about every four years until the supply cap of 21 million is reached. The first halving, on November 28, 2012, cut the reward from 50 bitcoin to 25. Nobody voted on that or announced it. The code just did it. That's what a rule without a boss looks like.`,
          },
          {
            type: 'p',
            content: `Then Mt. Gox fell. In 2014 it collapsed after a security breach, with a loss of around 850,000 bitcoin. It's worth being clear about what failed. It wasn't Bitcoin itself. The network kept running, block after block, without missing a beat. What broke was a company that held other people's coins. It was the same lesson from Chapters 4 and 5, one company in the middle and one point of failure, showing up in a new form. We'll come back to it when we talk about self custody.`,
          },
          {
            type: 'p',
            content: `So by the early 2010s, Bitcoin had a price, a first real purchase, exchanges, miners, critics and a first crisis. I keep saying "blocks" and "the chain" as if we all know what those are. Next, we'll slow down and see how it actually works.`,
          },
        ],
      },
      {
        slug: 'how-blockchain-actually-works',
        title: 'How blockchain actually works',
        summary: "Blocks, consensus, and why you can't fake it.",
        body: [
          {
            type: 'p',
            content: `I've been saying "blocks" and "the chain" for seven chapters now, so let's slow down and open the hood. The easiest way to understand it is to follow one payment. Say you want to send some bitcoin to a friend.`,
          },
          { type: 'h2', content: `Step one: you prove it's you.` },
          {
            type: 'p',
            content: `There's no username and password at a bank here. Instead, you have a pair of keys, one private and one public. Think of the public key as your mailbox, which anyone can drop money into. The private key is what lets you open it and spend. Back in the whitepaper, Satoshi described an electronic coin as a chain of digital signatures, where each owner transfers the coin to the next by signing it, and the person receiving can verify those signatures to check the chain of ownership. You sign the payment with your private key, and anyone can check the signature without ever seeing the key itself. That's the first trick. It proves you're the owner without revealing your secret.`,
          },
          { type: 'h2', content: `Step two: the network checks your work.` },
          {
            type: 'p',
            content: `Your signed payment gets broadcast to the network, and computers called nodes check it. Full nodes independently verify every transaction and block, enforcing rules like signature validity and double spend checks. Is the signature real? Do you actually own those coins? Have you already spent them? If anything fails, the payment is thrown out.`,
          },
          { type: 'h2', content: `Step three: payments get bundled into a block.` },
          {
            type: 'p',
            content: `Valid payments wait in line, then get grouped into a batch called a block. A new block arrives about every ten minutes, so roughly six an hour.`,
          },
          {
            type: 'p',
            content: `Now comes the part that makes it a chain, and for that, I need to explain hashing.`,
          },
          { type: 'h2', content: `The fingerprint machine.` },
          {
            type: 'p',
            content: `A hash function takes any data and turns it into a short, fixed length fingerprint. SHA-256, the one Bitcoin uses, produces a 64 character result no matter how big the input is. Two properties matter. First, it's one way: you can easily go from the data to the fingerprint, but you can't go backward. Second, it's wildly sensitive. Change even one tiny thing, like adding a comma, and the entire output changes dramatically. So the fingerprint of "Pay Sam 1" looks nothing like the fingerprint of "Pay Sam 2."`,
          },
          { type: 'h2', content: `How blocks link together.` },
          {
            type: 'p',
            content: `Every block has a header, a kind of summary label. It holds the version, the previous block, a summary of all the transactions, a timestamp, the difficulty target and a number called the nonce. The important one is the previous block field. It contains the hash of the previous block's header, which means no earlier block can be changed without also changing this one.`,
          },
          {
            type: 'p',
            content: `Picture a stack of sealed envelopes. Each one has the fingerprint of the one before it written inside. If someone secretly alters an old envelope, its fingerprint changes, which breaks the envelope after it, then the one after that, all the way up the stack. Everyone would see the break right away. That's the whole idea behind "immutable." Nothing is literally impossible to change. It's just that changing it is obvious and expensive.`,
          },
          { type: 'h2', content: `Step four: mining, and why it costs real work.` },
          {
            type: 'p',
            content: `But if building a block were free, an attacker could rebuild the whole stack quickly. That's where proof of work comes in, the idea borrowed from Hashcash back in Chapter 5. To add a block, a miner has to find a nonce that makes the block's fingerprint fall below a target. There's no shortcut. Miners keep changing the nonce, a counter in the header, until they find a valid result. It's basically a lottery where more computing power means more tickets. But checking a winner is easy. Anyone can run one hash and confirm it.`,
          },
          {
            type: 'p',
            content: `The network also keeps the pace steady. The difficulty is adjusted every 2,016 blocks, about two weeks, to keep the average block time near ten minutes. More miners join, the puzzle gets harder. Miners leave, it gets easier.`,
          },
          { type: 'h2', content: `Step five: which chain is the truth?` },
          {
            type: 'p',
            content: `Sometimes two miners find a block at nearly the same time, and the network briefly has two versions. The rule for settling it is simple. The majority decision is the longest chain, the one with the most proof of work invested in it. Honest nodes keep building on the longest chain, and the other one fades away. This is also why rewriting history is so hard. Once the work has been done, a block can't be changed without redoing it, and that includes redoing every block after it. An attacker would have to outwork the entire honest network. That's the famous "51 percent" idea. If nobody cooperating controls the majority of the computing power, the honest chain always stays ahead.`,
          },
          { type: 'h2', content: `Who's really in charge?` },
          {
            type: 'p',
            content: `Here's a distinction people often miss. Miners and nodes are different jobs. Miners propose blocks. Nodes are the check on them, and if miners tried to break the rules, nodes would reject their blocks. And running a node isn't reserved for big companies. It requires only an inexpensive computer with a broadband connection and a few hundred gigabytes of storage. There are more than 10,000 publicly reachable full nodes, plus more running privately.`,
          },
          {
            type: 'p',
            content: `I want to be fair here, because the system isn't perfect. Critics point out that most miners now join large pools, which concentrates a lot of mining power in a few hands. Defenders reply that pools don't control the rules, since nodes do, and that miners can leave a pool whenever they want. People also debate how much energy proof of work uses. That's a real conversation, and we'll see how another network approached it when we get to Ethereum.`,
          },
          {
            type: 'p',
            content: `So that's the whole machine. Keys prove ownership. Nodes check the rules. Blocks bundle payments. Hashes link the blocks into a chain. Proof of work makes rewriting the chain too costly to be worth it. And the longest chain settles disagreements. No bank, no referee, just rules everyone can verify.`,
          },
          {
            type: 'p',
            content: `That wraps up Part 2. We've gone from the idea, to the people, to the code. But Bitcoin does one thing, and it does it on purpose: it moves money. What if a blockchain could do more than that? What if it could run programs? That's where Part 3 begins.`,
          },
        ],
      },
      // Part 3, The build out
      {
        slug: 'ethereum-and-smart-contracts',
        title: 'Ethereum and smart contracts',
        summary: 'Money becomes programmable.',
        body: [
          {
            type: 'p',
            content: `Bitcoin does one thing, and it does it on purpose. It moves money. But a young programmer named Vitalik Buterin started to wonder whether that was too small an idea.`,
          },
          {
            type: 'p',
            content: `Buterin learned about Bitcoin from his father at 17, and co-founded Bitcoin Magazine in 2011. He spent years writing about it and working on projects built on top of it. He was inspired by the shortcomings he ran into when trying to build applications on the Bitcoin blockchain. Bitcoin was like a calculator that could only do one calculation. He wanted a computer.`,
          },
          {
            type: 'p',
            content: `So in late 2013, at just 19, he wrote a white paper outlining a platform for smart contracts and decentralized applications. The idea was simple to state. Instead of a blockchain that only tracks who owns what, build one that can run programs, and let anyone write them.`,
          },
          {
            type: 'p',
            content: `To explain what that means, I want to go back to a name from Chapter 5. Nick Szabo, the cypherpunk behind bit gold, also came up with the idea of a "smart contract" back in the 1990s. His favorite example was the vending machine. He called the humble vending machine a primitive ancestor of smart contracts. Think about it. You put in coins, press a button, and the machine hands over your snack. Nobody checks your credentials. There's no clerk and no negotiation. The machine has no choice but to deliver once the right amount goes in. The rules are built into the machine itself.`,
          },
          {
            type: 'p',
            content: `Szabo's idea was that contracts could work the same way, with the terms written as code and the code enforcing them. He just didn't have anywhere to run it. A smart contract needs a computer that nobody owns and nobody can switch off, and in the 1990s, that didn't exist. Blockchains made it possible. Ethereum is the first one built for the job.`,
          },
          {
            type: 'p',
            content: `Here's how it works in plain terms. Bitcoin is a ledger, a record of who owns what. Ethereum is described as a distributed state machine, which means it tracks not just balances but also programs and what they currently hold. Every node runs the same code, using something called the Ethereum Virtual Machine, so the results are identical everywhere. Once you deploy a smart contract, it sits on the network like a vending machine on a sidewalk. Anyone can use it, and it does exactly what it was written to do.`,
          },
          {
            type: 'p',
            content: `A quick example. Say a group wants to raise money for a project, with a rule that if the goal isn't met by a certain date, everyone gets their money back. Normally you'd need a trusted person to hold the cash. With a smart contract, the contract holds it, and the code returns the funds automatically if the goal isn't hit. Nobody can run off with the money, because nobody holds it.`,
          },
          {
            type: 'p',
            content: `There's one more piece, and it's clever. If anyone can run any program on a shared computer, what stops someone from running one that never ends? Ethereum's answer is gas. Gas is the unit that measures the computational effort of each operation, with simple steps costing little and expensive ones, like writing to storage, costing more. You pay for gas in the network's own currency, ether. If a program runs out of gas, it stops. It's the same logic as the vending machine. Nothing happens until you pay.`,
          },
          {
            type: 'p',
            content: `The project came together quickly. Buterin announced the idea at the North American Bitcoin Conference in Miami in January 2014, and he dropped out of university after winning a $100,000 Thiel Fellowship. Co-founders joined, including Gavin Wood and Joseph Lubin. To pay for the work, the team did something new. In a 42 day sale in the summer of 2014, they raised around 31,000 bitcoin, worth about $18 million at the time, in return for ether. That crowdsale was an early example of what would later become a craze, and we'll get to it in the next chapter. The network officially launched on July 30, 2015, with the mining of its genesis block.`,
          },
          {
            type: 'p',
            content: `I want to be fair about the debate, because it's a real one. Many Bitcoin supporters have always argued that simplicity is a feature. A system that does one thing has fewer ways to break, and money is the last place you want surprises. Ethereum supporters answer that a blockchain people can build on will always attract more creativity than one that can't. Both camps have a point, and the tradeoff is real. When code controls money, a mistake in the code can cost people money, and on a blockchain, mistakes are hard to undo. We'll see exactly how that played out when we get to DAOs.`,
          },
          {
            type: 'p',
            content: `There's also the energy question I promised in Chapter 8. Ethereum started out with miners, just like Bitcoin. But on September 15, 2022, it did something that had been planned for years. In an upgrade called The Merge, it switched to proof of stake, and according to the Ethereum Foundation, that cut its energy use by 99.95 percent. Instead of miners, the network is secured by validators who put up ether as collateral. Whether that's a better design is still debated, mostly around who ends up with the most influence, but the energy numbers aren't in dispute. One more thing to note: The Merge didn't make Ethereum cheaper or faster to use. That problem stayed, and it's one we'll come back to in the chapter on scaling.`,
          },
          {
            type: 'p',
            content: `For now, here's the point I'd like you to take away. Bitcoin showed that strangers could agree on who owns what. Ethereum asked a bigger question: what if strangers could agree on what a program does? That opened the door to everything in the rest of this part of the book, including a fundraising craze that nobody saw coming.`,
          },
        ],
      },
      {
        slug: 'ico-fever',
        title: 'ICO fever',
        summary: '2017, the first big wave.',
        body: [
          {
            type: 'p',
            content: `Here's a puzzle. Say you have an idea for an open network that nobody will own. Who pays for it to get built?`,
          },
          {
            type: 'p',
            content: `The old answer is venture capital. Investors give you money and, in return, they own a piece of your company. But what if there's no company? What if the whole point is a network that belongs to everyone who uses it? Crypto came up with its own answer, and the answer was tokens.`,
          },
          {
            type: 'p',
            content: `The idea goes back to the early days. In July 2013, a developer named J.R. Willett announced a token sale for a project called Mastercoin, which is widely considered the first ICO, with coins selling at 100 per bitcoin. The sale brought in several thousand bitcoin, and it inspired the project we covered last chapter. You'll remember that Ethereum funded itself in the summer of 2014 by selling ether for bitcoin and raising about $18 million.`,
          },
          {
            type: 'p',
            content: `ICO stands for initial coin offering. Think of it as part Kickstarter and part stock offering, minus the paperwork. A team writes a whitepaper describing what they plan to build, sells tokens to raise money, and the buyers hope the project succeeds and the tokens become valuable.`,
          },
          {
            type: 'p',
            content: `For a while, it stayed small. From 2014 through the end of 2016, a total of about $295 million was raised through ICOs. Then something made it very easy to do.`,
          },
          {
            type: 'p',
            content: `In November 2015, Fabian Vogelsteller and Vitalik Buterin created ERC-20, a standard interface for tokens. It's just a shared set of rules, but it matters a lot. Any ERC-20 token works with Ethereum wallets right away. Before that, launching a token meant building your own system from scratch. After it, a developer could create one with a small amount of code. It was like a franchise template for money. That ease is also why critics worried that it had become too easy to raise funds, because a lot of tokens were barely more than copies of the same code.`,
          },
          {
            type: 'p',
            content: `Then came 2017, when it exploded. Estimates of the total vary by who counted, from about $3.5 billion to more than $6 billion, but either way it was a huge jump. For much of the year, at least one ICO was held every day. One analysis found that ICOs raised roughly $4.5 billion over 14 months while blockchain startups raised only about $1.3 billion from traditional venture capital. For a stretch, this strange new method was bigger than the old one.`,
          },
          {
            type: 'p',
            content: `The numbers got wild. Bancor raised $153 million in just three hours in June 2017. Filecoin raised $257 million that September, and EOS ran a sale for about a year that pulled in more than $4 billion. All of that started with a document and a website. People were sending money to teams that hadn't built anything yet.`,
          },
          {
            type: 'p',
            content: `The rush also strained the network. Some of the bigger sales jammed up Ethereum, because so many people were sending transactions at the same moment that the blockchain couldn't keep up. Remember that, because it comes back when we get to scaling.`,
          },
          {
            type: 'p',
            content: `And then there's the part you probably expect, the scams. When it's this easy to raise money, it's also easy to raise money and disappear. One study by an advisory firm called Satis Group looked at the larger ICOs of 2017 and concluded that about 78 percent were identified scams. I want to be fair about that number. The same study found that those scams took in only about 11 percent of the money raised, because investors were better at spotting them than the headline suggests. And the method was criticized, since another analysis by the Wall Street Journal found roughly one fifth of ICOs were scams. So the honest summary is that estimates run from one in five to four in five, and nobody has a perfect count. What's not in dispute is that plenty of people lost money, and some projects, like Tezos, faced a class action lawsuit that was settled for $25 million after investors alleged securities violations.`,
          },
          {
            type: 'p',
            content: `Regulators noticed. In July 2017, the SEC concluded that the tokens sold by a project called The DAO were securities, which meant federal securities laws could apply. Remember The DAO, because we'll meet it again in Chapter 14. Then, on September 4, 2017, China announced an immediate ban on ICO funding. Supporters of ICOs said they were being treated like stocks when they were closer to presales of software, and that rules would crush innovation. Regulators answered that a sale with promises of profit looks like a security no matter what you call it. Both arguments are still around today.`,
          },
          {
            type: 'p',
            content: `So what lasted? The wild west period faded through 2018. But not everything from it vanished. Some of today's top crypto projects started with money raised in ICOs, and Filecoin, Tezos and Polkadot are all examples. The bigger legacy might be the idea itself. After the ICO boom, people understood that a token could represent almost anything, a vote, a piece of a network, a share of the income, a ticket, a bit of art. That idea of putting things onchain stuck around long after the hype went away.`,
          },
          {
            type: 'p',
            content: `The craze also taught the space a hard lesson. Raising money before building anything is a recipe for trouble. Later fundraising models tried to fix that, with tokens launching on exchanges or onchain markets where the public could see what was happening. We'll keep following that thread.`,
          },
          {
            type: 'p',
            content: `Now, for the next chapter. While the world was busy with tokens, a handful of developers started building something with them, a financial system that runs on code. It had no tellers, no branches and no hours. And in one summer, it exploded.`,
          },
        ],
      },
      {
        slug: 'defi-summer',
        title: 'DeFi summer',
        summary: 'Lending, swaps, and yield for anyone.',
        body: [
          {
            type: 'p',
            content: `Think about what a bank actually does. It lets you save money and earn interest, it lends to people who need it, and it helps people swap one currency for another. Now imagine each of those jobs written as a smart contract, an open program sitting on a blockchain that anyone with a wallet can use, any hour of the day, with no application and no one to say no. That's decentralized finance, or DeFi. It's the idea from Chapter 9, applied to money.`,
          },
          {
            type: 'p',
            content: `The pieces came together slowly, starting with a lending system. A Danish entrepreneur named Rune Christensen formed MakerDAO in 2014, and its stablecoin, DAI, launched on Ethereum on December 18, 2017. The idea was clever. You lock up crypto as collateral, and the system lets you borrow DAI against it. Because crypto prices swing, it demands more than you borrow. The lender might ask for $600 of ETH when loaning out 400 tokens of a dollar-linked stablecoin. No loan officer decides. The code does. We'll spend the whole next chapter on stablecoins, so I'll leave DAI there for now.`,
          },
          {
            type: 'p',
            content: `The second piece came from someone who had no business building it. Hayden Adams was a former mechanical engineer who wanted a "real project" to stay motivated, and he stumbled onto an idea from Vitalik Buterin about automated market making, even though he was unfamiliar with finance and markets. Think about how an exchange normally works. Buyers and sellers post orders, and a market maker keeps both sides stocked. Adams built something simpler. Instead of matching a buy order to a sell order, Uniswap uses pools of tokens and a formula to set the price. If lots of people buy a token from the pool, its price rises. If they sell it back, the price drops. Regular people can deposit tokens into the pool and earn a share of the trading fees. It's like a currency exchange booth that never closes, is run by math, and is stocked by anyone who wants to earn a little on the side.`,
          },
          {
            type: 'p',
            content: `Adams launched it on November 2, 2018. He announced it to his roughly 200 followers. That's about as quiet as a launch gets.`,
          },
          {
            type: 'p',
            content: `Over the next year or so, more of these building blocks appeared, and people started calling them money legos, because you could stack one on top of another. Lend on this one, trade on that one, use the receipt from the first as collateral on the third. Nobody had to ask permission, because the code was open to everyone.`,
          },
          {
            type: 'p',
            content: `Then came the summer of 2020, and a single idea lit the fuse.`,
          },
          {
            type: 'p',
            content: `On June 15, 2020, a lending protocol called Compound began distributing its governance token, COMP, to people who used it. The concept is called liquidity mining, which pays users in tokens for supplying the money the system needs. The result was immediate. The total value locked in Compound jumped from about $100 million to more than $600 million within days. By June 20, it had overtaken MakerDAO to become the largest DeFi protocol. Overall, the value locked across DeFi doubled to $2 billion in just three weeks.`,
          },
          {
            type: 'p',
            content: `That's where yield farming came from. People started moving funds from one protocol to the next, chasing whichever one paid the best rewards, like farmers rotating crops. Some made real money. Some chased numbers that dried up within days.`,
          },
          {
            type: 'p',
            content: `I want to be fair about whether that growth was real. Skeptics asked a good question. If money comes in only because a token is being handed out, what happens when the rewards stop? Supporters called it a clever growth hack, pointing out that it got real users into a brand new system and put governance in the hands of the people actually using it. Both views have merit. A lot of the money was chasing rewards, and a lot of the users stayed to learn how the system worked.`,
          },
          {
            type: 'p',
            content: `September brought more chaos. A copycat called SushiSwap copied Uniswap's code and offered token rewards to lure its liquidity away. It was the saga that gave us the terms "vampire mining" and "rug pull." A few days later, Uniswap answered. It launched its own token, UNI, and rewarded every wallet that had used the exchange by September 1, 2020 with 400 UNI. There were no forms and no tasks. At launch, that batch of tokens was worth more than $1,200, and some called it a "stimulus for Ethereum users." By the end of that month, DeFi protocols broke $10 billion in total value locked. Remember that in February it had only just passed $1 billion.`,
          },
          {
            type: 'p',
            content: `Now the less fun part. Open code means open to attackers, too. A new tool called a flash loan let someone borrow a huge amount with no collateral, as long as they paid it back within the same transaction. In February 2020, two flash loan exploits on a lending platform called bZx cost users nearly $1 million. More followed. One report found DeFi made up 45 percent of all crypto thefts and hacks in the first half of 2020, with over $50 million lost. There was some debate about the cause. One voice in the industry argued that flash loans aren't the real problem, since the real issue is poorly constructed projects. I think that's fair. The loan was just the tool, and the weakness was already in the code. Either way, people lost money, and the lesson was clear. When code is the bank, a bug is a bank robbery.`,
          },
          {
            type: 'p',
            content: `So what did DeFi summer leave behind? The hype cooled, as hype does. But the machinery stayed. Automated exchanges, open lending markets and tokens handed to users kept running, and they became the foundation for much of what came next. It also pushed lots of new people onto Ethereum at the same time, and that crowded the network and made it expensive to use. We'll get to that when we reach scaling.`,
          },
          {
            type: 'p',
            content: `For now, notice something about the money at the center of all this. Nearly everything in DeFi was priced in dollar-linked tokens, because nobody wants to lend in something that swings 10 percent overnight. That's where we go next.`,
          },
        ],
      },
      {
        slug: 'stablecoins',
        title: 'Stablecoins',
        summary: 'Digital dollars that move anywhere.',
        body: [
          {
            type: 'p',
            content: `Try paying rent in something that can move 10 percent before dinner. That's the problem with using Bitcoin or ETH as everyday money. Prices swing too much to quote a salary, price a loan, or write a contract. The fix sounds almost too simple: make a token that's worth one dollar. Always. That's a stablecoin, and by the time DeFi was running, nearly everything on it was priced in one.`,
          },
          {
            type: 'p',
            content: `There are three basic ways to hold the line. The first is to keep real dollars in a bank and issue one token for each. The second is to lock up crypto and issue fewer tokens than the crypto is worth, which is how DAI works. The third is to skip the collateral and use code and incentives to nudge the price back to a dollar, which is called algorithmic. Each one has a story, and the third one has a very sad ending.`,
          },
          {
            type: 'p',
            content: `The first one starts in 2014. A project called Realcoin was announced in July 2014 by co-founders Brock Pierce, Reeve Collins and Craig Sellars. The first tokens were issued on October 6, 2014, on the Bitcoin blockchain through the Omni Layer protocol, and a few weeks later it was renamed Tether. Remember Mastercoin from the ICO chapter? Same plumbing. In January 2015, the exchange Bitfinex enabled trading of Tether. That mattered because traders needed a dollar stand-in they could move around at crypto speed, without waiting on a bank.`,
          },
          {
            type: 'p',
            content: `Tether grew into the largest stablecoin by far, and it was also the most argued over. I'll lay out both sides. In 2021, Bitfinex and Tether settled with the New York Attorney General, paying $18.5 million and admitting no wrongdoing, and agreed to provide quarterly reports on what backs Tether. The attorney general's office said that for several months in 2017 Tether had no access to banking anywhere in the world, and that $700 million was moved from the Tether reserve to the exchange's balance sheet. Tether's side was that it has never refused a redemption to a customer. Both things can be true. Tether kept working, and its early disclosures weren't good enough. That gap is why people kept asking what was really in the vault.`,
          },
          {
            type: 'p',
            content: `The second fiat-backed coin took a different approach on purpose. Circle announced USDC on May 15, 2018, and it launched that September through a consortium called Centre. The pitch was transparency. Centre reserved the right to have certified public auditors review reserves monthly. Now you had two flavors of the same idea, and you could judge them by how much they showed you.`,
          },
          {
            type: 'p',
            content: `The second way to make a stablecoin is DAI, and we met it in the last chapter. It has no bank account behind it. It has locked-up crypto. That's more decentralized, and it's also riskier, and 2020 showed how. On March 12, the day people call Black Thursday, ETH fell 43 percent, its largest single-day loss, and the Maker system ended up with $4.5 million worth of DAI backed by nothing. I want to flag that sources differ on the size of the drop, with some saying 30 percent over 24 hours and others 43 percent in one day. The shape of the story is the same either way. The network clogged, prices lagged, and liquidations went wrong. A few days later, MakerDAO's governance approved adding USDC as collateral. That fixed the stability problem, and it was very controversial because USDC is centralized. To me that's the whole debate in one decision. Do you want a coin that's purely decentralized, or one that holds its peg when the world panics?`,
          },
          {
            type: 'p',
            content: `Meanwhile, demand exploded. The total stablecoin supply grew from about $5 billion at the start of 2020 to around $20.2 billion by mid October, with Tether making up roughly 79 percent. Part of that was DeFi, where people parked stablecoins to earn yield. Part of it was derivatives venues, which required traders to put up stablecoins as collateral. Stablecoins stopped being a trader's tool and started becoming the money of the whole crypto economy.`,
          },
          {
            type: 'p',
            content: `Then came the third kind, and its collapse is the most important lesson in the chapter. TerraUSD, or UST, was algorithmic. Every time a UST was minted, a dollar's worth of its sister token Luna was burned, and the reverse when UST was redeemed. If UST slipped under a dollar, traders could swap it for a dollar of Luna and profit, which pushed the price back up. It worked, until it didn't. A run on a lending protocol called Anchor, which had promised high yields to UST depositors, helped kick off a collapse in May 2022 that wiped out $50 billion in valuation in three days. By May 13 the Terra chain had been shut down. People still argue over the cause. Many critics blamed the structure and the fast growth without proper funds to back it, while some said a deliberate attack may have helped trigger the depeg. What isn't disputed is the design lesson. When the only thing holding a peg is confidence, a loss of confidence takes the coin down with it. We'll come back to the wider damage when we reach the long winter.`,
          },
          {
            type: 'p',
            content: `The fiat-backed coins had their own scare. In March 2023, Circle announced it couldn't withdraw $3.3 billion of USDC reserves, around 8 percent, from the failed Silicon Valley Bank. USDC fell below 87 cents. DAI, which was backed by more than 50 percent USDC, hit similar lows. The difference from Terra is that there was real money behind it. USDC regained its peg four days later. A coin can be fully backed and still depend on the bank holding the dollars.`,
          },
          {
            type: 'p',
            content: `So which kind wins? I don't think there's a clean answer. Fiat-backed coins are simple and dominant, but you trust an issuer and a bank. Crypto-backed coins trust code, but they've had to lean on the centralized kind to stay steady. Algorithmic coins had the boldest idea and the worst failure. Each one trades something for something else, and it's good to know which you're holding.`,
          },
          {
            type: 'p',
            content: `The big picture is that stablecoins found something blockchains were bad at, which was holding still. A dollar token you can send anywhere in minutes, at any hour, is useful far beyond trading, and later in the book we'll see how much of the world's payments start to move that way. But not every token had to be worth a dollar. Some were worth whatever a community decided they were, and that's where we go next.`,
          },
        ],
      },
      {
        slug: 'nfts-and-culture',
        title: 'NFTs and culture',
        summary: 'Ownership goes mainstream.',
        body: [
          {
            type: 'p',
            content: `Take a dollar bill. Any dollar bill. If you trade yours for mine, neither of us has gained or lost anything, because they're interchangeable. Economists call that fungible. Now think about a signed baseball, or a concert ticket for row 4, seat 12. Those aren't interchangeable. Each one is a specific thing, and ownership of that specific thing matters. For most of crypto's life, tokens were the dollar bill kind. A non-fungible token, or NFT, is the ticket kind. It's a record on a blockchain that says this particular item belongs to this particular wallet, and nobody can quietly change that.`,
          },
          {
            type: 'p',
            content: `The first notable experiment arrived in June 2017. Two Canadian software developers, Matt Hall and John Watkinson, released CryptoPunks as one of the first NFTs on Ethereum. The collection was a set of 10,000 unique characters, 24 by 24 pixel portraits with different hats, glasses and faces. They released 9,000 on June 23, 2017, and kept 1,000 in case it became a thing, and anyone with an Ethereum wallet could claim one for free. They built the idea as a nod to the cypherpunk movement that drove the early days of crypto. Nobody thought of a pixel face as a million-dollar asset at the time. Prices skyrocketed with the 2021 boom, leading to several sales in excess of $1 million for a single Punk.`,
          },
          {
            type: 'p',
            content: `The first time the broader world noticed NFTs, though, was because of cats. CryptoKitties launched on November 28, 2017, and sales went from 1,500 kittens on launch day to more than 52,000 on December 10. You could buy, collect and breed digital cats, and each one's traits were stored on Ethereum. The team behind it spent about three months building a token standard called ERC-721, which made digital items verifiably scarce. That standard is still the template most NFT collections use today.`,
          },
          {
            type: 'p',
            content: `The cats also taught everyone a lesson about Ethereum. Network requests jumped sixfold in the first week of December alone, and many feared the whole network would grind to a halt. The game raised its breeding fee at least twice because of the congestion, from about 90 cents to about $6.69. A game about virtual cats had clogged a global computer. I'll come back to that when we get to scaling, because it was the earliest hint of a problem that would get a lot bigger.`,
          },
          {
            type: 'p',
            content: `Then things went quiet for a couple of years. Artists and collectors kept building, and a small community kept trading. And then 2021 happened.`,
          },
          {
            type: 'p',
            content: `The moment people point to is March 11, 2021. Christie's sold a digital collage by an artist named Beeple, "Everydays: The First 5000 Days," for $69.4 million, the first time a major auction house offered a digital-only artwork with an NFT as proof of authenticity. The piece was a composite of 5,000 drawings, made one a day over more than 13 years. In the final two hours, bidding went from nearly $14 million to over $69 million. Whatever you think about it, that sale made the world look.`,
          },
          {
            type: 'p',
            content: `Then came the collections. Bored Ape Yacht Club launched in April 2021 at 0.08 ether each, around $190 at the time. The art mattered, but the real idea was membership. Owning an ape got you access to a private online club, exclusive in-person events, and commercial rights to the image. People began using their NFTs as profile pictures, a kind of badge that said which community you belonged to. Sources disagree on how fast the collection sold out, with accounts ranging from 12 hours to about a week, but everyone agrees it went quickly. Within months, the apes had spawned more collections, and holders were being handed free extra NFTs along the way.`,
          },
          {
            type: 'p',
            content: `Here's how big the wave was. NFT sales volume reached about $24.9 billion in 2021, compared with just $94.9 million the year before, according to DappRadar. Different trackers give different numbers, with some putting it lower and some higher, so treat the exact figure loosely. The direction isn't in doubt.`,
          },
          {
            type: 'p',
            content: `I want to be fair to the skeptics, because they asked good questions. The first was simple. Why pay for something that anyone can screenshot? Supporters answer that owning the original has always been about more than having a copy, since you can print a poster of the Mona Lisa and it's still not the Mona Lisa. The skeptics have a fair point back, which is that a blockchain record proves who owns the token, and not necessarily that the buyer has any legal claim to the art. That's why the rights part of the Bored Ape deal was such a big selling point.`,
          },
          {
            type: 'p',
            content: `The second question was whether the numbers were real. A lot of volume came from people trading with themselves. Some marketplaces offered token incentives for trading, and billions of dollars of wash trading had to be filtered out of the data. One analytics firm estimated that 46 percent of total NFT trading volume in 2022 was likely wash trading. That's an estimate, and methods differ. But it's a reason to be careful with headline figures from that era.`,
          },
          {
            type: 'p',
            content: `And then the music slowed. OpenSea's volume peaked at about $5.8 billion in January 2022 and fell to $3.1 billion by May. From March through June, the combined NFT market cap fell 40 percent while trading volume fell 66 percent, alongside the wider crypto collapse that followed Terra. Prices dropped hard. Many collections that had felt unstoppable became quiet. We'll cover that stretch properly in the long winter chapter.`,
          },
          {
            type: 'p',
            content: `So what was left? A lot more than the charts suggest. Artists found a way to sell directly to people who cared about their work. Games learned that players could really own what they earned. And a whole new idea took hold, that a token can be a membership key, a ticket, a badge, or a seat at the table. The point wasn't really the pictures. It was the proof that you belong.`,
          },
          {
            type: 'p',
            content: `That last idea leads somewhere bigger. If a token can prove you belong to a group, what happens when the group wants to run itself? That's next.`,
          },
        ],
      },
      {
        slug: 'daos-and-community',
        title: 'DAOs and community',
        summary: 'Organizing without a boss.',
        body: [
          {
            type: 'p',
            content: `Picture a neighborhood club that pools money to do something together. Someone has to hold the cash, someone has to count the votes, and everybody has to trust both of them. Now imagine the rules were written into a smart contract, the money sat inside that contract, and a spend only went through if the members voted yes. That's a decentralized autonomous organization, or DAO, an organization governed by rules encoded in smart contracts, with no central executive running it. Once the contract is live on Ethereum, no one can change the rules except by a vote. It's the Chapter 9 idea, aimed at teams instead of transactions.`,
          },
          {
            type: 'p',
            content: `The first big attempt is the one I've been foreshadowing. In 2016, a project simply called The DAO was built as a kind of venture fund run entirely by its token holders. German developer Christoph Jentzsch released the open source code, and The DAO launched on April 30, 2016, with a token sale. The crowd poured in. By the third week it had raised over $150 million worth of ETH from more than 11,000 participants, one of the largest crowdfunding campaigns in history. That's a year after Ethereum itself launched.`,
          },
          {
            type: 'p',
            content: `Then, on June 17, 2016, an anonymous attacker exploited a smart contract vulnerability and siphoned 3,641,694 ETH out of The DAO, roughly one third of what it had raised. The bug was a reentrancy flaw, which let the attacker withdraw funds repeatedly before the contract updated its balance. Think of an ATM that keeps paying out before it subtracts your first withdrawal. At the time the stolen ETH was worth somewhere between $50 and $60 million, depending on the source.`,
          },
          {
            type: 'p',
            content: `What happened next is one of the most argued-about decisions in crypto. The attacker's funds were stuck in a withdrawal delay, which bought the community time to debate. One side said the rules are the rules, and rewriting history to undo a theft breaks the promise that nobody can change the ledger. The other side said this was an obvious attack on a fragile experiment, and that standing by while a third of the money vanished would sink the whole network. On July 20, 2016, the Ethereum hard fork was implemented, and those who refused to accept a rollback of the blockchain's history kept the original chain, now known as Ethereum Classic. Both chains still exist. I think the honest summary is that Ethereum chose its community over a strict reading of "code is law," and the people who disagreed built something to match their view. Remember the SEC report on The DAO from the ICO chapter? That's the same project.`,
          },
          {
            type: 'p',
            content: `The hack left a mark. For years, DAOs were treated as a cautionary tale. Then DeFi summer arrived, and governance tokens brought them back. When Compound and Uniswap handed users tokens that let them vote, those protocols became DAOs in practice, with treasuries and proposals and votes. The typical setup is two layers. Members signal their preferences in a gasless vote, often on a tool called Snapshot, and then a multi-signature wallet such as Safe, which requires several keyholders to approve, carries out the decision. In April 2024, a single on-chain vote moved $165 million from Uniswap's treasury into a two-year grants program. A group of strangers, a vote, and real money moved.`,
          },
          {
            type: 'p',
            content: `The story that made DAOs a household word, though, was a lot sillier and a lot more human. In November 2021, a rare first printing of the US Constitution was going up for auction at Sotheby's. ConstitutionDAO raised over $47 million through crypto crowdfunding in less than a week. An ad-hoc group of over 17,000 donors pitched in to buy the copy collectively. Strangers on Discord and Twitter had a goal, a wallet and a countdown. They lost. The winning bid was $43.2 million from a hedge fund billionaire. The group had promised refunds if they lost, and they kept that promise. The DAO said it had raised capital, bid at Sotheby's, and when it lost made full refunds available as promised. Even in failure, it did what it said it would do.`,
          },
          {
            type: 'p',
            content: `Now for the hard questions. Does a DAO actually work the way the pitch says? The research is not flattering. A Harvard Business School summary of one study found voter participation hovered around 6.3 percent, far below shareholder voting in public companies, with voting power more concentrated than at traditional firms. Another analysis found the top decile of voters controlling over 76 percent of total voting power. In practice, a small number of large holders, often called whales, can decide most votes.`,
          },
          {
            type: 'p',
            content: `There's a reasonable defense. Small holders have little reason to study every proposal, and plenty of ordinary shareholders skip their ballots too. Many DAOs have responded with delegation, which lets you hand your vote to someone you trust. So the experiment isn't over. But it's fair to say that decentralized in name and decentralized in practice aren't always the same thing.`,
          },
          {
            type: 'p',
            content: `There's also a legal side. In 2021, Wyoming became the first state to let DAOs register as a type of limited liability company. Aimed at crypto collectives, the law recognizes the smart contract as the main governing document. It's an attempt to answer a plain question that The DAO's investors never had an answer to, which is who is responsible when something goes wrong.`,
          },
          {
            type: 'p',
            content: `One last thing about cost. Every vote that happens on Ethereum itself costs gas, and researchers studying DAO governance noted that running votes on a busy chain is surprisingly expensive. That's why so many communities moved their voting off-chain. It's a small example of a big pattern. Every NFT mint, every swap, every vote was competing for the same limited space. That's the problem we turn to next.`,
          },
        ],
      },
      {
        slug: 'scaling-up',
        title: 'Scaling up',
        summary: 'Why blockchains got congested and how L2s fixed it.',
        body: [
          {
            type: 'p',
            content: `Think of a blockchain as a single-lane road where every car has to be checked by every toll booth in the country. That's the cost of having no central authority. Thousands of computers all verify every transaction, and that's what makes the record trustworthy. It's also why the road is narrow. The Bitcoin blockchain can process only around 7 transactions per second. Vitalik Buterin put Ethereum's throughput at around 15 per second in 2020. Visa handles thousands. That gap is the scaling problem.`,
          },
          {
            type: 'p',
            content: `The usual way to describe it is the trilemma, an idea popularized by Vitalik Buterin: a blockchain wants to be secure, scalable and decentralized, and getting all three at once is extremely difficult. Bitcoin leans toward security and decentralization. Some other chains lean toward speed, and Solana, for example, focuses on scalability and security, and its community accepts the cost to decentralization. Neither choice is wrong, and each one is a trade.`,
          },
          {
            type: 'p',
            content: `On Ethereum, the narrow road started to hurt in 2020. After DeFi summer, blocks were consistently about 95 percent full or more, and in March 2021 they averaged 97 to 98 percent full. When a road is full, drivers bid against each other to get through, and that bidding is what gas fees are. In February 2021 the average transaction fee hit a record $17.67, and using some complex DeFi protocols cost more than $1,000. Daily averages went on to peak above $50 that spring. For all of 2021, the average gas fee rose from about $4.09 to $26.89. Remember CryptoKitties, where a fee near a dollar was a crisis? This was the same problem at a far larger scale. A $200 swap that costs $30 is a bad deal, and a $20 mint that costs $50 locks out most of the world.`,
          },
          {
            type: 'p',
            content: `I want to be fair to the other side. High fees weren't a bug in a narrow sense. They meant demand, and some people argued that expensive block space is what pays for security. That's a real argument. It's also true that a network only regular people can afford to use isn't doing the job we set for it back in Chapter 1. Both things were true at once.`,
          },
          {
            type: 'p',
            content: `So how do you add room without breaking the trade? There were a few answers.`,
          },
          {
            type: 'p',
            content: `The first is to make the road bigger, with larger blocks or faster hardware. That works, and it's the path some chains take, but it asks more of the computers verifying everything, and that tends to reduce how many people can run one.`,
          },
          {
            type: 'p',
            content: `The second is to take small payments off the main road. Bitcoin's version is the Lightning Network. Joseph Poon and Thaddeus Dryja published its white paper in February 2015. Picture a bar tab. Two people open a channel by locking funds on the main chain, trade back and forth as often as they like without touching it, and settle the final balance at the end. The beta launched in March 2018. It works well for payments. The tradeoffs are real, though, including liquidity dynamics that make channels tricky to manage.`,
          },
          {
            type: 'p',
            content: `The third is the one that reshaped Ethereum, and it's called a rollup. Imagine a court clerk. Instead of every case going to the national supreme court, thousands are handled locally, and the clerk sends up one compressed record that the high court can check if anyone objects. A rollup does that for transactions. It runs them on a separate network, called layer 2, bundles them up, and posts the compressed data to Ethereum, which acts as the judge. Ethereum keeps the security, and the layer 2 provides the space.`,
          },
          {
            type: 'p',
            content: `In October 2020, Buterin laid out what he called a rollup-centric roadmap for Ethereum. The idea was that Ethereum itself would focus on being the secure base, and rollups would carry the traffic. He estimated that with rollups fully implemented and the planned upgrades, the network could theoretically process 100,000 transactions per second. That's a theoretical ceiling, not a promise, but it was a very different picture from 15.`,
          },
          {
            type: 'p',
            content: `There are two main flavors. Optimistic rollups assume transactions are valid unless someone proves otherwise. Zero-knowledge, or ZK, rollups attach a mathematical proof that each batch is correct. Optimistic rollups can take about a week for withdrawals, while ZK rollups are much faster. So why did the optimistic kind go first? At the time, ZK rollups weren't yet capable of supporting general-purpose EVM computation, so the optimistic variety was the one available.`,
          },
          {
            type: 'p',
            content: `The first big ones arrived in 2021. Arbitrum went live on mainnet for developers in May 2021 and opened publicly on August 31, 2021. The same day, its developer raised $120 million in a Series B. Within two weeks, the total value locked on Arbitrum reached $2.2 billion. Optimism, a rival built on the same basic idea, launched around then too. Early versions had rough edges, including a short outage on Arbitrum in September 2021. But people could finally do DeFi without a fee that cost more than the trade.`,
          },
          {
            type: 'p',
            content: `The biggest step came in March 2024. The Dencun upgrade activated on March 13, 2024. Its headline feature was a new kind of data space called blobs, designed so that rollups could post their data to Ethereum far more cheaply. The effect was dramatic. Starknet's fees fell from over $6 to about $0.04, and other layer 2 networks saw fees drop to a few cents. One caveat matters here. The upgrade primarily focused on reducing layer 2 fees, not fees on the main chain. The cheap road is the new one, and the old one is still pricey when it's busy.`,
          },
          {
            type: 'p',
            content: `None of this ends the debate. There are now many layer 2 networks, which means funds and users are spread across them, and moving between them requires bridges, which are another thing to trust. And in a sign of how fast this field moves, Vitalik Buterin has since noted that layer 2s have decentralized far slower than anticipated while the base layer advanced. The roadmap that looked settled in 2020 is still being rewritten. That's a fair summary of scaling in general. It's an ongoing project, and the road keeps getting widened while people drive on it.`,
          },
          {
            type: 'p',
            content: `There's one more twist. The new roads opened right around the moment traffic fell off. The party of 2021 ended, and the years that followed tested everything we've covered in this part. That's next.`,
          },
        ],
      },
      {
        slug: 'the-long-winter',
        title: 'The long winter',
        summary: 'What survived the crashes and why builders stayed.',
        body: [
          {
            type: 'p',
            content: `Every boom in this book so far ended the same way, and I've pointed at it more than once. Crypto runs in cycles, and the quiet stretch after a crash got its own name, a crypto winter. There's no official definition, since no one declares one, but the pattern is easy to spot. Media interest fades, retail participants leave, and hiring freezes across the industry. The industry has been through a few, and each one taught a different lesson.`,
          },
          {
            type: 'p',
            content: `Start with the one that followed the ICO boom. On December 17, 2017, Bitcoin hit an all-time high of $20,000. By December 2018 it was bottoming out around $3,200. That's a loss of about 84 percent. Regulators were paying attention and the ICO market had been full of fraud, as we saw in Chapter 10. One commentator at the time argued the whole thing was a bust, pointing out that crypto had sucked up $30 billion in ICO money in two years without delivering a user base beyond speculators. It took 36 months for Bitcoin to retest its previous high. There was an earlier winter in 2014 too, tied to the failure of Mt. Gox, the exchange that stopped all withdrawals that February. I'll come back to that one in the next chapter.`,
          },
          {
            type: 'p',
            content: `The big one came after the peak of 2021. On November 10, 2021, the total crypto market capitalization touched $3.1 trillion, with Bitcoin at $69,000 and ETH near $4,900. Then the air went out of the room. Part of it was outside crypto. Rising interest rates, vanishing risk appetite and corporate collapses all weighed on prices. A good chunk of crypto's gain had come from stimulus money looking for somewhere to go, and as that money tightened, risk assets of all kinds fell. Bitcoin's drop even tracked large tech stocks. The bigger damage, though, came from inside the industry.`,
          },
          {
            type: 'p',
            content: `You've already seen the first domino. In May, Terra's stablecoin lost its peg and took a roughly $50 billion ecosystem with it. The next dominoes were lenders. A company called Celsius took customers' deposits and paid them high yields, offering interest rates as high as 18 percent and amassing more than $20 billion in assets. That sounds like DeFi, but it wasn't. It was a company acting like a bank, taking in deposits and lending them out, with none of the transparency of a smart contract. On June 12, Celsius paused customer withdrawals, citing extreme market conditions. In nine days, total crypto market cap fell from $1.3 trillion to under $900 billion.`,
          },
          {
            type: 'p',
            content: `The damage spread through the web of loans. Voyager Digital froze withdrawals on July 1 after a hedge fund called Three Arrows Capital defaulted on a $650 million loan from it, and filed for bankruptcy days later. Celsius itself filed for Chapter 11 on July 13. Three major firms went under in about three weeks. If this sounds like a bank run, that's because it was one, the same dynamic from Chapter 3, just with new names. When everyone asks for their money at once, a lender that has lent it out can't give it back.`,
          },
          {
            type: 'p',
            content: `Then came November. On November 2, CoinDesk reported on the balance sheet of Alameda Research, a trading firm closely tied to the exchange FTX. A big part of it consisted of FTT, a token FTX had created itself. The report noted $3.66 billion worth of unlocked FTT. On November 6, the CEO of rival exchange Binance announced it would sell all of its FTT, and the price dropped sharply. On November 8, FTX stopped allowing customers to take money out. A rescue deal with Binance fell through, and on November 11, FTX and Alameda filed for bankruptcy, and founder Sam Bankman-Fried resigned as CEO. Reports said FTX had lent customer deposits to Alameda to help it meet its liabilities. Criminal charges followed. By year's end, Bitcoin was under $18,000, and the entire crypto market was worth about $850 billion.`,
          },
          {
            type: 'p',
            content: `Here's where I want to be fair, because there are two honest readings. Skeptics say this proves their point. A market with that much leverage, thin oversight and so many promises of easy yield was bound to break, and a total market cap that large was never really backed by $3 trillion of value. One Bloomberg writer made a version of that argument, noting that market cap just multiplies a token's last price by its supply. Defenders say something narrower and still important. Look at what actually failed. It wasn't Bitcoin's network or Ethereum's code. It was Terra, a stablecoin with an unsound design, and Celsius, Voyager and FTX, companies that held other people's money and made decisions behind closed doors. The open protocols kept running through all of it. Both views have evidence behind them.`,
          },
          {
            type: 'p',
            content: `So what was left? Quite a lot. In September, in the middle of the crash, Ethereum completed the Merge, cutting its energy use. Layer 2 networks kept growing, as we saw in the scaling chapter. And builders kept building. According to one developer report, the total number of monthly active Web3 developers rose 5.4 percent to more than 23,300 over the year despite a near 70 percent drop in crypto prices. 2022 also saw 61,127 new Web3 developers, the most ever recorded. The picture got harder the next year. The number of monthly active crypto developers fell 25 percent in 2023, with newcomers down 53 percent, though seasoned builders showed more resilience. That's a sobering number, and it also tells a story. The people who left were mostly the ones who came for prices. The ones who stayed came for the technology.`,
          },
          {
            type: 'p',
            content: `If there's one lesson in this chapter, it's a plain one. Almost every collapse in this part had the same root, which was trusting an intermediary with your coins. An exchange, a lender, a company with a nice yield. Mt. Gox did it in 2014, and FTX did it in 2022. The technology was built so you wouldn't have to do that, and a lot of people did it anyway.`,
          },
          {
            type: 'p',
            content: `Which raises an obvious question. If the trouble keeps coming from places that hold other people's coins, what does it take to hold your own? That's next.`,
          },
        ],
      },
      {
        slug: 'self-custody',
        title: 'Self custody',
        summary: 'Your keys, your coins.',
        body: [
          {
            type: 'p',
            content: `Here's something that trips people up about crypto. Your wallet doesn't actually hold your coins. The coins live on the blockchain, as entries in the shared ledger. What the wallet holds is a key, a long secret number that proves you're allowed to move what's assigned to your address. Anyone with access to your private key can access the funds in that account, no matter who they are. Think of a safe deposit box with one key that can't be duplicated or replaced. If you hold it, you hold the contents. If somebody else holds it, you're relying on them.`,
          },
          {
            type: 'p',
            content: `That's the whole idea behind self custody. It's the thing the earliest chapters promised, money that doesn't need a bank, and it comes with a catch. If you're the bank, nobody else is responsible when something goes wrong.`,
          },
          {
            type: 'p',
            content: `The lesson got its first big public test in 2014. Mt. Gox, the exchange from the early days, handled over 70 percent of all Bitcoin transactions worldwide by early 2014. On February 7, 2014, it stopped all bitcoin withdrawals, claiming an increase in withdrawals was creating technical problems. Two and a half weeks later the website went offline. It filed for bankruptcy on February 28, 2014, unable to account for some 850,000 bitcoins. That was approximately 7 percent of all bitcoins at the time. The cause is still argued about. Some observers accused the company of fraud, while other commentators said it had the best intentions but was just poorly managed. About 200,000 of the missing coins turned up later in an old wallet. The customers who had trusted it with their coins mostly didn't get them back.`,
          },
          {
            type: 'p',
            content: `Out of that came a slogan. "Not your keys, not your coins" crystallized across Andreas Antonopoulos's speaking and teaching between roughly 2014 and 2016. After the Bitfinex hack in August 2016, he repeated the call, saying he wanted simple users not to leave money on custodial exchanges. I want to be careful about where exactly the phrase started, since accounts differ on the date and place, but the idea is easy to state. If an exchange holds your keys, what you own is a promise from the exchange. Then came Celsius and FTX, which we covered in the last chapter, and the slogan stopped sounding like an opinion.`,
          },
          {
            type: 'p',
            content: `So how do you hold your own keys safely? The first answer was hardware. On July 29, 2014, the Trezor Model One launched, introducing the hardware wallet to the world. Its design pattern, offline key storage, recovery seed backups and on-device confirmation before signing, now shows up across much of the hardware wallet market. Picture a calculator that does one job. Your computer asks it to approve a payment, you check the details on its own little screen, and you press a button. The key never leaves the device, so even a computer full of malware can't take it.`,
          },
          {
            type: 'p',
            content: `The second answer was the seed phrase. Remember how awkward it used to be to back up a wallet? Before mnemonic standards became widespread, wallet backup involved private keys, wallet files, or other implementation-specific formats. BIP39 was introduced in 2013 by Marek Palatinus, Pavol Rusnak, Aaron Voisine and Sean Bowe to standardize a way to turn a wallet's secret into words. The result is a string of 12 to 24 English words, each drawn from a fixed list of 2,048 terms. That phrase can rebuild every address your wallet has ever made, on any compatible wallet. It's the master key, written in plain language.`,
          },
          {
            type: 'p',
            content: `And that's both the genius and the danger. Whoever has the words has the money. No legitimate support team will ever ask for your seed phrase, and anyone who has it can move your crypto. A website, a chat message or a "verification" form asking you to type it in is a scam. A huge share of crypto theft comes down to this single mistake.`,
          },
          {
            type: 'p',
            content: `The other danger is losing the words yourself, and the numbers here are sobering, though estimates vary. Chainalysis estimated in 2017 that between 2.78 million and 3.79 million bitcoins were already gone for good. A later estimate put it near 3.7 million, about 20 percent of the supply then in circulation. Other analysts give higher or lower numbers, so treat all of them as rough. The stories behind them are what stick. Programmer Stefan Thomas had only two password guesses left on an encrypted drive holding the keys to 7,002 bitcoin. James Howells's hard drive went into a Welsh landfill in 2013 carrying around 7,500 bitcoin. The numbers differ by source, from 7,500 to 8,000. And when the founder of a Canadian exchange died, he took with him the private keys to around $190 million worth of crypto.`,
          },
          {
            type: 'p',
            content: `This is where the debate gets interesting, and I think both sides are right about something. The self-custody camp points out that every big exchange collapse hurt people who trusted a middleman. The other camp argues that "not your keys, not your coins" is a poor rule for ordinary people. One writer called it a disaster for adoption, since most people aren't going to be their own bank and a regulated custodian that can reset a password and answer a phone is a real feature. Losing your own keys is permanent, and a failed exchange sometimes pays something back. I'd say it depends on how much you hold, how careful you are, and how much you trust the company in question.`,
          },
          {
            type: 'p',
            content: `The third answer is to change the design, so that a single lost word list isn't the end. In March 2023, the ERC-4337 EntryPoint contract was deployed to Ethereum Mainnet, and it has since facilitated the creation of over 26 million smart wallets. The idea is called account abstraction, and it turns a wallet into a smart contract, which means it can follow rules you set. That can include pre-approved accounts that can authorize a new device if you lose yours, a feature called social recovery, as well as transfer limits. It also lets keys be stored in the security hardware built into a standard smartphone. Remember the multi-signature wallets DAOs use? This brings that kind of protection to individuals. The aim is to keep the ownership and lose the 24-word cliff.`,
          },
          {
            type: 'p',
            content: `That brings us to the end of the build out. In a little over a decade, we went from a single coin to a whole stack, with a way to move money, a way to program it, a way to trade it, a way to collect and vote with it, and a way to hold it. We also watched most of it break at least once. What we've built is still unfinished, and the next part is about who shows up to use it. That's where we go next.`,
          },
        ],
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
