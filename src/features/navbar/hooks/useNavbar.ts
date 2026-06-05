import { useState } from 'react'
import { useScrolled } from '@/shared/hooks/useScrolled'

export const NAV_LINKS = ['Work', 'About', 'Skills', 'Contact'] as const
export type NavLink = typeof NAV_LINKS[number]

export function useNavbar() {
  const scrolled = useScrolled(80)
  const [activeLink, setActiveLink] = useState<NavLink | null>(null)

  return {
    scrolled,
    activeLink,
    setActiveLink,
    navLinks: NAV_LINKS,
  }
}
