import type { Metadata } from 'next'
import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Terms of Service | Based Buddy',
  description:
    'The simple ground rules for using basedbuddy.dev and its games and tools like Base IQ and Base Wrapped.',
}

const sections: LegalSection[] = [
  {
    title: 'What this is',
    body: (
      <p>
        basedbuddy.dev is my personal site, and I run it as Based Buddy. The
        games and tools here, like Base IQ and Base Wrapped, are free to use and
        are here for fun. By using the site, you agree to these terms.
      </p>
    ),
  },
  {
    title: 'An independent project',
    body: (
      <p>
        Based Buddy is an independent community project. It is not affiliated
        with, endorsed by or sponsored by Coinbase, Base, X or any app or
        protocol mentioned on the site. Names and logos belong to their owners.
      </p>
    ),
  },
  {
    title: 'Your account',
    body: (
      <p>
        Base IQ uses Sign in with X, and you are responsible for your own X
        account. Please do not cheat, use bots or scripts to play, or try to
        break the game or the leaderboard. If you do, I can remove your scores
        or block your account.
      </p>
    ),
  },
  {
    title: 'Using the site fairly',
    body: (
      <p>
        Please use the site the way it is meant to be used. Do not scrape it,
        send automated or excessive requests, try to get around rate limits,
        attack or probe the site, or use it for anything unlawful or to harass
        anyone. I can block access to anyone who does.
      </p>
    ),
  },
  {
    title: 'Leaderboard and shared content',
    body: (
      <p>
        When you play, your X handle, profile picture and scores are shown
        publicly on the leaderboard and on shareable score cards, and you allow
        me to display them. Base Wrapped cards are public to anyone with the
        link, so only look up and share wallets in good faith. You are welcome
        to share your own cards anywhere.
      </p>
    ),
  },
  {
    title: 'Base Wrapped and onchain data',
    body: (
      <p>
        Base Wrapped uses public onchain data from a third party provider. It
        can be incomplete, delayed, capped to the most recent transactions, or
        wrong. Stats, tiers, app names and characters are for fun only. They are
        not a measure of value, reputation or skill, and they do not make you
        eligible for any reward, airdrop or benefit.
      </p>
    ),
  },
  {
    title: 'No prizes or guarantees',
    body: (
      <p>
        Scores, tiers and cards have no cash value. The games, tools and site
        are provided as is. They may change, break or go offline at any time,
        and I make no promises about uptime or accuracy.
      </p>
    ),
  },
  {
    title: 'Not financial advice',
    body: (
      <p>
        Nothing on this site is financial, investment, tax or legal advice. Quiz
        content, wallet stats and anything else here is for fun and education
        only, and I am not an advisor.
      </p>
    ),
  },
  {
    title: 'Wallets and onchain features',
    body: (
      <p>
        If I add a feature that involves a wallet, AI agents or onchain
        transactions, you use it at your own risk. You are responsible for your
        own wallet, your own keys and your own transactions, and onchain actions
        usually cannot be undone.
      </p>
    ),
  },
  {
    title: 'Third party links and services',
    body: (
      <p>
        The site links to and relies on other services, such as X, Supabase,
        Alchemy and Vercel. I do not control them and I am not responsible for
        what they do or for their policies.
      </p>
    ),
  },
  {
    title: 'Ownership',
    body: (
      <p>
        The site, its design, code, characters and content belong to me, except
        for names, logos and content that belong to others. You keep ownership
        of anything that is yours.
      </p>
    ),
  },
  {
    title: 'Changes and ending access',
    body: (
      <p>
        I may change, pause or end any part of the site, and I may remove scores
        or block accounts at any time.
      </p>
    ),
  },
  {
    title: 'Limits of liability',
    body: (
      <p>
        To the extent the law allows, I am not liable for any loss or damage
        that comes from using the site, including losses connected to wallets,
        tokens, trades or decisions you make based on what you see here.
      </p>
    ),
  },
  {
    title: 'Changes to these terms and contact',
    body: (
      <p>
        I may update these terms from time to time. If you keep using the site
        after a change, that means you accept them. Questions? Reach me at{' '}
        <ContactEmail />.
      </p>
    ),
  },
]

export default function Page() {
  return <LegalPage title="Terms of Service" sections={sections} />
}
