import { masterNumberInfo } from '../data/masterNumberData.js'

// Shown alongside a regular number card whenever the underlying calculation
// produced a Master Number (11 or 22) rather than reducing all the way to 1-9.
export default function MasterNumberBadge({ number }) {
  if (number !== 11 && number !== 22) return null
  const info = masterNumberInfo[number]
  if (!info) return null

  const color = number === 11 ? '#fbbf24' : '#c084fc'
  const glow  = number === 11 ? 'rgba(251,191,36,0.4)' : 'rgba(192,132,252,0.4)'

  return (
    <div
      className="neumorphic"
      style={{
        padding: 16,
        marginTop: 10,
        border: `1px solid ${color}33`,
        boxShadow: `0 0 24px ${glow}`,
      }}
    >
      <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
        <span style={{ fontSize:18 }}>✨</span>
        <p className="font-display" style={{ fontWeight:700, fontSize:14, color }}>
          {info.title} — Master Number
        </p>
      </div>
      <p style={{ fontSize:13, color:'rgba(255,255,255,0.6)', lineHeight:1.7, marginBottom:10 }}>
        {info.description}
      </p>
      <div style={{ display:'flex', flexWrap:'wrap', gap:6, marginBottom:10 }}>
        {info.keyTraits.map(t => (
          <span key={t} style={{
            fontSize:11, padding:'4px 10px', borderRadius:999,
            border:`1px solid ${color}30`, background:`${color}10`, color,
          }}>
            {t}
          </span>
        ))}
      </div>
      <p style={{ fontSize:12, color:'rgba(255,255,255,0.4)', fontStyle:'italic' }}>
        ⚠ {info.caution}
      </p>
    </div>
  )
}
