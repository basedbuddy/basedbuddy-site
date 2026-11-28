export function PieceTag({ type }: { type: 'article' | 'book' }) {
  return (
    <span className="inline-block border border-line px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
      {type}
    </span>
  )
}
