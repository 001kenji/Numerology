import { useState, useRef } from 'react'
import { GiCalendar } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { getPersonalYear, personalYearData } from '../data/personalYearData.js'
import { getNumberColor } from '../utils/numerology.js'
import ShareButton from './ShareButton.jsx'

const MONTHS = ['January','February','March','April','May','June',
                 'July','August','September','October','November','December']

const CURRENT_YEAR = new Date().getFullYear()

export default function PersonalYear({ isActive }) {
  const [month,   setMonth]   = useState('')
  const [day,     setDay]     = useState('')
  const [year,    setYear]    = useState(CURRENT_YEAR.toString())
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const cardRef = useRef(null)

  function reveal() {
    if (!month || !day) { setError('Please enter your birth month and day.'); return }
    if (day < 1 || day > 31) { setError('Invalid birth day.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const pyNum  = getPersonalYear(parseInt(month), parseInt(day), parseInt(year))
      const pyData = personalYearData[pyNum]
      setResult({ pyNum, pyData, targetYear: parseInt(year) })
      setLoading(false)
    }, 700)
  }

  if (!isActive) return null

  const c = result ? getNumberColor(result.pyNum) : null
  const d = result ? result.pyData : null

  return (
    <section id="personal-year" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-500/20 to-green-600/10 border border-emerald-500/20 flex-shrink-0">
          <GiCalendar className="text-2xl text-emerald-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Personal Year Reading</h2>
          <p className="text-sm text-white/45 mt-1">
            Find out exactly which phase of your 9-year numerology cycle you're in right now.
          </p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-300/80 mb-2">
                Birth Month
              </label>
              <select value={month} onChange={e => setMonth(e.target.value)} className="cosmic-input">
                <option value="">Month…</option>
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-300/80 mb-2">
                Birth Day
              </label>
              <input type="number" value={day} onChange={e => setDay(e.target.value)}
                     placeholder="e.g. 15" min={1} max={31} className="cosmic-input" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-emerald-300/80 mb-2">
                Reading Year
              </label>
              <select value={year} onChange={e => setYear(e.target.value)} className="cosmic-input">
                {[CURRENT_YEAR - 1, CURRENT_YEAR, CURRENT_YEAR + 1].map(y => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          {error && <p className="mt-4 text-sm text-rose-400">⚠ {error}</p>}

          <button onClick={reveal} disabled={loading}
                  className="btn-cosmic w-full mt-6 flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #059669, #10b981)' }}>
            {loading
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Reading your cycle…</>
              : <><HiSparkles /> Reveal My Personal Year</>}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span />
            <div className="flex items-center gap-3">
              <ShareButton targetRef={cardRef} filename={`personal-year-${result.targetYear}`} />
              <button onClick={() => setResult(null)}
                      className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
                <FiRefreshCw className="text-sm" /> New Reading
              </button>
            </div>
          </div>

          <div ref={cardRef} className="space-y-6 p-1">
            <div
              className="cosmic-border neumorphic p-6 sm:p-8 relative overflow-hidden slide-in-up stagger-1"
              style={{ boxShadow: `0 0 60px ${c.glow}25` }}
            >
              <div className="absolute inset-0 pointer-events-none"
                   style={{ background: `radial-gradient(ellipse at 60% 0%, ${c.glow}20, transparent 65%)` }} />

              <div className="relative flex flex-col sm:flex-row gap-6 items-start">
                <div className="flex-shrink-0 text-center">
                  <p className="text-xs uppercase tracking-widest text-white/35 mb-1">{result.targetYear}</p>
                  <div
                    className="w-24 h-24 rounded-2xl flex flex-col items-center justify-center border border-white/10"
                    style={{ background: `radial-gradient(circle, ${c.from}35, ${c.to}15)`,
                             boxShadow:  `0 8px 40px ${c.glow}`,
                             color:       c.text,
                             textShadow: `0 0 20px ${c.glow}` }}
                  >
                    <span className="font-display font-black text-4xl">{result.pyNum}</span>
                  </div>
                  <p className="text-xs text-white/40 mt-1">Personal Year</p>
                </div>

                <div className="flex-1">
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: c.text, opacity: 0.7 }}>
                    {d.energy} Energy
                  </p>
                  <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">{d.title}</h3>
                  <p className="text-sm font-semibold mb-3" style={{ color: c.text }}>{d.theme}</p>
                  <p className="text-sm text-white/60 leading-relaxed">{d.description}</p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-white/8">
                <p className="text-xs uppercase tracking-widest text-white/30 mb-2">Your 9-Year Cycle</p>
                <div className="flex gap-1.5">
                  {Array.from({ length: 9 }, (_, i) => i + 1).map(n => {
                    const isActiveYear = n === result.pyNum
                    const isPast   = n < result.pyNum
                    return (
                      <div key={n} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full h-1.5 rounded-full transition-all duration-500"
                          style={{
                            background: isActiveYear ? c.from : isPast ? `${c.from}40` : 'rgba(255,255,255,0.08)',
                            boxShadow:  isActiveYear ? `0 0 8px ${c.glow}` : 'none',
                          }}
                        />
                        <span
                          className="text-[10px] font-bold"
                          style={{ color: isActiveYear ? c.text : 'rgba(255,255,255,0.2)' }}
                        >
                          {n}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 slide-in-up stagger-2">
              <div className="neumorphic p-5">
                <p className="text-xs uppercase tracking-widest font-semibold text-emerald-400/80 mb-3">✓ Do This Year</p>
                <ul className="space-y-2">
                  {d.dos.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                      <span className="text-emerald-400 mt-0.5 flex-shrink-0">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="neumorphic p-5">
                <p className="text-xs uppercase tracking-widest font-semibold text-rose-400/80 mb-3">✗ Avoid This Year</p>
                <ul className="space-y-2">
                  {d.donts.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-white/60">
                      <span className="text-rose-400 mt-0.5 flex-shrink-0">◈</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <blockquote
              className="slide-in-up stagger-3 p-5 rounded-2xl border italic text-sm leading-relaxed"
              style={{ background: `${c.from}08`, borderColor: `${c.from}20`, color: `${c.text}` }}
            >
              <span className="not-italic font-bold block mb-1.5" style={{ opacity: 0.7 }}>
                ✦ Affirmation for your {result.pyNum} Year:
              </span>
              {d.affirmation}
            </blockquote>
          </div>
        </div>
      )}
    </section>
  )
}
