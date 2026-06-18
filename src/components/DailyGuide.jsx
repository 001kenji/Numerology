import { useState, useRef } from 'react'
import { GiSunCloud } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { dailyNumberData, personalMonthData } from '../data/dailyNumberData.js'
import { getNumberColor, isMasterNumber } from '../utils/numerology.js'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

const today = new Date()

function ordinalSuffix(n) {
  const s = ['th', 'st', 'nd', 'rd']
  const v = n % 100
  return s[(v - 20) % 10] || s[v] || s[0]
}

export default function DailyGuide({ isActive }) {
  const [day, setDay]       = useState(today.getDate())
  const [month, setMonth]   = useState(today.getMonth() + 1)
  const [result, setResult] = useState(null)
  const cardRef = useRef(null)

  function reveal() {
    const data = dailyNumberData[day]
    setResult({ day, data })
  }

  if (!isActive) return null

  const c = result ? getNumberColor(result.data.reduces) : null

  return (
    <section id="daily-guide" style={{ position:'relative', zIndex:10, maxWidth:896, margin:'0 auto', padding:'64px 16px' }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:16, marginBottom:32 }}>
        <div style={{ padding:12, borderRadius:12, background:'linear-gradient(135deg,rgba(253,224,71,0.2),rgba(217,119,6,0.1))', border:'1px solid rgba(253,224,71,0.2)', flexShrink:0 }}>
          <GiSunCloud style={{ fontSize:24, color:'#fde047' }} />
        </div>
        <div>
          <h2 className="font-display" style={{ fontWeight:700, fontSize:28, color:'#fff' }}>Living Each Day by the Numbers</h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginTop:4 }}>
            Pick any day of the month (1–31) to see its energy, straight from Glynis's 31-day calendar.
          </p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card" style={{ padding:32 }}>
          <label style={{ display:'block', fontSize:11, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(253,224,71,0.8)', marginBottom:10 }}>
            Day of the Month
          </label>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(48px,1fr))', gap:8 }}>
            {Array.from({ length: 31 }, (_, i) => i + 1).map(d => (
              <button
                key={d}
                onClick={() => setDay(d)}
                style={{
                  padding:'10px 0',
                  borderRadius:10,
                  border: day === d ? '1px solid rgba(253,224,71,0.6)' : '1px solid rgba(255,255,255,0.08)',
                  background: day === d ? 'rgba(253,224,71,0.15)' : 'rgba(255,255,255,0.03)',
                  color: day === d ? '#fde047' : 'rgba(255,255,255,0.5)',
                  fontWeight: day === d ? 700 : 400,
                  fontSize:14, cursor:'pointer', transition:'all 0.2s',
                }}
              >
                {d}
              </button>
            ))}
          </div>

          <button
            onClick={reveal}
            className="btn-cosmic"
            style={{ width:'100%', marginTop:24, background:'linear-gradient(135deg,#d97706,#fde047)', color:'#1c1917' }}
          >
            Reveal the Energy of Day {day}
          </button>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap' }}>
            <button onClick={() => setResult(null)} className="btn-ghost" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, padding:'8px 16px' }}>
              <FiRefreshCw /> Pick Another Day
            </button>
            <ShareButton targetRef={cardRef} filename={`day-${result.day}-energy`} />
          </div>

          <div ref={cardRef} className="cosmic-border neumorphic" style={{ padding:28, boxShadow:`0 0 40px ${c.glow}25` }}>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:18 }}>
              <div style={{
                width:64, height:64, borderRadius:16, flexShrink:0,
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
                background:`radial-gradient(circle, ${c.from}35, ${c.to}10)`,
                color:c.text, boxShadow:`0 0 28px ${c.glow}`,
              }}>
                <span className="font-display" style={{ fontWeight:900, fontSize:26, textShadow:`0 0 14px ${c.glow}` }}>{result.day}</span>
              </div>
              <div>
                <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.08em', color:c.text, opacity:0.7 }}>
                  The {result.day}{ordinalSuffix(result.day)} of the Month — a {result.data.reduces} Day
                  {result.data.master && ' (Master Number Day)'}
                </p>
                <p className="font-display" style={{ fontWeight:700, fontSize:18, color:'#fff' }}>
                  Day {result.day} Energy Guide
                </p>
              </div>
            </div>

            <p style={{ fontSize:14, color:'rgba(255,255,255,0.65)', lineHeight:1.75, marginBottom:16 }}>
              {result.data.text}
            </p>

            <div style={{ padding:'10px 14px', borderRadius:10, background:`${c.from}10`, border:`1px solid ${c.from}25`, display:'inline-flex', alignItems:'center', gap:8 }}>
              <span style={{ fontSize:12, color:c.text, fontWeight:600 }}>Especially favorable for Life Paths:</span>
              {result.data.favorable.map(n => (
                <span key={n} style={{ fontSize:12, fontWeight:700, color:c.text }}>{n}</span>
              ))}
            </div>

            {result.data.master && (
              <div style={{ marginTop:14 }}>
                <MasterNumberBadge number={result.day} />
              </div>
            )}
          </div>

          {/* Personal Month context */}
          <div className="glass-card" style={{ padding:24 }}>
            <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.08em', color:'rgba(253,224,71,0.7)', marginBottom:10 }}>
              ✦ Also Know: Your Personal Month
            </p>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.5)', lineHeight:1.7, marginBottom:12 }}>
              Beyond the day, each month of your personal cycle (birth month + birth day + current month + current year, reduced)
              carries its own theme. Here's what each Personal Month means, per the book:
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:10 }}>
              {Object.entries(personalMonthData).map(([num, text]) => {
                const mc = getNumberColor(parseInt(num))
                return (
                  <div key={num} style={{ padding:14, borderRadius:10, background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)' }}>
                    <p style={{ fontSize:12, fontWeight:700, color:mc.text, marginBottom:4 }}>Personal Month {num}</p>
                    <p style={{ fontSize:12, color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>{text}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
