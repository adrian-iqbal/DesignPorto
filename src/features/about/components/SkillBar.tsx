import { Skill } from '../data/skills.data'
import { FONTS, GRADIENTS } from '@/shared/constants/theme'

interface SkillBarProps {
  skill: Skill
  index: number
}

export function SkillBar({ skill, index }: SkillBarProps) {
  return (
    <div style={{ marginBottom: '20px', animation: `fadeInLeft 0.6s ease ${index * 0.1}s both` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontFamily: FONTS.body, fontSize: '14px', color: 'rgba(255,255,255,0.75)', fontWeight: 500 }}>
          {skill.name}
        </span>
        <span style={{ fontFamily: FONTS.body, fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: '3px', background: 'rgba(255,255,255,0.07)', borderRadius: '9999px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${skill.level}%`, background: GRADIENTS.primary, borderRadius: '9999px' }} />
      </div>
    </div>
  )
}
