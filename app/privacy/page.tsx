import type { Metadata } from 'next'
import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy | Based Buddy',
  description:
    'What data basedbuddy.dev collects when you play Base IQ, how it is used, and how to have it deleted.',
}

const sections: LegalSection[] = [
  {
    title: 'What I collect',
    body: (
      <p>
        When you sign in with X, I receive your X handle, display name, profile
        picture and email address. I also store your game scores, round times
        and the date you played.
      </p>
    ),
  },
  {
    title: 'How I use it',
    body: (
      <p>
        I only use it to run Base IQ, show the leaderboard and score cards, and
        prevent cheating. I do not sell your data, I do not use it for
        advertising, and I will not message you.
      </p>
    ),
  },
  {
    title: 'Where it is stored',
    body: (
      <p>
        Everything lives in a Supabase database. Your X handle, profile picture
        and scores are public on the leaderboard. Your email address is never
        shown publicly.
      </p>
    ),
  },
  {
    title: 'Third parties',
    body: (
      <p>
        I rely on X for sign in, Supabase for the database and login, and
        Vercel for hosting. Each of them handles data under its own policies.
      </p>
    ),
  },
  {
    title: 'Cookies',
    body: <p>I only use the cookies needed to keep you signed in.</p>,
  },
  {
    title: 'Future wallet features',
    body: (
      <p>
        Some future features on this site may ask you to connect a crypto
        wallet. If that happens, I will only see your public wallet address and
        your public onchain activity, never your private keys or seed phrase.
        Keep in mind that onchain transactions are public and cannot be undone.
        I will update this policy before any wallet feature goes live.
      </p>
    ),
  },
  {
    title: 'Your choices',
    body: (
      <p>
        You can revoke Base IQ&apos;s access at any time in your X account
        settings. You can also ask me to delete your data and scores by
        emailing <ContactEmail />.
      </p>
    ),
  },
  {
    title: 'Contact',
    body: (
      <p>
        Questions about your data? Reach me at <ContactEmail />.
      </p>
    ),
  },
]

export default function Page() {
  return <LegalPage title="Privacy Policy" sections={sections} />
}
