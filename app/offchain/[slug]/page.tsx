import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { PostLayout } from '@/components/site/post-layout'
import { offchainItems } from '@/lib/site-content'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return offchainItems.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const item = offchainItems.find((entry) => entry.slug === slug)
  if (!item) return {}
  return {
    title: `${item.title} | Based Buddy`,
    description: item.description,
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  const item = offchainItems.find((entry) => entry.slug === slug)
  if (!item) notFound()

  return (
    <PostLayout
      backHref="/offchain"
      backLabel="Back to Offchain"
      meta={item.tag}
      title={item.title}
      body={item.body}
    />
  )
}
