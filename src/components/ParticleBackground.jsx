import React from 'react'

const ParticleBackground = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(41,216,255,0.2),transparent_36%),radial-gradient(circle_at_84%_10%,rgba(255,209,102,0.16),transparent_28%),radial-gradient(circle_at_52%_84%,rgba(89,245,217,0.12),transparent_34%)]" />
      <div className="absolute -left-20 top-16 h-64 w-64 animate-pulse rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute -right-16 top-40 h-72 w-72 animate-pulse rounded-full bg-amber-300/10 blur-3xl" />
    </div>
  )
}

export default ParticleBackground
