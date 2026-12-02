import type { Metadata } from 'next'
import {
  ContactEmail,
  LegalPage,
  type LegalSection,
} from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Privacy Policy | Based Buddy',
  description:
    'What data basedbuddy.dev collects when you play games or use tools like Base IQ and Base Wrapped, how it is used, and how to have it deleted.',
}

function Paragraphs({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-4">{children}</div>
}

const sections: LegalSection[] = [
  {
    title: 'What this covers',
    body: (
      <p>
        This policy covers basedbuddy.dev and everything on it, including Base
        IQ, Base Wrapped and any other games, tools or features I add. I run the
        site as Based Buddy, and I try to collect as little as I can.
      </p>
    ),
  },
  {
    title: 'What I collect',
    body: (
      <Paragraphs>
        <p>
          If you sign in with X, I receive your X handle, display name, profile
          picture and email address. I also store your game scores, tiers,
          round times and the dates you played.
        </p>
        <p>
          If you use Base Wrapped, you do not need to sign in or connect a
          wallet. I only receive the wallet address you type or paste in.
        </p>
        <p>
          When you visit the site, my hosting provider receives basic request
          information such as your IP address, browser type, the page you asked
          for and the time. I also use page view statistics that do not use
          cookies and do not follow you across other sites.
        </p>
        <p>
          If you email me, I keep your email address and your message so I can
          reply.
        </p>
      </Paragraphs>
    ),
  },
  {
    title: 'Base Wrapped and public onchain data',
    body: (
      <Paragraphs>
        <p>
          Wallet addresses and onchain transactions are public by nature. When
          you enter a wallet address, I look up its public activity on Base
          through a data provider and work out stats such as transaction
          counts, active days, streaks and the apps it used.
        </p>
        <p>
          To save on lookups, I keep the wallet address and those stats in my
          database for a limited time. I also keep a hashed version of your IP
          address, not the address itself, to limit how often lookups can be
          made. The card for a wallet is public, so anyone who has its link can
          see it. I do not link a wallet address to a person or to an X account,
          and I do not try to.
        </p>
      </Paragraphs>
    ),
  },
  {
    title: 'How I use it',
    body: (
      <p>
        I use your information to run the games and tools, show the leaderboard
        and cards, prevent cheating and abuse, keep the site working and secure,
        understand how many people use it, and reply when you contact me. I do
        not sell your data, I do not use it for advertising, and I will not
        message you.
      </p>
    ),
  },
  {
    title: 'What is public',
    body: (
      <p>
        If you play Base IQ, your X handle, profile picture and scores are
        public on the leaderboard and on shareable score cards. Base Wrapped
        cards for a wallet are public to anyone with the link. Your email
        address is never shown publicly.
      </p>
    ),
  },
  {
    title: 'Where it is stored and how long I keep it',
    body: (
      <p>
        Data is stored in a Supabase database and served through Vercel. I keep
        game accounts and scores until you ask me to delete them. Cached wallet
        lookups and the records used to limit lookups are kept only as long as
        they are useful, and I may delete them at any time. Hosting and
        analytics providers keep their own logs under their own policies.
      </p>
    ),
  },
  {
    title: 'Third parties',
    body: (
      <Paragraphs>
        <p>
          I rely on X for sign in, Supabase for the database and login, Alchemy
          for public Base data in Base Wrapped, and Vercel for hosting and page
          view statistics. Each of them handles data under its own policies.
        </p>
        <p>
          If I add another service for a future feature, I will name it here.
          Links on this site lead to other sites, and I am not responsible for
          how they handle your data.
        </p>
      </Paragraphs>
    ),
  },
  {
    title: 'Cookies and similar technology',
    body: (
      <p>
        I use only the cookies and browser storage needed to keep you signed in
        and the site working. I do not use advertising cookies or sell data to
        advertisers. Page view statistics are collected without cookies.
      </p>
    ),
  },
  {
    title: 'Wallets, agents and future features',
    body: (
      <Paragraphs>
        <p>
          Some features I add later may ask you to connect a crypto wallet, use
          AI agents, or collect new kinds of information. If a feature collects
          anything beyond what is described here, I will explain it on that
          feature before you use it and update this policy.
        </p>
        <p>
          If you connect a wallet, I will only see your public wallet address
          and your public onchain activity, never your private keys or seed
          phrase. Onchain transactions are public and cannot be undone.
        </p>
      </Paragraphs>
    ),
  },
  {
    title: 'Your choices',
    body: (
      <Paragraphs>
        <p>
          You can revoke Base IQ&apos;s access at any time in your X account
          settings. You can ask me to delete your account data and scores, or to
          remove a wallet address from the Base Wrapped cache, by emailing{' '}
          <ContactEmail />.
        </p>
        <p>
          You can also ask me what data I hold about you, ask me to correct it,
          or ask me to stop using it. I handle these requests no matter where
          you live.
        </p>
      </Paragraphs>
    ),
  },
  {
    title: 'Children',
    body: (
      <p>
        This site is not meant for children under 13, and I do not knowingly
        collect information from them. If you think a child has given me
        information, email me and I will delete it.
      </p>
    ),
  },
  {
    title: 'Security',
    body: (
      <p>
        I take reasonable steps to protect the data I hold, but no system is
        perfectly secure. I will never ask you for your private keys, seed
        phrase or passwords. Anyone who does, even if they say they are me, is
        not me.
      </p>
    ),
  },
  {
    title: 'Changes',
    body: (
      <p>
        I may update this policy as the site grows. When I do, I will change the
        date at the top. If you keep using the site after a change, that means
        you accept the updated policy.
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
