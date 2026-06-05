import { PROJECTS } from '../data/projects.data'
import { CircularGallery } from './ProjectCard'
import { SectionLabel } from '@/shared/components/SectionLabel'
import { FONTS } from '@/shared/constants/theme'

export function WorkSection() {
  return (
    <section id="work" style={{ padding: '100px 24px 160px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ marginBottom: '80px', textAlign: 'center' }}>
          <SectionLabel>Selected Work</SectionLabel>
          <h2 style={{ fontFamily: FONTS.display, fontSize: 'clamp(48px, 7vw, 88px)', lineHeight: 0.95, color: '#fff', margin: 0 }}>
            MY PROJECTS
          </h2>
          <p style={{ fontFamily: FONTS.body, fontSize: '14px', color: 'rgba(255,255,255,0.3)', marginTop: '16px', letterSpacing: '0.05em' }}>
            Drag or use arrows to browse · Click center card to view details
          </p>
        </div>
        <CircularGallery projects={PROJECTS} />
      </div>
    </section>
  )
}