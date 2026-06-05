// import { STATS } from '../data/stats.data'
// import { FONTS, GRADIENTS } from '@/shared/constants/theme'

// export function StatsSection() {
//   return (
//     <section style={{ padding: '60px 24px', borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
//       <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px', textAlign: 'center' }}>
//         {STATS.map((stat) => (
//           <div key={stat.label}>
//             <div style={{ fontFamily: FONTS.display, fontSize: 'clamp(48px, 6vw, 72px)', lineHeight: 1, background: GRADIENTS.primary, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
//               {stat.number}
//             </div>
//             <div style={{ fontFamily: FONTS.body, fontSize: '13px', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: '8px' }}>
//               {stat.label}
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   )
// }
