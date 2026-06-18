import { useState, useRef } from 'react'
import { GiYinYang } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { calcIntensityNumbers } from '../data/masterNumberData.js'
import { intensityData } from '../data/intensityData.js'
import { getNumberColor } from '../utils/numerology.js'
import ShareButton from './ShareButton.jsx'

export default function IntensityNumber({ isActive }) {
  const [name, setName]     = useState('')
  const [result, setResult] = useState(null)
  const [error, setError]   = useState('')
  const cardRef = useRef(null)

  function analyze() {
    if (!name.trim() || name.trim().length < 2) { setError('Please enter a name to analyze.'); return }
    setError('')
    const { counts, dominant } = calcIntensityNumbers(name)
    setResult({ name: name.trim(), counts, dominant })
  }

  if (!isActive) return null

  return (
    <section id="intensity-number" style={{ position:'relative', zIndex:10, maxWidth:896, margin:'0 auto', padding:'64px 16px' }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:16, marginBottom:32 }}>
        <div style={{ padding:12, borderRadius:12, background:'linear-gradient(135deg,rgba(196,181,253,0.2),rgba(124,58,237,0.1))', border:'1px solid rgba(196,181,253,0.2)', flexShrink:0 }}>
          <GiYinYang style={{ fontSize:24, color:'#c4b5fd' }} />
        </div>
        <div>
          <h2 className="font-display" style={{ fontWeight:700, fontSize:28, color:'#fff' }}>Intensity Number</h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginTop:4 }}>
            Find the number hidden most often in your name — your numerological "hidden agenda."
          </p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card" style={{ padding:'32px' }}>
          <label style={{ display:'block', fontSize:11, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(196,181,253,0.8)', marginBottom:8 }}>
            Full Name (the name you go by)
          </label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && analyze()}
            placeholder="e.g. Bette Midler"
            className="cosmic-input"
          />
          <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)', marginTop:6 }}>
            We'll break down every letter and find which number appears most — that's intensely inside you.
          </p>
          {error && <p style={{ fontSize:13, color:'#f87171', marginTop:12 }}>⚠ {error}</p>}
          <button
            onClick={analyze}
            className="btn-cosmic"
            style={{ width:'100%', marginTop:20, display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'linear-gradient(135deg,#7c3aed,#a78bfa)' }}
          >
            <HiSparkles /> Find My Intensity Number
          </button>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap' }}>
            <button onClick={() => setResult(null)} className="btn-ghost" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, padding:'8px 16px' }}>
              <FiRefreshCw /> Analyze Another Name
            </button>
            <ShareButton targetRef={cardRef} filename="intensity-number" />
          </div>

          <div ref={cardRef} style={{ display:'flex', flexDirection:'column', gap:16, padding:4 }}>
            <p style={{ fontSize:13, color:'rgba(255,255,255,0.4)' }}>
              Intensity breakdown for <span style={{ color:'#c4b5fd', fontWeight:600 }}>"{result.name}"</span>
            </p>

            {/* Letter count visualization */}
            <div className="neumorphic" style={{ padding:20 }}>
              <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.1em', color:'rgba(196,181,253,0.7)', marginBottom:14 }}>
                Letter-Value Frequency
              </p>
              <div style={{ display:'flex', gap:8, alignItems:'flex-end', flexWrap:'wrap' }}>
                {Array.from({length:9}, (_,i) => i+1).map(n => {
                  const count = result.counts[n] || 0
                  const c = getNumberColor(n)
                  const isDominant = result.dominant.includes(n)
                  const maxCount = Math.max(...Object.values(result.counts), 1)
                  const height = Math.max((count / maxCount) * 80, 6)
                  return (
                    <div key={n} style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:6, flex:1, minWidth:32 }}>
                      <div style={{
                        width:'100%', maxWidth:36, height,
                        borderRadius:6,
                        background: isDominant ? `linear-gradient(180deg,${c.from},${c.to})` : 'rgba(255,255,255,0.08)',
                        boxShadow: isDominant ? `0 0 16px ${c.glow}` : 'none',
                        transition:'all 0.3s',
                      }} />
                      <span style={{ fontSize:12, fontWeight:700, color: isDominant ? c.text : 'rgba(255,255,255,0.3)' }}>{n}</span>
                      <span style={{ fontSize:10, color:'rgba(255,255,255,0.25)' }}>×{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Dominant number cards */}
            {result.dominant.map(num => {
              const c = getNumberColor(num)
              const info = intensityData[num]
              return (
                <div key={num} className="cosmic-border neumorphic" style={{ padding:24, boxShadow:`0 0 40px ${c.glow}25` }}>
                  <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:14 }}>
                    <div style={{
                      width:56, height:56, borderRadius:16, flexShrink:0,
                      display:'flex', alignItems:'center', justifyContent:'center',
                      background:`radial-gradient(circle, ${c.from}35, ${c.to}10)`,
                      color:c.text, fontFamily:'Cinzel,serif', fontWeight:900, fontSize:24,
                      boxShadow:`0 0 24px ${c.glow}`, textShadow:`0 0 12px ${c.glow}`,
                    }}>
                      {num}
                    </div>
                    <div>
                      <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.08em', color:c.text, opacity:0.7 }}>
                        Appears {result.counts[num]}× — Your Intensity Number
                      </p>
                      <p className="font-display" style={{ fontWeight:700, fontSize:18, color:'#fff' }}>{info.title}</p>
                    </div>
                  </div>
                  <p style={{ fontSize:13.5, color:'rgba(255,255,255,0.6)', lineHeight:1.7, marginBottom:12 }}>
                    {info.description}
                  </p>
                  <div style={{ padding:14, borderRadius:12, background:`${c.from}10`, border:`1px solid ${c.from}25` }}>
                    <p style={{ fontSize:11, textTransform:'uppercase', color:c.text, opacity:0.7, marginBottom:4 }}>Hidden Agenda</p>
                    <p style={{ fontSize:13, color:'rgba(255,255,255,0.6)', lineHeight:1.6 }}>{info.hiddenAgenda}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
