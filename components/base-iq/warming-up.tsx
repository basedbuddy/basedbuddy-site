export function WarmingUp() {
  return (
    <div role="status" className="mt-10 border border-line bg-panel p-6 md:p-10">
      <p className="font-mono text-xs tracking-[0.16em] text-brand">STAND BY</p>
      <p className="mt-4 text-3xl font-bold leading-tight tracking-[-0.03em] text-fg md:text-4xl">
        Base IQ is warming up 🟦
      </p>
      <p className="mt-3 max-w-md text-lg leading-relaxed text-dim">
        The questions are loading onchain energy. Check back in a bit.
      </p>
    </div>
  )
}
