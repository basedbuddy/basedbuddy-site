import type { Metadata } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { PieceHeader } from '@/components/site/piece-header'
import { CopyContract } from '@/components/site/copy-contract'

export const metadata: Metadata = {
  title: 'Gifted Stock | Based Buddy',
  description:
    'Onchain stocks, mystery boxes and campaigns on Base. Open a box, land a company.',
}

const BOX_CONTRACT = '0xD97aa2D0BcEe6a5461552E50bF5f1fd12a72B0C5'

const boxCards = [
  'Normal box, $0.10',
  'Premium box, $1.00',
  '$BOX box, pays in $BOX',
]

const xpCards = [
  'Daily tasks reset at 00:00 UTC',
  'Quests are one time goals',
  'Weekly epoch shares an XP pool, claim within 7 days',
]

const campaignRules = [
  'Raffle: one free signature, winners drawn after it ends, claim within 30 days',
  'First come, first served: your claim is your entry, boxes land right away',
  'Some tasks count after 10 seconds on the page, wait 30 seconds and check again if a check comes back short',
]

const telegramSteps = [
  '1. In Settings on Gifted Stock, open connections, press Connect Telegram, then Open Telegram, press Start in the bot and press Connect.',
  '2. Open the Telegram bot tab, press Add to a group, pick your group and let Telegram make @giftedstock_bot an admin. Then press the refresh icon.',
  '3. Press the wallet icon at the end of the tabs and choose Create bot wallet.',
  '4. Top it up with USDC to spend and a little ETH for gas. Type / in your group to see the commands.',
]

const discordSteps = [
  '1. In Settings, open connections and press Connect Discord, then Authorize.',
  '2. Open the Discord bot tab, press Add to a server, pick your server and press the refresh icon.',
  '3. Press the wallet icon and Create bot wallet. If you already have a Telegram bot wallet, it is the same wallet.',
  '4. Top it up with USDC and a little ETH for gas. Type / in your server to see the commands. Server tools include an opt in role, X posts, XP roles, bot admins, Pause and Remove bot.',
]

const links = [
  {
    label: 'Docs',
    text: 'docs.giftedstock.com',
    href: 'https://docs.giftedstock.com',
  },
  {
    label: 'Gifted Stock on X',
    text: '@giftedstock',
    href: 'https://x.com/giftedstock',
  },
  {
    label: 'The dev on X',
    text: '@alitiknazoglu',
    href: 'https://x.com/alitiknazoglu',
  },
  {
    label: 'Telegram',
    text: 'giftedstock_official',
    href: 'https://t.me/giftedstock_official',
  },
  {
    label: 'Announcements',
    text: 'giftedstock_announcement',
    href: 'https://t.me/giftedstock_announcement',
  },
  {
    label: 'GitHub',
    text: 'giftedstock-skill',
    href: 'https://github.com/alitiknazoglu/giftedstock-skill',
  },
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

function StepList({ steps }: { steps: string[] }) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      {steps.map((step) => (
        <p key={step} className="text-lg leading-relaxed text-dim">
          {step}
        </p>
      ))}
    </div>
  )
}

function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-2 font-mono text-xs tracking-[0.1em] text-dim transition-colors hover:text-brand focus-visible:text-brand"
    >
      {children}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  )
}

export default function Page() {
  return (
    <article className="px-6 pb-16 pt-10 md:px-10 md:pb-24 md:pt-14">
      <PieceHeader
        backHref="/onchain"
        backLabel="Back to Onchain"
        eyebrow={<span className="text-brand">01 / ONCHAIN</span>}
        title="Gifted Stock"
        badge="LIVE"
        summary="Onchain stocks, mystery boxes and campaigns on Base. Open a box, land a company."
      />

      <div className="mt-14 max-w-4xl">
        <Section id="my-take" label="My take">
          <p className="max-w-2xl text-lg leading-relaxed text-fg">
            I have been opening boxes, working the daily tasks and chasing the
            leaderboard, and it is a fun way to get tokenized stocks into my
            own wallet. The daily loop is simple: check in, open a box, see
            which company you land. Some boxes pay more than they cost and some
            pay less, and that is the game.
          </p>
        </Section>

        <Section id="what-it-is" label="What it is">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Gifted Stock is a platform for distributing onchain equities, which
            are tokenized stocks, on Base and Robinhood Chain. You open mystery
            boxes, send gifts, join community campaigns and earn XP along the
            way. Your winnings go straight to your own wallet. Gifted Stock
            never holds them.
          </p>
        </Section>

        <Section id="mystery-boxes" label="Mystery boxes">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Each box holds a random amount of one real company&apos;s stock, up
            to $25 in value. Open it from your profile, keep it sealed, or send
            it to someone.
          </p>
          <div className="mt-6">
            <CardList items={boxCards} />
          </div>
        </Section>

        <Section id="gift-boxes-and-baskets" label="Gift boxes and baskets">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Fill a custom box with tokenized stocks or tokens and send it to a
            person, share a claim link, or make a random prize link. Pay with
            USDC or ETH. Or build a basket of up to 20 stocks and tokens that
            others can buy, and earn 1% of every box someone else buys. Both
            are Base only.
          </p>
        </Section>

        <Section id="swap" label="Swap">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            The Swap tab lets you buy and sell stocks with USDC, USDG or ETH,
            and bridge between Base, Robinhood Chain, Ethereum and BNB Chain.
          </p>
        </Section>

        <Section id="rewards-and-xp" label="Rewards and XP">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            You earn XP for buying boxes, trading onchain equities, sending
            gifts and joining campaigns. XP stays with your wallet, and Base
            and Robinhood Chain activity count together. XP converts into boxes
            as a seasonal reward. The conversion ratio has not been disclosed.
          </p>
          <div className="mt-6">
            <CardList items={xpCards} />
          </div>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dim">
            The leaderboard ranks every wallet by XP, so there is always
            someone to chase.
          </p>
        </Section>

        <Section id="campaigns" label="Campaigns">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Projects use campaigns to reward their communities with sealed
            mystery boxes for completing tasks. Open a campaign from the
            Campaigns page or a private link, connect your wallet and work
            through the tasks. Most campaigns need a verified wallet.
          </p>
          <div className="mt-6">
            <CardList items={campaignRules} />
          </div>
        </Section>

        <Section id="telegram" label="Bring it to your Telegram">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Gifted Stock has a bot so communities can send boxes to their
            members. It can send mystery and gift boxes, post gift links and
            drops only members can claim, make baskets and trade stock tokens.
            You need a verified wallet, USDC and a little ETH on Base for the
            bot wallet, and admin rights in your group.
          </p>
          <div className="mt-6">
            <StepList steps={telegramSteps} />
          </div>
        </Section>

        <Section id="discord" label="Bring it to your Discord">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            The Discord bot does the same job. You need the Manage Server
            permission.
          </p>
          <div className="mt-6">
            <StepList steps={discordSteps} />
          </div>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-dim/70">
            One bot wallet pays for all your groups, and only the account
            connected to your wallet can use it.
          </p>
        </Section>

        <Section id="box-token" label="$BOX">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            $BOX is live on Base.
          </p>
          <div className="mt-6 flex max-w-2xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <CopyContract address={BOX_CONTRACT} />
            <ExternalLink href={`https://basescan.org/token/${BOX_CONTRACT}`}>
              Basescan
            </ExternalLink>
          </div>
        </Section>

        <Section id="things-to-know" label="Things to know">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Gifted Stock states that tokenized stocks and stock tokens are not
            offered to US persons or some other countries, and that trading is
            closed to visitors in the US. Check your eligibility where you
            live. Prizes are random, and nothing on their site is investment
            advice.
          </p>
        </Section>

        <Section id="current-campaigns" label="Current campaigns">
          <p className="max-w-2xl text-lg leading-relaxed text-dim">
            Campaigns change all the time. I post every new one as it drops, so
            follow my announcement channel for the current list.
          </p>
          <div className="mt-6">
            <ExternalLink href="https://t.me/giftedstock_announcement">
              Gifted Stock Announcements
            </ExternalLink>
          </div>
        </Section>

        <Section id="find-them" label="Find them">
          <ul className="flex max-w-2xl flex-col gap-4">
            {links.map((link) => (
              <li
                key={link.href}
                className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-5"
              >
                <span className="text-base text-fg">{link.label}</span>
                <ExternalLink href={link.href}>{link.text}</ExternalLink>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-2xl text-sm leading-relaxed text-dim/70">
            Last checked Dec 14, 2026. Details change, so check the docs for
            the latest.
          </p>
        </Section>

        <div className="flex flex-col gap-5 border-t border-line pt-10 md:flex-row md:items-center md:justify-between md:pt-12">
          <p className="text-lg font-bold tracking-[-0.02em] text-fg">
            Try it yourself
          </p>
          <ExternalLink href="https://giftedstock.com">
            giftedstock.com
          </ExternalLink>
        </div>
      </div>
    </article>
  )
}
