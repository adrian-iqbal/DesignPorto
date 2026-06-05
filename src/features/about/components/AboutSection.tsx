import { SKILLS } from '../data/skills.data'
import { SkillBar } from './SkillBar'
import { SectionLabel } from '@/shared/components/SectionLabel'
import { FONTS, COLORS } from '@/shared/constants/theme'

export function AboutSection() {
  return (
    <section
      id="about"
      style={{ padding: '100px 24px', background: 'linear-gradient(180deg, transparent, rgba(120,75,160,0.05) 50%, transparent)' }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '80px', alignItems: 'center' }}>
        <AboutText />
        <SkillsPanel />
      </div>
    </section>
  )
}

function AboutText() {
  return (
    <div>
      <SectionLabel>About Me</SectionLabel>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 'clamp(48px, 6vw, 80px)', lineHeight: 0.95, color: '#fff', margin: '0 0 28px' }}>
        CREATIVE MIND,<br />BOLD VISION
      </h2>
      <p style={{ fontFamily: FONTS.body, fontSize: '16px', color: COLORS.textMuted, lineHeight: 1.8, margin: '0 0 20px' }}>
        Saya adalah seorang graphic designer dengan passion mendalam untuk menciptakan visual yang tidak hanya indah, tetapi juga bermakna. Setiap karya adalah sebuah cerita yang diceritakan melalui warna, tipografi, dan komposisi.
      </p>
    </div>
  )
}

function SkillsPanel() {
  return (
    <div>
      <span style={{ fontFamily: FONTS.body, fontSize: '13px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' as const, color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: '24px' }}>
        Skills & Tools
      </span>
      {SKILLS.map((skill, i) => (
        <SkillBar key={skill.name} skill={skill} index={i} />
      ))}
    </div>
  )
}
