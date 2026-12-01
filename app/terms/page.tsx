import type { Metadata } from 'next'
import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Terms of Service | Based Buddy',
  description:
    'The simple ground rules for using basedbuddy.dev and playing games like Base IQ.',
}

const sections: LegalSection[] = [
  {
    title: 'What this is',
    body: (
      <p>
        basedbuddy.dev is my personal site, and I run it as Based Buddy. Games
        like Base IQ are free to play, and they are here for fun.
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
    title: 'Leaderboard',
    body: (
      <p>
        When you play, your X handle, profile picture and scores are shown
        publicly on the leaderboard and on shareable score cards.
      </p>
    ),
  },
  {
    title: 'No prizes or guarantees',
    body: (
      <p>
        Base IQ scores have no cash value. The game and the site are provided
        as is. They may change or go offline at any time, and I make no
        promises about uptime.
      </p>
    ),
  },
  {
    title: 'Not financial advice',
    body: (
      <p>
        Nothing on this site is financial advice. The quiz content about Base
        is for fun and education.
      </p>
    ),
  },
  {
    title: 'Wallets and onchain features',
    body: (
      <p>
        If I add a feature that involves a wallet or onchain transactions, you
        use it at your own risk. You are responsible for your own wallet and
        your own transactions.
      </p>
    ),
  },
  {
    title: 'Changes and contact',
    body: (
      <p>
        I may update these terms from time to time, and if you keep using the
        site, that means you accept them. Questions? Reach me at{' '}
        <ContactEmail />.
      </p>
    ),
  },
]

export default function Page() {
  return <LegalPage title="Terms of Service" sections={sections} />
}
