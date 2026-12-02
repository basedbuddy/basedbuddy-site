import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PieceHeader } from '@/components/site/piece-header'

export const metadata: Metadata = {
  title: 'Lexigotchi | Based Buddy',
  description:
    'A word pet game on Base. Think Scrabble meets Wordle. My first look from the beta.',
}

const ascensionCards = [
  'A hit raises its share of earnings and the bounty 1.1x',
  'A miss never harms it',
  "Every miss raises the next try's odds by 10 points",
]

const betaUpdates = [
  'Fresh start on new contracts, Dec 2',
  'Roll several letters at once',
  "Collector's case for your word cards",
]

function Section({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: React.ReactNode
}) {
  return (
    <section aria-labelledby={id} className="border-t border-line py-10 md:py-12">
      <h2
        id={id}
        className="font-mono text-xs tracking-[0.16em] text-brand"
      >
        {label}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function CardList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li
          key={item}
          className="border border-line bg-panel px-5 py-6 text-base leading-relaxed text-pretty text-fg"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/onchain"
        backLabel="Back to Onchain"
        eyebrow={<span className="text-brand">01 / ONCHAIN</span>}
        title="Lexigotchi"
        badge="BETA TESTING"
        summary="A word pet game on Base. Think Scrabble meets Wordle."
      />

      <div className="mt-14 max-w-4xl">
        <Section id="my-take" label="My take">
          <p className="max-w-2xl text-lg leading-relaxed text-fg">
            This is my first time beta testing on Base, and Lexigotchi is a
            great one to start with. It&apos;s Scrabble meets Wordle, but your
            letters are alive, you raise them up, and every word you spell is
            yours alone. I really like it and I&apos;m all in on helping get it
            ready.
          </p>
        </Section>

        <Section id="what-it-is" label="What it is">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            You collect letters that are little living characters, and they
            start out lowercase. Roll them up to UPPERCASE, spell five letter
            words, and every word has exactly one owner. Stake your words and
            wake them each day to stay in the running for the daily jackpot,
            and one word wins it every day.
          </p>
        </Section>

        <Section id="free-to-start" label="Free to start">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Link Farcaster, X, or a Coinbase verified wallet and you get a free
            pack of 5 letters plus 10 free letters every day.
          </p>
        </Section>

        <Section id="earnings-and-the-bounty" label="Earnings and the bounty">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            An all UPPERCASE word earns $WORD every day. On top of that,
            there&apos;s a weekly bounty, and the target changes week to week.
            Last week it was words ending in Y, and this week it&apos;s words
            that start and end with the same letter.
          </p>
        </Section>

        <Section id="ascension" label="Ascension">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Once a letter is UPPERCASE, it can keep climbing. Take JUMBO: every
            letter in it can ascend from UPPERCASE to Gilded.
          </p>
          <div className="mt-6">
            <CardList items={ascensionCards} />
          </div>
        </Section>

        <Section id="leaderboard" label="Leaderboard">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            The leaderboard shows who owns how many words, so there&apos;s
            always someone to chase.
          </p>
        </Section>

        <Section id="around-the-game" label="Around the game">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            There&apos;s a Market where words get listed and sold, a Shop for
            extras, and a Dictionary to browse every word. New themed sets add
            more words over time.
          </p>
        </Section>

        <Section id="things-to-know" label="Things to know">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            The $WORD token is live on mainnet, but the game in beta runs on
            Base Sepolia with test tokens that have no value.
          </p>
        </Section>

        <Section id="latest-from-the-beta" label="Latest from the beta">
          <CardList items={betaUpdates} />
        </Section>

        <div className="flex flex-col gap-5 border-t border-line pt-10 md:flex-row md:items-center md:justify-between md:pt-12">
          <p className="text-lg font-bold tracking-[-0.02em] text-fg">
            Try it yourself
          </p>
          <a
            href="https://lexigotchi.fun"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand focus-visible:text-brand"
          >
            lexigotchi.fun
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </article>
  )
}
