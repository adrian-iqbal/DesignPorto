import { useRef } from 'react'
import { useMousePosition } from '@/shared/hooks/useMousePosition'
import { FONTS, COLORS, GRADIENTS } from '@/shared/constants/theme'

const FLOATING_ORBS = [
  { top: '15%', left: '8%', size: 300, color: 'rgba(255,60,172,0.08)', delay: '0s' },
  { top: '60%', right: '5%', size: 400, color: 'rgba(43,134,197,0.07)', delay: '2s' },
  { bottom: '10%', left: '30%', size: 200, color: 'rgba(120,75,160,0.1)', delay: '1s' },
]

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const mousePos = useMousePosition(heroRef)

  return (
    <section
      ref={heroRef}
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '120px 24px 80px',
      }}
    >
      <GradientBackground mouseX={mousePos.x} mouseY={mousePos.y} />
      <GridOverlay />
      {FLOATING_ORBS.map((orb, i) => <FloatingOrb key={i} {...orb} />)}

      <HeroContent />
      <ScrollIndicator />
    </section>
  )
}

function GradientBackground({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse at ${mouseX}% ${mouseY}%, rgba(120,75,160,0.25) 0%, transparent 60%),
          radial-gradient(ellipse at 80% 20%, rgba(255,60,172,0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 20% 80%, rgba(43,134,197,0.15) 0%, transparent 50%)
        `,
        transition: 'background 0.3s ease',
        pointerEvents: 'none',
      }}
    />
  )
}

function GridOverlay() {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }}
    />
  )
}

interface FloatingOrbProps {
  top?: string
  left?: string
  right?: string
  bottom?: string
  size: number
  color: string
  delay: string
}

function FloatingOrb({ top, left, right, bottom, size, color, delay }: FloatingOrbProps) {
  return (
    <div
      style={{
        position: 'absolute',
        top, left, right, bottom,
        width: size,
        height: size,
        borderRadius: '50%',
        background: color,
        filter: 'blur(60px)',
        animation: `float 8s ease-in-out infinite`,
        animationDelay: delay,
        pointerEvents: 'none',
      }}
    />
  )
}

function HeroContent() {
  return (
    <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', maxWidth: '900px' }}>
      <AvailableBadge />

      <h1
        style={{
          fontFamily: FONTS.display,
          fontSize: 'clamp(64px, 12vw, 160px)',
          lineHeight: 0.9,
          letterSpacing: '0.02em',
          margin: '0 0 16px',
          animation: 'fadeInUp 0.7s ease 0.1s both',
        }}
      >
        <span style={{ display: 'block', background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          VISUAL
        </span>
        <span style={{ display: 'block', background: GRADIENTS.hero, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
          DESIGNER
        </span>
      </h1>

      <p style={{ fontFamily: FONTS.body, fontSize: 'clamp(15px, 2vw, 18px)', color: COLORS.textMuted, maxWidth: '520px', margin: '0 auto 48px', lineHeight: 1.7, animation: 'fadeInUp 0.7s ease 0.2s both' }}>
        Crafting bold identities, editorial layouts & immersive visual experiences that leave a lasting impression.
      </p>

      <HeroActions />
    </div>
  )
}

function AvailableBadge() {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        background: 'rgba(255,60,172,0.1)',
        border: '1px solid rgba(255,60,172,0.3)',
        borderRadius: '9999px',
        padding: '6px 16px',
        marginBottom: '32px',
        animation: 'fadeInUp 0.6s ease both',
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: '50%', background: COLORS.primary, boxShadow: `0 0 8px ${COLORS.primary}`, display: 'inline-block', animation: 'pulse 2s infinite' }} />
      <span style={{ color: COLORS.primary, fontSize: '12px', fontFamily: FONTS.body, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
        Available for Projects
      </span>
    </div>
  )
}

function HeroActions() {
  return (
    <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap', animation: 'fadeInUp 0.7s ease 0.3s both' }}>
      <a
        href="#work"
        style={{
          background: GRADIENTS.primary,
          border: 'none',
          borderRadius: '9999px',
          color: '#fff',
          fontFamily: FONTS.body,
          fontWeight: 700,
          fontSize: '14px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '14px 36px',
          cursor: 'pointer',
          textDecoration: 'none',
          display: 'inline-block',
          boxShadow: '0 8px 32px rgba(255,60,172,0.3)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(255,60,172,0.5)' }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,60,172,0.3)' }}
      >
        View My Work
      </a>
      <a
        href="#contact"
        style={{
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.2)',
          borderRadius: '9999px',
          color: 'rgba(255,255,255,0.8)',
          fontFamily: FONTS.body,
          fontWeight: 600,
          fontSize: '14px',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '14px 36px',
          cursor: 'pointer',
          textDecoration: 'none',
          display: 'inline-block',
          transition: 'all 0.2s',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)' }}
        onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)' }}
      >
        Get In Touch
      </a>
    </div>
  )
}

function ScrollIndicator() {
  return (
    <div style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', animation: 'fadeIn 1s ease 1s both' }}>
      <span style={{ color: 'rgba(255,255,255,0.3)', fontSize: '11px', fontFamily: FONTS.body, letterSpacing: '0.15em', textTransform: 'uppercase' }}>Scroll</span>
      <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(255,60,172,0.6), transparent)', animation: 'scrollDown 2s ease-in-out infinite' }} />
    </div>
  )
}
