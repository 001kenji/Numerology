import { useState, useRef } from 'react'
import { GiSpellBook } from 'react-icons/gi'
import { FiRefreshCw } from 'react-icons/fi'
import { HiSparkles } from 'react-icons/hi'
import { calcSoulNumber, calcPersonalityNumber, calcPowerNameNumber, getNumberColor, lookupByNumber, isMasterNumber } from '../utils/numerology.js'
import { soulData }        from '../data/soulData.js'
import { personalityData } from '../data/personalityData.js'
import { powerNameData }   from '../data/powerNameData.js'
import NumberCard from './NumberCard.jsx'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

export default function NameAnalyzer({ isActive }) {
  const [name,    setName]    = useState('')
  const [purpose, setPurpose] = useState('business')
  const [result,  setResult]  = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const cardRef = useRef(null)

  function analyze() {
    if (!name.trim()) { setError('Please enter a name to analyze.'); return }
    if (name.trim().length < 2) { setError('Name must be at least 2 characters.'); return }
    setError('')
    setLoading(true)
    setTimeout(() => {
      const soul    = calcSoulNumber(name)
      const pers    = calcPersonalityNumber(name)
      const power   = calcPowerNameNumber(name)
      setResult({ name: name.trim(), soul, personality: pers, power })
      setLoading(false)
    }, 700)
  }

  if (!isActive) return null

  const powerColor = result ? getNumberColor(result.power) : null

  return (
    <section id="name-analyzer" className="relative z-10 max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-start gap-4 mb-8">
        <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-600/10 border border-cyan-500/20 flex-shrink-0">
          <GiSpellBook className="text-2xl text-cyan-400" />
        </div>
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">Name Analyzer</h2>
          <p className="text-sm text-white/45 mt-1">
            Reveal the numerological vibration of any name — business, baby, brand, or personal rebrand.
          </p>
        </div>
      </div>

      {!result ? (
        <div className="glass-card p-6 sm:p-8">
          <div className="flex gap-2 mb-6 flex-wrap">
            {['business','baby','personal','rebrand'].map(p => (
              <button
                key={p}
                onClick={() => setPurpose(p)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all duration-300 ${
                  purpose === p
                    ? 'bg-cyan-500 text-white'
                    : 'glass text-white/50 hover:text-white'
                }`}
              >
                {p === 'rebrand' ? 'Re-brand' : p.charAt(0).toUpperCase() + p.slice(1)} Name
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-widest text-cyan-300/80 mb-2">
              {purpose === 'business' ? 'Business / Brand Name' :
               purpose === 'baby'     ? 'Baby\'s Full Name'     :
               purpose === 'rebrand'  ? 'New Name to Try'       :
               'Name to Analyze'}
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder={
                purpose === 'business' ? 'e.g. Stellar Minds LLC'    :
                purpose === 'baby'     ? 'e.g. Luna Marie Johnson'    :
                purpose === 'rebrand'  ? 'e.g. Victoria'              :
                'Enter the name…'
              }
              onKeyDown={e => e.key === 'Enter' && analyze()}
              className="cosmic-input"
            />
            <p className="text-xs text-white/25 mt-1.5">
              {purpose === 'business'
                ? 'Use the full official business name.'
                : purpose === 'baby'
                ? 'Include first, middle, and last name as it will appear on the birth certificate.'
                : 'Enter the exact name or spelling you are considering.'}
            </p>
          </div>

          {error && <p className="mt-4 text-sm text-rose-400">⚠ {error}</p>}

          <button onClick={analyze} disabled={loading}
                  className="btn-cosmic w-full mt-6 flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg, #0891b2, #06b6d4)' }}>
            {loading
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing…</>
              : <><HiSparkles /> Analyze This Name</>}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <h3 className="font-display text-xl text-white">
              Analysis for <span className="text-cyan-300">"{result.name}"</span>
            </h3>
            <div className="flex items-center gap-3">
              <ShareButton targetRef={cardRef} filename={`${result.name.replace(/\s+/g,'-')}-name-analysis`} />
              <button onClick={() => setResult(null)} className="btn-ghost text-sm flex items-center gap-1.5 px-4 py-2">
                <FiRefreshCw className="text-sm" /> Analyze Another
              </button>
            </div>
          </div>

          <div ref={cardRef} className="space-y-6 p-1">
            <div
              className="cosmic-border neumorphic p-6 sm:p-8 relative overflow-hidden slide-in-up"
              style={{ boxShadow: `0 0 50px ${powerColor.glow}30` }}
            >
              <div className="absolute inset-0 pointer-events-none"
                   style={{ background: `radial-gradient(ellipse at 80% 20%, ${powerColor.glow}15, transparent 60%)` }} />
              <div className="relative flex items-start gap-6">
                <div
                  className="flex-shrink-0 w-20 h-20 rounded-2xl flex items-center justify-center font-display font-black text-4xl border border-white/10"
                  style={{ background: `radial-gradient(circle, ${powerColor.from}30, ${powerColor.to}10)`,
                           color: powerColor.text, boxShadow: `0 0 30px ${powerColor.glow}`,
                           textShadow: `0 0 16px ${powerColor.glow}` }}
                >
                  {result.power}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-cyan-300/60 mb-1">
                    Power Name Number {isMasterNumber(result.power) && '(Master Number)'}
                  </p>
                  <h3 className="font-display font-bold text-xl text-white mb-2">
                    {lookupByNumber(powerNameData, result.power)?.title}
                  </h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    {lookupByNumber(powerNameData, result.power)?.description}
                  </p>
                  <p className="mt-3 text-xs font-semibold" style={{ color: powerColor.text }}>
                    Power: {lookupByNumber(powerNameData, result.power)?.power}
                  </p>
                </div>
              </div>
            </div>

            {isMasterNumber(result.power) && <MasterNumberBadge number={result.power} />}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <NumberCard
                label="Soul Number of Name"
                number={result.soul}
                title={lookupByNumber(soulData, result.soul)?.title || `Soul ${result.soul}`}
                description={lookupByNumber(soulData, result.soul)?.description || ''}
                extras={[{ label: 'Inner Drive', items: lookupByNumber(soulData, result.soul)?.desires || [] }]}
                index={0}
              />
              {isMasterNumber(result.soul) && <MasterNumberBadge number={result.soul} />}

              <NumberCard
                label="Personality of Name"
                number={result.personality}
                title={lookupByNumber(personalityData, result.personality)?.title || `Personality ${result.personality}`}
                description={lookupByNumber(personalityData, result.personality)?.description || ''}
                extras={[{ label: 'First Impression', items: lookupByNumber(personalityData, result.personality)?.howWorldSeesYou || [] }]}
                index={1}
              />
              {isMasterNumber(result.personality) && <MasterNumberBadge number={result.personality} />}
            </div>

            <div className="glass-card p-5 border border-cyan-500/15">
              <p className="text-xs uppercase tracking-widest text-cyan-400/70 font-semibold mb-2">✦ Glynis's Guidance</p>
              <p className="text-sm text-white/60 leading-relaxed">
                The ideal name for a {purpose} should have a Power Name Number that is a{' '}
                <span className="text-cyan-300 font-semibold">Natural Match or Compatible</span> with your
                Life Path Number. A Power Name Number that is a <span className="text-rose-300 font-semibold">Challenge</span>{' '}
                to your Life Path can create unnecessary struggle. Use the Know Yourself tool above to find your Life Path,
                then compare it with this name's Power Name Number {result.power} to see if they're compatible.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
