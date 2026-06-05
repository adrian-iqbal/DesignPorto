import { COLORS, FONTS } from '@/shared/constants/theme'

interface SectionLabelProps {
  children: string
}

export function SectionLabel({ children }: SectionLabelProps) {
  return (
    <span
      style={{
        fontFamily: FONTS.body,
        fontSize: '12px',
        fontWeight: 600,
        letterSpacing: '0.2em',
        textTransform: 'uppercase' as const,
        color: COLORS.primary,
        display: 'block',
        marginBottom: '16px',
      }}
    >
      {children}
    </span>
  )
}
