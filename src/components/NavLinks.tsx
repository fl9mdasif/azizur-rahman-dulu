'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import type { NavItem } from '@/lib/nav'

export const isCurrent = (path: string, href: string) => path === href || path.startsWith(`${href}/`)

/** The section menu on wide screens. The current section carries the red file mark. */
export function NavLinks({ items }: { items: NavItem[] }) {
  const path = usePathname()
  return (
    <ul className="flex flex-wrap gap-x-7">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            aria-current={isCurrent(path, item.href) ? 'page' : undefined}
            className="nav-link inline-flex min-h-12 items-center"
          >
            {item.text}
          </Link>
        </li>
      ))}
    </ul>
  )
}
