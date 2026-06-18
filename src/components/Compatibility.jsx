import { useState, useRef } from 'react'
import { GiHeartKey } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { calcLifePath, getNumberColor, lookupByNumber, reduceToBaseNumber, isMasterNumber } from '../utils/numerology.js'
import { getCompatibility, COMPATIBILITY_LEVEL } from '../data/compatibilityData.js'
import { lifePathData } from '../data/lifePathData.js'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

const MONTHS = ['January','February','March','April','May','June',
                 'July','August','September','October','November','December']

const LEVEL_CONFIG = {
  [COMPATIBILITY_LEVEL.NATURAL_MATCH]: { label: 'Natural Match 💜💜💜', color: '#a78bfa', bg: 'from-violet-500/20 to-purple-700/10', border: 'border-purple-500/30', bar: '#8b5cf6', pct: 95 },
  [COMPATIBILITY_LEVEL.COMPATIBLE]:    { label: 'Compatible 💜💜🤍',    color: '#67e8f9', bg: 'from-cyan-500/20 to-teal-700/10',   border: 'border-cyan-500/30',   bar: '#06b6d4', pct: 70 },
  [COMPATIBILITY_LEVEL.CHALLENGE]:     { label: 'Challenge 💜🤍🤍',     color: '#fbbf24', bg: 'from-amber-500/15 to-orange-700/10', border: 'border-amber-500/30',  bar: '#f59e0b', pct: 40 },
  [COMPATIBILITY_LEVEL.TOXIC]:         { label: 'Toxic 🤍🤍🤍',         color: '#f87171', bg: 'from-rose-500/15 to-red-700/10',    border: 'border-rose-500/30',   bar: '#ef4444', pct: 20 },
}

function PersonForm({ label, state, setState }) {
  return (
    <div className="space-y-3">
      <p className="text-xs uppercase tracking-widest font-bold text-purple-300/70 mb-3">{label}</p>
      <div>
        <label className="block text-xs text-white/40 mb-1.5">Birth Month</label>
        <select value={state.month} onChange={e => setState(s => ({ ...s, month: e.target.value }))} className="cosmic-input text-sm">
          <option value="">Month…</option>
          {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-white/40 mb-1.5">Birth Day</label>
          <input type="number" placeholder="Day" min={1} max={31}
                 value={state.day} onChange={e => setState(s => ({ ...s, day: e.target.value }))}
                 className="cosmic-input text-sm" />
        </div>
        <div>
          <label className="block text-xs text-white/40 mb-1.5">Birth Year</label>
          <input type="number" placeholder="Year" min={1900} max={2030}
                 value={state.year} onChange={e => setState(s => ({ ...s, year: e.target.value }))}
                 className="cosmic-input text-sm" />
        </div>
      </div>
    </div>
  )
}

export default function Compatibility({ isActive }) {
  const empty = { month: '', day: '', year: '' }
  const [p1, setP1]       = useState(empty)
  const [p2, setP2]       = useState(empty)
  const [result, setResult] = useState(null)
  const [error, setError]   = useState('')
  const cardRef = useRef(null)

  function check() {
    const fields = [p1.month, p1.day, p1.year, p2.month, p2.day, p2.year]
    if (fields.some(f => !f)) { setError('Please complete both birth dates.'); return }
    setError('')
    const lp1 = calcLifePath(parseInt(p1.month), parseInt(p1.day), parseInt(p1.year))
    const lp2 = calcLifePath(parseInt(p2.month), parseInt(p2.day), parseInt(p2.year))
    const base1 = reduceToBaseNumber(lp1)
    const base2 = reduceToBaseNumber(lp2)
    const compat = getCompatibility(base1, base2)
    setResult({
      lp1, lp2,
      compat,
      lp1Info: lookupByNumber(lifePathData, lp1),
      lp2Info: lookupByNumber(lifePathData, lp2),
    })
  }

  if (!isActive) return null

  const cfg  = result ? LEVEL_CONFIG[result.compat?.level] || LEVEL_CONFIG[COMPATIBILITY_LEVEL.CHALLENGE] : null
  const c1   = result ? getNumberColor(result.lp1) : null
  const c2   = result ? getNumberColor(result.lp2) : null

  return (
    <section id="compatibility" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-600/10 border border-rose-500/20 flex-shrink-0">
          <GiHeartKey className="text-2xl text-rose-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Love Compatibility</h2>
          <p className="text-sm text-white/45 mt-1">Enter two birthdates to discover your numerological compatibility — and why.</p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:divide-x sm:divide-white/8">
            <PersonForm label="Person 1" state={p1} setState={setP1} />
            <div className="sm:pl-8">
              <PersonForm label="Person 2" state={p2} setState={setP2} />
            </div>
          </div>
          {error && <p className="mt-4 text-sm text-rose-400">⚠ {error}</p>}
          <button onClick={check} className="btn-cosmic w-full mt-6 flex items-center justify-center gap-2">
            <GiHeartKey className="text-lg" /> Check Compatibility
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <button onClick={() => setResult(null)} className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
              <FiRefreshCw className="text-sm" /> Try Another Pair
            </button>
            <ShareButton targetRef={cardRef} filename="love-compatibility" />
          </div>

          <div ref={cardRef} className="space-y-6 p-1">
            <div
              className={`cosmic-border neumorphic p-6 sm:p-8 bg-gradient-to-br ${cfg.bg} border ${cfg.border}`}
            >
              <div className="flex items-center justify-center gap-6 sm:gap-12 mb-6">
                <div className="text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-3xl mx-auto border-2 mb-2"
                    style={{ borderColor: c1.from, background: `radial-gradient(circle, ${c1.from}30, ${c1.to}10)`,
                             color: c1.text, boxShadow: `0 0 30px ${c1.glow}`, textShadow: `0 0 14px ${c1.glow}` }}
                  >
                    {result.lp1}
                  </div>
                  <p className="text-xs text-white/40">{result.lp1Info?.title}</p>
                </div>

                <div className="text-4xl heart-beat">💜</div>

                <div className="text-center">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center font-display font-black text-3xl mx-auto border-2 mb-2"
                    style={{ borderColor: c2.from, background: `radial-gradient(circle, ${c2.from}30, ${c2.to}10)`,
                             color: c2.text, boxShadow: `0 0 30px ${c2.glow}`, textShadow: `0 0 14px ${c2.glow}` }}
                  >
                    {result.lp2}
                  </div>
                  <p className="text-xs text-white/40">{result.lp2Info?.title}</p>
                </div>
              </div>

              <p className="text-center font-display font-bold text-lg mb-4" style={{ color: cfg.color }}>
                {cfg.label}
              </p>

              <div className="w-full max-w-xs mx-auto">
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{ width: `${cfg.pct}%`, background: `linear-gradient(90deg, ${cfg.bar}, ${cfg.bar}aa)`,
                             boxShadow: `0 0 12px ${cfg.bar}80` }}
                  />
                </div>
                <p className="text-center text-xs text-white/30 mt-1">{cfg.pct}% natural compatibility</p>
              </div>
            </div>

            {(isMasterNumber(result.lp1) || isMasterNumber(result.lp2)) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {isMasterNumber(result.lp1) && <MasterNumberBadge number={result.lp1} />}
                {isMasterNumber(result.lp2) && <MasterNumberBadge number={result.lp2} />}
              </div>
            )}

            {result.compat && (
              <>
                <div className="glass-card p-6">
                  <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: cfg.color }}>
                    Why You're {result.compat.level}
                  </p>
                  <p className="text-white/65 text-sm leading-relaxed">{result.compat.description}</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[{lp: result.lp1, info: result.lp1Info, c: c1}, {lp: result.lp2, info: result.lp2Info, c: c2}].map(({ lp, info, c }, i) => (
                    <div key={i} className="neumorphic p-4" style={{ boxShadow: `0 0 20px ${c.glow}20` }}>
                      <p className="text-xs uppercase tracking-widest mb-1" style={{ color: c.text }}>
                        Life Path {lp}
                      </p>
                      <p className="font-display font-bold text-white mb-2">{info?.title}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {info?.keywords.map(k => (
                          <span key={k} className="text-xs px-2 py-0.5 rounded-full border"
                                style={{ borderColor: `${c.from}30`, color: c.text, background: `${c.from}10` }}>
                            {k}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
