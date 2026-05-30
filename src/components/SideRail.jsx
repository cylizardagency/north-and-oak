import React from 'react'

export default function SideRail() {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden sm:flex flex-col items-center gap-4 pointer-events-none">
      <span className="text-sm">N.</span>
      <span className="rail-label text-[10px] text-[var(--color-muted)]">
        NORTH &amp; OAK · EST 2009
      </span>
    </div>
  )
}
