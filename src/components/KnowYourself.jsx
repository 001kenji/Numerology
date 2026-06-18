import { useState, useRef } from 'react'
import { GiCrystalBall } from 'react-icons/gi'
import { FiUser, FiCalendar, FiRefreshCw } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import NumberCard from './NumberCard.jsx'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'
import { calcFullChart, getNumberColor, lookupByNumber, isMasterNumber, findRepeatingNumbers, reduceToBaseNumber } from '../utils/numerology.js'
import { lifePathData }    from '../data/lifePathData.js'
import { soulData }        from '../data/soulData.js'
import { personalityData } from '../data/personalityData.js'
import { powerNameData }   from '../data/powerNameData.js'
import { birthDayData }    from '../data/birthDayData.js'
import { attitudeData }    from '../data/attitudeData.js'
import { repeatingNumberData } from '../data/masterNumberData.js'

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December',
]

function SectionTitle({ icon: Icon, title, subtitle }) {
  return (
    <div className="flex items-start gap-4 mb-8">
      <div className="p-3 rounded-xl bg-gradient-to-br from-violet-500/20 to-purple-700/10 border border-purple-500/20 flex-shrink-0">
        <Icon className="text-2xl text-purple-400" />
      </div>
      <div>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">{title}</h2>
        <p className="text-sm text-white/45 mt-1">{subtitle}</p>
      </div>
    </div>
  )
}

function CompatRow({ label, numbers }) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-white/40 w-28 flex-shrink-0">{label}</span>
      <div className="flex gap-1.5 flex-wrap">
        {numbers.map(n => {
          const c = getNumberColor(n)
          return (
            <span
              key={n}
              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border"
              style={{ background: `${c.from}20`, borderColor: `${c.from}40`, color: c.text }}
            >
              {n}
            </span>
          )
        })}
      </div>
    </div>
  )
}

export default function KnowYourself({ isActive }) {
  const [fullName,  setFullName]  = useState('')
  const [birthMonth,setBirthMonth]= useState('')
  const [birthDay,  setBirthDay]  = useState('')
  const [birthYear, setBirthYear] = useState('')
  const [chart,     setChart]     = useState(null)
  const [loading,   setLoading]   = useState(false)
  const [error,     setError]     = useState('')
  const cardRef = useRef(null)

  function validate() {
    if (!fullName.trim())              return 'Please enter your full birth certificate name.'
    if (!birthMonth)                   return 'Please select your birth month.'
    if (!birthDay || birthDay < 1 || birthDay > 31) return 'Please enter a valid birth day (1–31).'
    if (!birthYear || birthYear < 1900 || birthYear > 2030) return 'Please enter a valid birth year.'
    return ''
  }

  function calculate() {
    const err = validate()
    if (err) { setError(err); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const result = calcFullChart(fullName.trim(), parseInt(birthMonth), parseInt(birthDay), parseInt(birthYear))
      setChart(result)
      setLoading(false)
    }, 800)
  }

  function reset() {
    setChart(null)
    setFullName('')
    setBirthMonth('')
    setBirthDay('')
    setBirthYear('')
    setError('')
  }

  if (!isActive) return null

  const lp = chart ? lookupByNumber(lifePathData, chart.lifePath) : null
  const lpBaseNum = chart ? reduceToBaseNumber(chart.lifePath) : null

  const repeating = chart
    ? findRepeatingNumbers([chart.soul, chart.personality, chart.powerName, chart.birthDay, chart.lifePath, chart.attitude])
    : []

  return (
    <section id="know-yourself" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <SectionTitle
        icon={GiCrystalBall}
        title="Know Yourself"
        subtitle="Enter your full birth certificate name and date of birth to reveal your complete numerology chart."
      />

      {!chart && (
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest text-purple-300/80 mb-2">
                <FiUser className="inline mr-1.5 -mt-0.5" />
                Full Birth Certificate Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                placeholder="e.g. John Michael Smith"
                className="cosmic-input"
              />
              <p className="text-xs text-white/25 mt-1.5">Use the exact name on your birth certificate, including middle name.</p>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-purple-300/80 mb-2">
                <FiCalendar className="inline mr-1.5 -mt-0.5" />
                Birth Month
              </label>
              <select
                value={birthMonth}
                onChange={e => setBirthMonth(e.target.value)}
                className="cosmic-input appearance-none cursor-pointer"
              >
                <option value="">Select month…</option>
                {MONTHS.map((m, i) => (
                  <option key={m} value={i + 1}>{m}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-purple-300/80 mb-2">
                Birth Day
              </label>
              <input
                type="number"
                value={birthDay}
                onChange={e => setBirthDay(e.target.value)}
                placeholder="e.g. 15"
                min={1} max={31}
                className="cosmic-input"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-widest text-purple-300/80 mb-2">
                Birth Year
              </label>
              <input
                type="number"
                value={birthYear}
                onChange={e => setBirthYear(e.target.value)}
                placeholder="e.g. 1990"
                min={1900} max={2030}
                className="cosmic-input"
              />
            </div>
          </div>

          {error && (
            <p className="mt-4 text-sm text-rose-400 flex items-center gap-2">
              <span>⚠</span> {error}
            </p>
          )}

          <button
            onClick={calculate}
            disabled={loading}
            className="btn-cosmic w-full mt-6 flex items-center justify-center gap-2 text-base"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Calculating your chart…
              </>
            ) : (
              <>
                <HiSparkles className="text-lg" />
                Reveal My Numerology Chart
              </>
            )}
          </button>
        </div>
      )}

      {chart && (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-display text-xl text-white/80">
              Chart for <span className="text-purple-300">{fullName}</span>
            </h3>
            <div className="flex items-center gap-3">
              <ShareButton targetRef={cardRef} filename={`${fullName.replace(/\s+/g,'-')}-numerology-chart`} />
              <button onClick={reset} className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
                <FiRefreshCw className="text-sm" /> New Reading
              </button>
            </div>
          </div>

          <div ref={cardRef} className="space-y-6 p-1">
            {lp && (
              <div
                className="cosmic-border slide-in-up stagger-1 neumorphic p-6 sm:p-8 relative overflow-hidden"
                style={{ boxShadow: `0 0 60px ${lp.glow || 'rgba(139,92,246,0.2)'}` }}
              >
                <div className="absolute inset-0 pointer-events-none"
                     style={{ background: `radial-gradient(ellipse at 70% 20%, ${lp.glow || 'rgba(139,92,246,0.08)'} 0%, transparent 70%)` }} />

                <div className="relative flex flex-col sm:flex-row gap-6 items-start">
                  <div
                    className={`flex-shrink-0 w-24 h-24 rounded-2xl flex flex-col items-center justify-center bg-gradient-to-br ${lp.color} shadow-lg`}
                    style={{ boxShadow: `0 8px 40px ${lp.glow}` }}
                  >
                    <span className="font-display font-black text-4xl text-white">{chart.lifePath}</span>
                  </div>

                  <div className="flex-1">
                    <p className="text-xs uppercase tracking-widest text-purple-300/60 mb-1">
                      Life Path Number {isMasterNumber(chart.lifePath) && '(Master Number)'}
                    </p>
                    <h3 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">{lp.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {lp.keywords.map(k => (
                        <span key={k} className="text-xs px-2.5 py-1 rounded-full glass border-purple-500/20 text-purple-300/80">
                          {k}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-white/60 leading-relaxed whitespace-pre-line">{lp.description}</p>
                  </div>
                </div>

                {isMasterNumber(chart.lifePath) && (
                  <div className="mt-5">
                    <MasterNumberBadge number={chart.lifePath} />
                  </div>
                )}

                <div className="mt-6 pt-6 border-t border-white/8 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-2">Strengths</p>
                    <ul className="space-y-1">
                      {lp.strengths.map(s => (
                        <li key={s} className="text-sm text-white/60 flex items-center gap-2">
                          <span className="text-green-400 text-xs">✓</span> {s}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-2">Challenges</p>
                    <ul className="space-y-1">
                      {lp.challenges.map(c => (
                        <li key={c} className="text-sm text-white/60 flex items-center gap-2">
                          <span className="text-rose-400 text-xs">◈</span> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-2">Number Compatibility</p>
                    <div className="space-y-2">
                      <CompatRow label="Natural Match" numbers={lp.naturalMatch} />
                      <CompatRow label="Compatible"    numbers={lp.compatible} />
                      <CompatRow label="Challenge"     numbers={lp.challenge} />
                    </div>
                  </div>
                </div>

                <blockquote className="mt-5 p-4 rounded-xl bg-purple-500/8 border border-purple-500/15 italic text-sm text-purple-200/70">
                  ❝ {lp.affirmation} ❞
                </blockquote>
              </div>
            )}

            {repeating.length > 0 && (
              <div className="glass-card p-6 slide-in-up stagger-2">
                <p className="text-xs uppercase tracking-widest text-amber-300/70 font-semibold mb-3">
                  ✦ Repeating Numbers in Your Chart
                </p>
                <p className="text-xs text-white/35 mb-4">
                  When a number comes up several times across your chart, its characteristics become magnified —
                  it's "intensely inside you," per the book.
                </p>
                <div className="space-y-3">
                  {repeating.map(({ number, count }) => {
                    const rc = getNumberColor(number)
                    return (
                      <div key={number} className="flex items-start gap-3">
                        <span
                          className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-sm border"
                          style={{ background: `${rc.from}20`, borderColor: `${rc.from}40`, color: rc.text }}
                        >
                          {number}
                        </span>
                        <div>
                          <p className="text-xs font-semibold mb-0.5" style={{ color: rc.text }}>
                            Appears {count}× in your chart
                          </p>
                          <p className="text-sm text-white/55 leading-relaxed">{repeatingNumberData[number]}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberCard
                label="Soul Number"
                number={chart.soul}
                title={lookupByNumber(soulData, chart.soul)?.title || `Soul ${chart.soul}`}
                description={lookupByNumber(soulData, chart.soul)?.description || ''}
                extras={[{ label: 'Core Desires', items: lookupByNumber(soulData, chart.soul)?.desires || [] }]}
                index={0}
              />
              {isMasterNumber(chart.soul) && <MasterNumberBadge number={chart.soul} />}

              <NumberCard
                label="Personality Number"
                number={chart.personality}
                title={lookupByNumber(personalityData, chart.personality)?.title || `Personality ${chart.personality}`}
                description={lookupByNumber(personalityData, chart.personality)?.description || ''}
                extras={[{ label: 'How the World Sees You', items: lookupByNumber(personalityData, chart.personality)?.howWorldSeesYou || [] }]}
                index={1}
              />
              {isMasterNumber(chart.personality) && <MasterNumberBadge number={chart.personality} />}

              <NumberCard
                label="Power Name Number"
                number={chart.powerName}
                title={lookupByNumber(powerNameData, chart.powerName)?.title || `Power Name ${chart.powerName}`}
                description={lookupByNumber(powerNameData, chart.powerName)?.description || ''}
                extras={[{ label: 'Power', items: [lookupByNumber(powerNameData, chart.powerName)?.power || ''] }]}
                index={2}
              />
              {isMasterNumber(chart.powerName) && <MasterNumberBadge number={chart.powerName} />}

              <NumberCard
                label="Birth Day Number"
                number={chart.birthDay}
                title={lookupByNumber(birthDayData, chart.birthDay)?.title || `Birth Day ${chart.birthDay}`}
                description={lookupByNumber(birthDayData, chart.birthDay)?.description || ''}
                extras={[{ label: 'First Impression', items: [lookupByNumber(birthDayData, chart.birthDay)?.impression || ''] }]}
                index={3}
              />

              <NumberCard
                label="Attitude Number"
                number={chart.attitude}
                title={lookupByNumber(attitudeData, chart.attitude)?.title || `Attitude ${chart.attitude}`}
                description={lookupByNumber(attitudeData, chart.attitude)?.description || ''}
                extras={[{ label: 'You Project', items: [lookupByNumber(attitudeData, chart.attitude)?.projection || ''] }]}
                index={4}
                fullWidth={true}
              />
              {isMasterNumber(chart.attitude) && <div className="col-span-full"><MasterNumberBadge number={chart.attitude} /></div>}
            </div>

            {lp && (
              <div className="glass-card p-6 slide-in-up stagger-6">
                <p className="text-xs uppercase tracking-widest text-purple-300/60 mb-3">Ideal Careers for Life Path {lpBaseNum}</p>
                <div className="flex flex-wrap gap-2">
                  {lp.careers.map(c => (
                    <span key={c} className="text-sm px-3 py-1.5 rounded-full glass border border-white/10 text-white/70">
                      {c}
                    </span>
                  ))}
                </div>
                {lp.celebrities && (
                  <p className="mt-4 text-xs text-white/30">
                    Celebrity examples: {lp.celebrities.join(', ')}
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
