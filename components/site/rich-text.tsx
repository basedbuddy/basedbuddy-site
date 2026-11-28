import type { Block, Inline, RichText } from '@/lib/site-content'

function InlineNode({ node }: { node: Inline }) {
  if (typeof node === 'string') return <>{node}</>

  const external = /^https?:\/\//.test(node.href)
  return (
    <a
      href={node.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="text-brand underline decoration-brand/40 underline-offset-4 transition-colors hover:decoration-brand"
    >
      {node.text}
    </a>
  )
}

function Rich({ content }: { content: RichText }) {
  if (typeof content === 'string') return <>{content}</>
  return (
    <>
      {content.map((node, i) => (
        <InlineNode key={i} node={node} />
      ))}
    </>
  )
}

function BlockNode({ block }: { block: Block }) {
  switch (block.type) {
    case 'h2':
      return (
        <h2 className="mt-12 text-2xl font-bold leading-tight tracking-[-0.03em] text-fg first:mt-0 md:text-3xl">
          {block.content}
        </h2>
      )
    case 'list':
      return (
        <ul className="space-y-3">
          {block.items.map((item, j) => (
            <li key={j} className="relative pl-6">
              <span
                aria-hidden="true"
                className="absolute left-0 top-[0.8em] size-1.5 bg-brand"
              />
              <Rich content={item} />
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="border-l border-brand py-1 pl-6 text-fg">
          <Rich content={block.content} />
        </blockquote>
      )
    default:
      return (
        <p>
          <Rich content={block.content} />
        </p>
      )
  }
}

export function Body({ blocks }: { blocks: Block[] }) {
  return (
    <div className="max-w-[65ch] space-y-6 text-lg leading-[1.75] text-fg md:text-xl md:leading-[1.75]">
      {blocks.map((block, i) => (
        <BlockNode key={i} block={block} />
      ))}
    </div>
  )
}
