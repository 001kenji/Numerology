import { useState, useRef } from 'react'
import { GiMagicGate } from 'react-icons/gi'
import { FiRefreshCw, FiBriefcase } from 'react-icons/fi'
import { calcLifePath, getNumberColor, lookupByNumber, isMasterNumber, reduceToBaseNumber } from '../utils/numerology.js'
import { lifePathData } from '../data/lifePathData.js'
import { luckyData }    from '../data/luckyData.js'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

const MONTHS = ['January','February','March','April','May','June',
                 'July','August','September','October','November','December']

// Extended career guidance per Life Path base number (1-9). 11 falls back to 2,
// 22 falls back to 4, since Master Number career energy builds on that base
// with extra capacity, per the book's own treatment of Master Numbers.
const careerGuide = {
  1: {
    workStyle:  'You are a self-starter who thrives in leadership roles. You do your best work with autonomy and minimal supervision. You prefer to pioneer rather than follow.',
    environment:'You need an environment where you can lead, make decisions, and be recognized for your contributions. Corporate politics frustrate you deeply.',
    avoid:      'Being micro-managed, taking orders without reason, working in an overly regimented structure, sitting in cubicles all day.',
    moneyMind:  'You are financially ambitious but can be impulsive with spending. Your best financial years come when you channel your leadership energy into your own ventures.',
    tip:        'Your greatest financial success comes when you work for yourself or run your own department. Never sell yourself short when negotiating salary.',
  },
  2: {
    workStyle:  'You work beautifully in partnerships and collaborative environments. You are the team glue — intuitive, supportive, and emotionally intelligent in the workplace.',
    environment:'You need a harmonious, supportive work environment. Conflict and hostile atmospheres drain you more than any other number.',
    avoid:      'Highly competitive, cutthroat environments. Workplaces that reward aggression over cooperation are wrong for your energy.',
    moneyMind:  'You can be too modest about your financial worth. You tend to undercharge for your services. Work on knowing your value and asking for it.',
    tip:        'Your best career moves often come through partnerships and word-of-mouth referrals. Invest deeply in your professional relationships.',
  },
  3: {
    workStyle:  'You are most productive when you are communicating, creating, and connecting with others. A 3 in a silent cubicle is a tragedy. You need to express yourself.',
    environment:'Creative, upbeat, and social environments. You thrive in industries that value self-expression, entertainment, communication, and beauty.',
    avoid:      'Monotonous, silent, isolated work environments. Numbers-heavy or highly technical fields that require no human interaction.',
    moneyMind:  'You can be inconsistent with finances — abundant one month, struggling the next. Structure your income with savings practices.',
    tip:        'Your voice is your greatest asset. Whether on camera, stage, page, or in meetings — the 3 who speaks up moves up.',
  },
  4: {
    workStyle:  'You are the most reliable, disciplined, and thorough worker of all numbers. You build systems, organize chaos, and follow through completely.',
    environment:'Structured, organized, merit-based environments where hard work is rewarded. You appreciate clear systems and consistent expectations.',
    avoid:      'Disorganized workplaces, lack of structure, last-minute chaos, workplaces that value socializing over substance.',
    moneyMind:  'You are naturally good with money but tend to overwork. Ensure your income grows proportional to your effort — and it will.',
    tip:        'Your reputation for reliability is your most powerful career asset. Protect it at all costs — it opens doors that nothing else can.',
  },
  5: {
    workStyle:  'You need variety, challenge, and stimulation. You are the ultimate multi-tasker and handle multiple projects simultaneously with ease.',
    environment:'Dynamic, fast-paced environments with freedom of movement, travel opportunities, and ever-changing challenges.',
    avoid:      'Fixed routines, rigid 9-to-5 schedules, repetitive tasks, environments that punish spontaneity or curiosity.',
    moneyMind:  'You have an incredible ability to generate income in unconventional ways. But impulsive spending can undo gains. Build a financial safety net.',
    tip:        'Your best career involves freedom of movement — sales, travel, speaking, performance, or entrepreneurship. Constraint kills your productivity.',
  },
  6: {
    workStyle:  'You are the heart of any team — nurturing, responsible, and deeply invested in the wellbeing of colleagues and clients alike.',
    environment:'Environments that center on service, beauty, healing, family, and community. You need to feel that your work truly helps people.',
    avoid:      'Cold, profit-only corporate environments where people are a means to an end. Environments that reward emotional detachment.',
    moneyMind:  'You often undervalue your work because you do it from love. Learning to charge what you\'re worth is your financial breakthrough.',
    tip:        'Your magnetic personality is your career superpower. People hire you, refer you, and champion you because of who you are — not just what you do.',
  },
  7: {
    workStyle:  'You are the researcher, the analyst, the specialist. You go deep rather than wide, and your work is marked by extraordinary thoroughness and insight.',
    environment:'Quiet, focused environments that allow for deep work. Private offices, research labs, studios, or remote work suit you.',
    avoid:      'Open offices, constant interruptions, surface-level work that requires no depth. Also avoid jobs that demand high emotional performance daily.',
    moneyMind:  'You can be inconsistent about money — periods of abundance followed by indifference. Create financial structures that work even when you disengage.',
    tip:        'Your expertise is rare and incredibly valuable. Don\'t give it away cheaply. Specialization is your path to both financial and professional fulfillment.',
  },
  8: {
    workStyle:  'You are the executive, the entrepreneur, the powerhouse. You see the big picture, manage people and resources well, and are driven by achievement.',
    environment:'Professional, results-oriented environments where ambition is valued and financial achievement is recognized.',
    avoid:      'Environments that are politically correct to the point of paralysis, non-profit models where financial performance is frowned on.',
    moneyMind:  'Money is your great lesson — you cycle through abundance and scarcity until you master your relationship with it. Financial mastery is your destiny.',
    tip:        'The 8 who develops emotional intelligence alongside business intelligence becomes unstoppable. Power without heart is hollow — combine both.',
  },
  9: {
    workStyle:  'You work best when your work has meaning and serves a larger purpose. Purely transactional work drains you. You need to feel that what you do matters.',
    environment:'Environments that value compassion, creativity, and humanitarian impact. Arts, healing, teaching, advocacy, and leadership suit you.',
    avoid:      'Purely mercenary environments. Careers that require you to be ruthless, indifferent, or to compromise your deep sense of right and wrong.',
    moneyMind:  'Your giving nature can lead to financial instability. Learn to give from abundance rather than need. Receiving is as spiritual as giving.',
    tip:        'The more authentically you serve others with your unique gifts, the more abundant your life becomes. Your greatest career asset is your heart.',
  },
}

export default function CareerGuide({ isActive }) {
  const [month,   setMonth]   = useState('')
  const [day,     setDay]     = useState('')
  const [year,    setYear]    = useState('')
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const cardRef = useRef(null)

  function guide() {
    if (!month || !day || !year) { setError('Please enter your full birth date.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const lp = calcLifePath(parseInt(month), parseInt(day), parseInt(year))
      const baseLp = reduceToBaseNumber(lp)
      setResult({
        lp,
        baseLp,
        info:  lookupByNumber(lifePathData, lp),
        guide: careerGuide[baseLp],
        lucky: lookupByNumber(luckyData, lp),
      })
      setLoading(false)
    }, 700)
  }

  if (!isActive) return null

  // Guard: never crash if something unexpected is missing
  if (result && (!result.info || !result.guide)) {
    return (
      <section id="career-guide" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
        <p className="text-rose-400">Something went wrong building your career guide. Please try again.</p>
        <button onClick={() => setResult(null)} className="btn-ghost text-sm mt-4">Try Again</button>
      </section>
    )
  }

  const c = result ? getNumberColor(result.lp) : null

  return (
    <section id="career-guide" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-purple-600/10 border border-fuchsia-500/20 flex-shrink-0">
          <GiMagicGate className="text-2xl text-fuchsia-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Career Guide</h2>
          <p className="text-sm text-white/45 mt-1">
            Discover the careers, work environments, and financial patterns aligned with your Life Path.
          </p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-fuchsia-300/80 mb-2">Birth Month</label>
              <select value={month} onChange={e => setMonth(e.target.value)} className="cosmic-input">
                <option value="">Month…</option>
                {MONTHS.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-fuchsia-300/80 mb-2">Birth Day</label>
              <input type="number" value={day} onChange={e => setDay(e.target.value)}
                     placeholder="e.g. 15" min={1} max={31} className="cosmic-input" />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-widest text-fuchsia-300/80 mb-2">Birth Year</label>
              <input type="number" value={year} onChange={e => setYear(e.target.value)}
                     placeholder="e.g. 1990" min={1900} max={2030} className="cosmic-input" />
            </div>
          </div>
          {error && <p className="mt-4 text-sm text-rose-400">⚠ {error}</p>}
          <button onClick={guide} disabled={loading}
                  className="btn-cosmic w-full mt-6 flex items-center justify-center gap-2"
                  style={{ background: 'linear-gradient(135deg, #9333ea, #d946ef)' }}>
            {loading
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Building your guide…</>
              : <><FiBriefcase /> Reveal My Career Guide</>}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <button onClick={() => setResult(null)} className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
              <FiRefreshCw className="text-sm" /> New Reading
            </button>
            <ShareButton targetRef={cardRef} filename="my-career-guide" />
          </div>

          <div ref={cardRef} className="space-y-5 p-1">
            <div
              className="cosmic-border neumorphic p-6 slide-in-up stagger-1 relative overflow-hidden"
              style={{ boxShadow: `0 0 50px ${c.glow}20` }}
            >
              <div className="absolute inset-0 pointer-events-none"
                   style={{ background: `radial-gradient(ellipse at 80% 0%, ${c.glow}15, transparent 60%)` }} />
              <div className="relative flex items-center gap-5">
                <div
                  className="flex-shrink-0 w-16 h-16 rounded-2xl flex items-center justify-center font-display font-black text-3xl border border-white/10"
                  style={{ background: `radial-gradient(circle, ${c.from}35, ${c.to}10)`,
                           color: c.text, boxShadow: `0 0 28px ${c.glow}`, textShadow: `0 0 14px ${c.glow}` }}
                >
                  {result.lp}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-0.5" style={{ color: c.text, opacity: 0.7 }}>
                    Life Path {result.lp} {isMasterNumber(result.lp) && '(Master Number)'}
                  </p>
                  <h3 className="font-display font-bold text-xl text-white">{result.info.title}</h3>
                </div>
              </div>
            </div>

            {isMasterNumber(result.lp) && <MasterNumberBadge number={result.lp} />}

            <div className="neumorphic p-5 slide-in-up stagger-2">
              <p className="text-xs uppercase tracking-widest font-semibold mb-3" style={{ color: c.text }}>
                <FiBriefcase className="inline mr-1.5 -mt-0.5" />
                Ideal Careers
              </p>
              <div className="flex flex-wrap gap-2">
                {result.info.careers.map(career => (
                  <span key={career}
                        className="text-sm px-3 py-1.5 rounded-full border font-medium"
                        style={{ background: `${c.from}12`, borderColor: `${c.from}30`, color: c.text }}>
                    {career}
                  </span>
                ))}
              </div>
            </div>

            {[
              { label: 'Your Work Style',         content: result.guide.workStyle   },
              { label: 'Ideal Work Environment',  content: result.guide.environment },
              { label: 'What to Avoid',           content: result.guide.avoid,  accent: '#f87171' },
              { label: 'Your Money Mindset',      content: result.guide.moneyMind   },
            ].map(({ label, content, accent }, i) => (
              <div key={label} className={`glass-card p-5 slide-in-up stagger-${i + 3}`}>
                <p className="text-xs uppercase tracking-widest font-semibold mb-2"
                   style={{ color: accent || c.text, opacity: 0.8 }}>
                  {label}
                </p>
                <p className="text-sm text-white/60 leading-relaxed">{content}</p>
              </div>
            ))}

            <blockquote
              className="slide-in-up stagger-6 p-5 rounded-2xl border italic text-sm leading-relaxed"
              style={{ background: `${c.from}08`, borderColor: `${c.from}20`, color: c.text }}
            >
              <span className="not-italic font-bold block mb-1.5" style={{ opacity: 0.8 }}>✦ Glynis's Career Tip:</span>
              <span className="text-white/70 not-italic">{result.guide.tip}</span>
            </blockquote>
          </div>
        </div>
      )}
    </section>
  )
}
