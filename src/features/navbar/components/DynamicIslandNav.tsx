import { useState, useEffect } from 'react'
import { useNavbar, NavLink } from '../hooks/useNavbar'
import { FONTS, GRADIENTS } from '@/shared/constants/theme'

function useBreakpoint() {
  const [width, setWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1024
  )
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth)
    window.addEventListener('resize', handler)
    return () => window.removeEventListener('resize', handler)
  }, [])
  return {
    isMobile: width < 640,
    isTablet: width >= 640 && width < 1024,
    isDesktop: width >= 1024,
  }
}

export function DynamicIslandNav() {
  const { scrolled, activeLink, setActiveLink, navLinks } = useNavbar()
  const { isMobile, isTablet } = useBreakpoint()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        padding: scrolled ? '16px 0' : isMobile ? '16px 0' : '28px 0',
        transition: 'padding 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          background: scrolled || isMobile ? 'rgba(10,10,10,0.85)' : 'transparent',
          backdropFilter: scrolled || isMobile ? 'blur(24px) saturate(200%)' : 'none',
          border: scrolled || isMobile ? '1px solid rgba(255,255,255,0.08)' : 'none',
          borderRadius: scrolled || isMobile ? '9999px' : '0',
          padding: isMobile
            ? '10px 20px'
            : isTablet
            ? scrolled ? '10px 22px' : '0 32px'
            : scrolled ? '10px 28px' : '0 40px',
          display: 'flex',
          alignItems: 'center',
          gap: isMobile ? '0' : isTablet ? (scrolled ? '24px' : '36px') : scrolled ? '32px' : '48px',
          transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          boxShadow:
            scrolled || isMobile
              ? '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)'
              : 'none',
          width: isMobile
            ? 'calc(100% - 32px)'
            : isTablet
            ? scrolled ? 'auto' : 'calc(100% - 48px)'
            : scrolled ? 'auto' : '100%',
          maxWidth: isMobile
            ? '480px'
            : isTablet
            ? scrolled ? '520px' : '900px'
            : scrolled ? '600px' : '1200px',
          justifyContent: 'space-between',
        }}
      >
        <Logo scrolled={scrolled} isMobile={isMobile} />

        {isMobile ? (
          <>
            <MobileMenuButton open={menuOpen} onToggle={() => setMenuOpen((v) => !v)} />
            {menuOpen && (
              <MobileDropdown
                links={navLinks}
                activeLink={activeLink}
                onHover={setActiveLink}
                onClose={() => setMenuOpen(false)}
              />
            )}
          </>
        ) : (
          <>
            <NavLinks
              links={navLinks}
              activeLink={activeLink}
              scrolled={scrolled}
              onHover={setActiveLink}
              isTablet={isTablet}
            />
            <HireButton scrolled={scrolled} isMobile={false} isTablet={isTablet} />
          </>
        )}
      </div>
    </nav>
  )
}

function Logo({ scrolled, isMobile }: { scrolled: boolean; isMobile: boolean }) {
  return (
    <span
      style={{
        fontFamily: FONTS.body,
        fontWeight: 700,
        fontSize: isMobile ? '14px' : scrolled ? '15px' : '18px',
        letterSpacing: '0.04em',
        background: GRADIENTS.hero,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        whiteSpace: 'nowrap',
        transition: 'font-size 0.4s ease',
      }}
    >
      IQBAL.DEV
    </span>
  )
}

function MobileMenuButton({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      onClick={onToggle}
      aria-label={open ? 'Close menu' : 'Open menu'}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
        padding: '4px',
      }}
    >
      {open ? (
        <>
          <span style={{ display: 'block', width: '20px', height: '2px', background: 'rgba(255,255,255,0.8)', transform: 'translateY(3.5px) rotate(45deg)', transition: 'all 0.25s ease' }} />
          <span style={{ display: 'block', width: '20px', height: '2px', background: 'rgba(255,255,255,0.8)', transform: 'translateY(-3.5px) rotate(-45deg)', transition: 'all 0.25s ease' }} />
        </>
      ) : (
        <>
          <span style={{ display: 'block', width: '20px', height: '2px', background: 'rgba(255,255,255,0.8)', transition: 'all 0.25s ease' }} />
          <span style={{ display: 'block', width: '20px', height: '2px', background: 'rgba(255,255,255,0.8)', transition: 'all 0.25s ease' }} />
          <span style={{ display: 'block', width: '20px', height: '2px', background: 'rgba(255,255,255,0.8)', transition: 'all 0.25s ease' }} />
        </>
      )}
    </button>
  )
}

interface MobileDropdownProps {
  links: readonly NavLink[]
  activeLink: NavLink | null
  onHover: (link: NavLink | null) => void
  onClose: () => void
}

function MobileDropdown({ links, activeLink, onHover, onClose }: MobileDropdownProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% + 10px)',
        left: '16px',
        right: '16px',
        background: 'rgba(10,10,10,0.95)',
        backdropFilter: 'blur(24px) saturate(200%)',
        border: '1px solid rgba(255,255,255,0.08)',
        borderRadius: '20px',
        padding: '12px',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
      }}
    >
      {links.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase()}`}
          onClick={onClose}
          onMouseEnter={() => onHover(link)}
          onMouseLeave={() => onHover(null)}
          style={{
            color: activeLink === link ? '#fff' : 'rgba(255,255,255,0.6)',
            textDecoration: 'none',
            fontSize: '13px',
            fontFamily: FONTS.body,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            padding: '10px 16px',
            borderRadius: '9999px',
            background: activeLink === link ? 'rgba(255,60,172,0.15)' : 'transparent',
            transition: 'all 0.25s ease',
          }}
        >
          {link}
        </a>
      ))}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', marginTop: '4px', paddingTop: '8px' }}>
        <HireButton scrolled isMobile isTablet={false} />
      </div>
    </div>
  )
}

interface NavLinksProps {
  links: readonly NavLink[]
  activeLink: NavLink | null
  scrolled: boolean
  onHover: (link: NavLink | null) => void
  isTablet: boolean
}

function NavLinks({ links, activeLink, scrolled, onHover, isTablet }: NavLinksProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: isTablet ? (scrolled ? '4px' : '24px') : scrolled ? '8px' : '36px',
        alignItems: 'center',
        transition: 'gap 0.4s ease',
      }}
    >
      {links.map((link) => (
        <a
          key={link}
          href={`#${link.toLowerCase()}`}
          onMouseEnter={() => onHover(link)}
          onMouseLeave={() => onHover(null)}
          style={{
            color: activeLink === link ? '#fff' : 'rgba(255,255,255,0.6)',
            textDecoration: 'none',
            fontSize: isTablet ? '12px' : scrolled ? '13px' : '14px',
            fontFamily: FONTS.body,
            fontWeight: 500,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            transition: 'all 0.25s ease',
            padding: scrolled ? '4px 10px' : '4px 0',
            borderRadius: scrolled ? '9999px' : '0',
            background:
              scrolled && activeLink === link
                ? 'rgba(255,60,172,0.15)'
                : 'transparent',
          }}
        >
          {link}
        </a>
      ))}
    </div>
  )
}

function HireButton({
  scrolled,
  isMobile,
  isTablet,
}: {
  scrolled: boolean
  isMobile: boolean
  isTablet: boolean
}) {
  return (
    <button
      style={{
        background: GRADIENTS.primary,
        border: 'none',
        borderRadius: '9999px',
        color: '#fff',
        fontFamily: FONTS.body,
        fontWeight: 600,
        fontSize: isMobile ? '12px' : isTablet ? '11px' : scrolled ? '12px' : '13px',
        letterSpacing: '0.06em',
        padding: isMobile
          ? '8px 0'
          : isTablet
          ? scrolled ? '6px 14px' : '8px 18px'
          : scrolled ? '7px 18px' : '9px 22px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap',
        width: isMobile ? '100%' : 'auto',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.transform = 'scale(1.05)'
        el.style.boxShadow = '0 0 24px rgba(255,60,172,0.5)'
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.transform = 'scale(1)'
        el.style.boxShadow = 'none'
      }}
    >
      HIRE ME
    </button>
  )
}