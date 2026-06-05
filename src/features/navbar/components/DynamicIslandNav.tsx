import { useNavbar, NavLink } from '../hooks/useNavbar'
import { FONTS, GRADIENTS } from '@/shared/constants/theme'

export function DynamicIslandNav() {
  const { scrolled, activeLink, setActiveLink, navLinks } = useNavbar()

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
        padding: scrolled ? '16px 0' : '28px 0',
        transition: 'padding 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px) saturate(200%)' : 'none',
          border: scrolled ? '1px solid rgba(255,255,255,0.08)' : 'none',
          borderRadius: scrolled ? '9999px' : '0',
          padding: scrolled ? '10px 28px' : '0 40px',
          display: 'flex',
          alignItems: 'center',
          gap: scrolled ? '32px' : '48px',
          transition: 'all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)',
          boxShadow: scrolled
            ? '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)'
            : 'none',
          width: scrolled ? 'auto' : '100%',
          maxWidth: scrolled ? '600px' : '1200px',
          justifyContent: 'space-between',
        }}
      >
        <Logo scrolled={scrolled} />
        <NavLinks
          links={navLinks}
          activeLink={activeLink}
          scrolled={scrolled}
          onHover={setActiveLink}
        />
        <HireButton scrolled={scrolled} />
      </div>
    </nav>
  )
}

function Logo({ scrolled }: { scrolled: boolean }) {
  return (
    <span
      style={{
        fontFamily: FONTS.body,
        fontWeight: 700,
        fontSize: scrolled ? '15px' : '18px',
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

interface NavLinksProps {
  links: readonly NavLink[]
  activeLink: NavLink | null
  scrolled: boolean
  onHover: (link: NavLink | null) => void
}

function NavLinks({ links, activeLink, scrolled, onHover }: NavLinksProps) {
  return (
    <div
      style={{
        display: 'flex',
        gap: scrolled ? '8px' : '36px',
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
            fontSize: scrolled ? '13px' : '14px',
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

function HireButton({ scrolled }: { scrolled: boolean }) {
  return (
    <button
      style={{
        background: GRADIENTS.primary,
        border: 'none',
        borderRadius: '9999px',
        color: '#fff',
        fontFamily: FONTS.body,
        fontWeight: 600,
        fontSize: scrolled ? '12px' : '13px',
        letterSpacing: '0.06em',
        padding: scrolled ? '7px 18px' : '9px 22px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap',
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
