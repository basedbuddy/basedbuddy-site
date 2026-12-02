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
