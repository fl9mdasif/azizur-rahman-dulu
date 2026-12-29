import type { Section } from './content'
import type { Dictionary, Locale } from './i18n'

export type NavItem = { href: string; text: string }

export const navItems = (sections: Section[], locale: Locale, t: Dictionary): NavItem[] =>
  sections.map((section) => ({ href: `/${locale}/${section}`, text: t.nav[section] }))
