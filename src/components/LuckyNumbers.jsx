import { useState, useRef } from 'react'
import { GiStaryu } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { calcLifePath, getNumberColor, lookupByNumber, isMasterNumber } from '../utils/numerology.js'
import { luckyData } from '../data/luckyData.js'
import { lifePathData } from '../data/lifePathData.js'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

const MONTHS = ['January','February','March','April','May','June',
                 'July','August','September','October','November','December']

function StatCard({ label, value, color, glow, emoji }) {
  return (
    <div
      className="neumorphic p-4 flex flex-col items-center text-center gap-2 slide-in-up"
      style={{ boxShadow: `0 0 24px ${glow}30, 0 4px 16px rgba(0,0,0,0.4)` }}
    >
      <span className="text-2xl">{emoji}</span>
      <p className="text-xs uppercase tracking-widest font-semibold" style={{ color }}>{label}</p>
      <p className="font-display font-bold text-white text-base leading-tight">{value}</p>
    </div>
  )
}

export default function LuckyNumbers({ isActive }) {
  const [month,    setMonth]    = useState('')
  const [day,      setDay]      = useState('')
  const [year,     setYear]     = useState('')
  const [result,   setResult]   = useState(null)
  const [loading,  setLoading]  = useState(false)
  const [error,    setError]    = useState('')
  const cardRef = useRef(null)

  function reveal() {
    if (!month || !day || !year) { setError('Please fill in your full birth date.'); return }
    if (day < 1 || day > 31)    { setError('Invalid birth day.'); return }
    if (year < 1900 || year > 2030) { setError('Invalid birth year.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const lp     = calcLifePath(parseInt(month), parseInt(day), parseInt(year))
      const lucky  = lookupByNumber(luckyData, lp)
      const lp_info = lookupByNumber(lifePathData, lp)
      setResult({ lp, lucky, lp_info })
      setLoading(false)
    }, 700)
  }

  if (!isActive) return null

  // Guard against any unexpected missing data so the page never crashes
  if (result && !result.lucky) {
    return (
      <section id="lucky-numbers" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <p className="text-rose-400">Something went wrong calculating your lucky numbers. Please try again.</p>
        <button onClick={() => setResult(null)} className="btn-ghost text-sm mt-4">Try Again</button>
      </section>
    )
  }

  const c = result ? getNumberColor(result.lp) : null

  return (
    <section id="lucky-numbers" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-600/10 border border-amber-500/20 flex-shrink-0">
          <GiStaryu className="text-2xl text-amber-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Lucky Numbers</h2>
          <p className="text-sm text-white/45 mt-1">Enter your birthdate to unlock your personal luck profile from the book.</p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-amber-300/80 mb-2">Birth Month</label>
              <select value={month} onChange={e => setMonth(e.target.value)} className="cosmic-input">
                <option value="">Month…</option>
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-amber-300/80 mb-2">Birth Day</label>
              <input type="number" value={day} onChange={e => setDay(e.target.value)}
                     placeholder="e.g. 15" min={1} max={31} className="cosmic-input" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-amber-300/80 mb-2">Birth Year</label>
              <input type="number" value={year} onChange={e => setYear(e.target.value)}
                     placeholder="e.g. 1990" min={1900} max={2030} className="cosmic-input" />
            </div>
          </div>
          {error && <p className="mt-4 text-sm text-rose-400">⚠ {error}</p>}
          <button onClick={reveal} disabled={loading}
                  className="btn-gold w-full mt-6 flex items-center justify-center gap-2 text-base font-bold">
            {loading
              ? <><span className="w-4 h-4 border-2 border-gray-900/30 border-t-gray-900 rounded-full animate-spin" /> Unlocking…</>
              : <><HiSparkles className="text-lg" /> Reveal My Lucky Profile</>}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-display text-lg text-white/70">
              Life Path <span style={{ color: c.text }}>{result.lp}</span> — {result.lp_info?.title}
              {isMasterNumber(result.lp) && <span className="text-amber-300 text-sm ml-2">(Master Number)</span>}
            </h3>
            <div className="flex items-center gap-3">
              <ShareButton targetRef={cardRef} filename="my-lucky-numbers" />
              <button onClick={() => setResult(null)} className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
                <FiRefreshCw className="text-sm" /> Reset
              </button>
            </div>
          </div>

          <div ref={cardRef} className="space-y-6 p-1">
            {isMasterNumber(result.lp) && <MasterNumberBadge number={result.lp} />}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <StatCard label="Best Day of Week" value={result.lucky.bestDayOfWeek}   emoji="🗓️" color={c.text} glow={c.glow} />
              <StatCard label="Power Color"      value={result.lucky.powerColor}       emoji="🎨" color={c.text} glow={c.glow} />
              <StatCard label="Power Stone"      value={result.lucky.powerStone}       emoji="💎" color={c.text} glow={c.glow} />
              <StatCard label="Best Months"      value={result.lucky.bestMonths.join(' & ')} emoji="🌙" color={c.text} glow={c.glow} />
            </div>

            <div
              className="neumorphic p-6"
              style={{ boxShadow: `0 0 40px ${c.glow}25` }}
            >
              <p className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: c.text }}>
                Your Luckiest Days of the Month
              </p>
              <div className="flex flex-wrap gap-3">
                {result.lucky.bestDays.map(d => (
                  <div
                    key={d}
                    className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-lg border"
                    style={{
                      background:  `radial-gradient(circle, ${c.from}30, ${c.to}10)`,
                      borderColor: `${c.from}40`,
                      color:        c.text,
                      boxShadow:   `0 0 16px ${c.glow}`,
                      textShadow:  `0 0 10px ${c.glow}`,
                    }}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-6">
              <p className="text-xs uppercase tracking-widest font-semibold mb-4" style={{ color: c.text }}>
                Your Full Lucky Number Sequence
              </p>
              <div className="flex flex-wrap gap-2">
                {result.lucky.luckyNumbers.map(n => (
                  <span
                    key={n}
                    className="px-3 py-1.5 rounded-lg text-sm font-bold border"
                    style={{
                      background:  `${c.from}12`,
                      borderColor: `${c.from}25`,
                      color:        c.text,
                    }}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>

            <blockquote className="p-5 rounded-2xl bg-amber-500/6 border border-amber-500/15 italic text-sm text-amber-200/70 leading-relaxed">
              <span className="not-italic text-amber-400/80 font-bold block mb-1">✦ From the Book:</span>
              {result.lucky.note}
            </blockquote>
          </div>
        </div>
      )}
    </section>
  )
}
