import type { ReactNode } from 'react'

/** Next.js mounts this again on every page change, which plays the short entrance. */
export default function PageTransition({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>
}
