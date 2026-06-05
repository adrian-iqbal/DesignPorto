export const COLORS = {
  primary: '#FF3CAC',
  secondary: '#784BA0',
  accent: '#2B86C5',
  background: '#080808',
  surface: 'rgba(255,255,255,0.03)',
  border: 'rgba(255,255,255,0.08)',
  textPrimary: '#ffffff',
  textMuted: 'rgba(255,255,255,0.55)',
  textFaint: 'rgba(255,255,255,0.35)',
} as const

export const GRADIENTS = {
  primary: 'linear-gradient(135deg, #FF3CAC, #784BA0)',
  hero: 'linear-gradient(135deg, #FF3CAC, #784BA0, #2B86C5)',
  glow: 'linear-gradient(135deg, #FF3CAC, #784BA0)',
} as const

export const FONTS = {
  display: "'Bebas Neue', cursive",
  body: "'Space Grotesk', sans-serif",
} as const
