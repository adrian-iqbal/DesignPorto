import { useState } from 'react'
import { SectionLabel } from '@/shared/components/SectionLabel'
import { FONTS, COLORS, GRADIENTS } from '@/shared/constants/theme'

interface FormState {
  name: string
  email: string
  message: string
}

export function ContactSection() {
  const [formState, setFormState] = useState<FormState>({ name: '', email: '', message: '' })
  const [focused, setFocused] = useState<keyof FormState | null>(null)

  const getInputStyle = (field: keyof FormState): React.CSSProperties => ({
    width: '100%',
    background: focused === field ? 'rgba(255,60,172,0.05)' : 'rgba(255,255,255,0.03)',
    border: `1px solid ${focused === field ? 'rgba(255,60,172,0.4)' : 'rgba(255,255,255,0.08)'}`,
    borderRadius: '12px',
    padding: '14px 18px',
    color: '#fff',
    fontFamily: FONTS.body,
    fontSize: '15px',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
  })

  const handleChange = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setFormState((prev) => ({ ...prev, [field]: e.target.value }))

  return (
    <section id="contact" style={{ padding: '100px 24px 80px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center' }}>
        <SectionLabel>Let's Connect</SectionLabel>
        <h2 style={{ fontFamily: FONTS.display, fontSize: 'clamp(48px, 8vw, 96px)', lineHeight: 0.95, color: '#fff', margin: '0 0 20px' }}>
          START A PROJECT
        </h2>
        <p style={{ fontFamily: FONTS.body, fontSize: '16px', color: COLORS.textMuted, lineHeight: 1.7, marginBottom: '48px' }}>
          Punya ide menarik? Mari kita wujudkan bersama. Saya selalu terbuka untuk kolaborasi dan project baru.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
          <input
            placeholder="Your Name"
            value={formState.name}
            onChange={handleChange('name')}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
            style={getInputStyle('name')}
          />
          <input
            placeholder="Your Email"
            type="email"
            value={formState.email}
            onChange={handleChange('email')}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            style={getInputStyle('email')}
          />
          <textarea
            placeholder="Tell me about your project..."
            value={formState.message}
            onChange={handleChange('message')}
            onFocus={() => setFocused('message')}
            onBlur={() => setFocused(null)}
            rows={5}
            style={{ ...getInputStyle('message'), resize: 'vertical' }}
          />
          <button
            style={{ background: GRADIENTS.primary, border: 'none', borderRadius: '12px', color: '#fff', fontFamily: FONTS.body, fontWeight: 700, fontSize: '14px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '16px', cursor: 'pointer', boxShadow: '0 8px 32px rgba(255,60,172,0.25)', transition: 'all 0.3s ease', marginTop: '8px' }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 40px rgba(255,60,172,0.45)' }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,60,172,0.25)' }}
          >
            Send Message →
          </button>
        </div>
      </div>
    </section>
  )
}
