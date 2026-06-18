import { useState, useRef } from 'react'
import { GiHouse } from 'react-icons/gi'
import { FiRefreshCw, FiHome, FiPhone, FiKey, FiGlobe } from 'react-icons/fi'
import {
  houseEnergyData, phoneNumberData, hotelRoomData, calcAddressNumber, locationVibrationData,
} from '../data/locationData.js'
import { getNumberColor, calcLifePath, isMasterNumber, reduceToBaseNumber } from '../utils/numerology.js'
import { getCompatLevel, COMPATIBILITY_LEVEL } from '../data/compatibilityData.js'
import MasterNumberBadge from './MasterNumberBadge.jsx'
import ShareButton from './ShareButton.jsx'

const TABS = [
  { id: 'address', label: 'Home Address', icon: FiHome,  placeholder: 'e.g. 1000 Park Street, Apt 8', data: houseEnergyData },
  { id: 'phone',   label: 'Phone Number',  icon: FiPhone, placeholder: 'e.g. 497-2598 (no area code)', data: phoneNumberData },
  { id: 'hotel',   label: 'Hotel Room',    icon: FiKey,   placeholder: 'e.g. 562', data: hotelRoomData },
  { id: 'travel',  label: 'Place of Residence', icon: FiGlobe, placeholder: 'e.g. Paris, France', data: locationVibrationData },
]

const LEVEL_COLOR = {
  [COMPATIBILITY_LEVEL.NATURAL_MATCH]: '#a78bfa',
  [COMPATIBILITY_LEVEL.COMPATIBLE]:    '#67e8f9',
  [COMPATIBILITY_LEVEL.CHALLENGE]:     '#fbbf24',
  [COMPATIBILITY_LEVEL.TOXIC]:         '#f87171',
}

export default function LocationNumbers({ isActive }) {
  const [tab, setTab]         = useState('address')
  const [input, setInput]     = useState('')
  const [result, setResult]   = useState(null)
  const [error, setError]     = useState('')
  // Optional Life Path comparison
  const [month, setMonth]     = useState('')
  const [day, setDay]         = useState('')
  const [year, setYear]       = useState('')
  const cardRef = useRef(null)

  function analyze() {
    if (!input.trim()) { setError('Please enter a number or address to analyze.'); return }
    setError('')
    const num = calcAddressNumber(input)
    let lifePathCompare = null
    if (month && day && year) {
      const lp = calcLifePath(parseInt(month), parseInt(day), parseInt(year))
      const level = getCompatLevel(reduceToBaseNumber(lp), reduceToBaseNumber(num))
      lifePathCompare = { lp, level }
    }
    setResult({ input: input.trim(), num, lifePathCompare })
  }

  if (!isActive) return null

  const activeTab = TABS.find(t => t.id === tab)
  const c = result ? getNumberColor(result.num) : null
  const isStructured = tab === 'address' || tab === 'travel'
  const dataEntry = result ? (isStructured ? activeTab.data[result.num] || activeTab.data[reduceToBaseNumber(result.num)] : activeTab.data[reduceToBaseNumber(result.num)]) : null
  const description = result ? (isStructured ? dataEntry?.description : dataEntry) : null
  const summary = result && isStructured ? dataEntry?.summary : null
  const examples = result && tab === 'travel' ? dataEntry?.examples : null

  return (
    <section id="location-numbers" style={{ position:'relative', zIndex:10, maxWidth:896, margin:'0 auto', padding:'64px 16px' }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:16, marginBottom:32 }}>
        <div style={{ padding:12, borderRadius:12, background:'linear-gradient(135deg,rgba(110,231,183,0.2),rgba(5,150,105,0.1))', border:'1px solid rgba(110,231,183,0.2)', flexShrink:0 }}>
          <GiHouse style={{ fontSize:24, color:'#6ee7b7' }} />
        </div>
        <div>
          <h2 className="font-display" style={{ fontWeight:700, fontSize:28, color:'#fff' }}>Home, Phone, Hotel &amp; Place of Residence</h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginTop:4 }}>
            Every address, phone number, hotel room, and place you live carries its own vibration — see what yours says, and how it matches your Life Path.
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
        {TABS.map(t => {
          const Icon = t.icon
          const isActiveTab = tab === t.id
          return (
            <button
              key={t.id}
              onClick={() => { setTab(t.id); setResult(null); setInput('') }}
              style={{
                display:'flex', alignItems:'center', gap:6,
                padding:'8px 16px', borderRadius:999,
                fontSize:13, fontWeight:600,
                border: isActiveTab ? '1px solid rgba(110,231,183,0.5)' : '1px solid rgba(255,255,255,0.08)',
                background: isActiveTab ? 'rgba(110,231,183,0.12)' : 'rgba(255,255,255,0.03)',
                color: isActiveTab ? '#6ee7b7' : 'rgba(255,255,255,0.5)',
                cursor:'pointer', transition:'all 0.2s',
              }}
            >
              <Icon /> {t.label}
            </button>
          )
        })}
      </div>

      {!result ? (
        <div className="glass-card" style={{ padding:32 }}>
          <label style={{ display:'block', fontSize:11, fontWeight:600, letterSpacing:'0.1em', textTransform:'uppercase', color:'rgba(110,231,183,0.8)', marginBottom:8 }}>
            {activeTab.label}
          </label>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && analyze()}
            placeholder={activeTab.placeholder}
            className="cosmic-input"
          />
          <p style={{ fontSize:12, color:'rgba(255,255,255,0.25)', marginTop:6 }}>
            {tab === 'address' && 'Enter your street number and apartment/unit if you have one — letters count too (e.g. "320-B").'}
            {tab === 'phone'   && 'Enter just the 7-digit number, no area code.'}
            {tab === 'hotel'   && 'Enter the hotel room number as it appears on the door.'}
            {tab === 'travel'  && 'Enter any country, state, or city name — we\'ll calculate its vibration from the letters.'}
          </p>

          {/* Optional Life Path comparison */}
          <div style={{ marginTop:24, paddingTop:20, borderTop:'1px solid rgba(255,255,255,0.06)' }}>
            <p style={{ fontSize:12, color:'rgba(255,255,255,0.4)', marginBottom:10 }}>
              Optional: compare against your Life Path Number
            </p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10 }}>
              <input type="number" placeholder="Month" min={1} max={12} value={month} onChange={e=>setMonth(e.target.value)} className="cosmic-input" style={{ fontSize:13 }} />
              <input type="number" placeholder="Day" min={1} max={31} value={day} onChange={e=>setDay(e.target.value)} className="cosmic-input" style={{ fontSize:13 }} />
              <input type="number" placeholder="Year" min={1900} max={2030} value={year} onChange={e=>setYear(e.target.value)} className="cosmic-input" style={{ fontSize:13 }} />
            </div>
          </div>

          {error && <p style={{ fontSize:13, color:'#f87171', marginTop:12 }}>⚠ {error}</p>}

          <button
            onClick={analyze}
            className="btn-cosmic"
            style={{ width:'100%', marginTop:20, background:'linear-gradient(135deg,#059669,#6ee7b7)' }}
          >
            Reveal the Vibration
          </button>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', gap:12, flexWrap:'wrap' }}>
            <button onClick={() => setResult(null)} className="btn-ghost" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, padding:'8px 16px' }}>
              <FiRefreshCw /> Check Another
            </button>
            <ShareButton targetRef={cardRef} filename={`${tab}-number-vibration`} />
          </div>

          <div ref={cardRef} className="cosmic-border neumorphic" style={{ padding:28, boxShadow:`0 0 40px ${c.glow}25` }}>
            <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:16 }}>
              <div style={{
                width:60, height:60, borderRadius:16, flexShrink:0,
                display:'flex', alignItems:'center', justifyContent:'center',
                background:`radial-gradient(circle, ${c.from}35, ${c.to}10)`,
                color:c.text, fontFamily:'Cinzel,serif', fontWeight:900, fontSize:24,
                boxShadow:`0 0 24px ${c.glow}`, textShadow:`0 0 12px ${c.glow}`,
              }}>
                {result.num}
              </div>
              <div>
                <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.08em', color:c.text, opacity:0.7 }}>
                  {activeTab.label}: "{result.input}"
                </p>
                <p className="font-display" style={{ fontWeight:700, fontSize:18, color:'#fff' }}>
                  {summary || `A ${result.num} Vibration`}
                </p>
              </div>
            </div>

            <p style={{ fontSize:14, color:'rgba(255,255,255,0.65)', lineHeight:1.75 }}>
              {description}
            </p>

            {examples && (
              <div style={{ marginTop:16, display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))', gap:12 }}>
                {Object.entries(examples).map(([cat, list]) => (
                  <div key={cat}>
                    <p style={{ fontSize:11, textTransform:'uppercase', letterSpacing:'0.05em', color:c.text, opacity:0.6, marginBottom:6 }}>
                      {cat}
                    </p>
                    <p style={{ fontSize:12, color:'rgba(255,255,255,0.45)', lineHeight:1.6 }}>
                      {list.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {isMasterNumber(result.num) && (
              <div style={{ marginTop:14 }}>
                <MasterNumberBadge number={result.num} />
              </div>
            )}

            {result.lifePathCompare && (
              <div style={{
                marginTop:18, padding:16, borderRadius:12,
                background:`${LEVEL_COLOR[result.lifePathCompare.level]}10`,
                border:`1px solid ${LEVEL_COLOR[result.lifePathCompare.level]}30`,
              }}>
                <p style={{ fontSize:12, textTransform:'uppercase', letterSpacing:'0.05em', color:LEVEL_COLOR[result.lifePathCompare.level], marginBottom:6, fontWeight:700 }}>
                  vs. Your Life Path {result.lifePathCompare.lp}: {result.lifePathCompare.level}
                </p>
                <p style={{ fontSize:13, color:'rgba(255,255,255,0.5)' }}>
                  {result.lifePathCompare.level === COMPATIBILITY_LEVEL.NATURAL_MATCH && 'This vibration is naturally matched to your Life Path — an excellent, effortless fit.'}
                  {result.lifePathCompare.level === COMPATIBILITY_LEVEL.COMPATIBLE && 'This vibration is compatible with your Life Path — a workable, supportive fit.'}
                  {result.lifePathCompare.level === COMPATIBILITY_LEVEL.CHALLENGE && 'This vibration is a Challenge to your Life Path. It is not bad, but it will ask more of you to feel at home here.'}
                  {result.lifePathCompare.level === COMPATIBILITY_LEVEL.TOXIC && 'This vibration is considered Toxic to your Life Path — but remember, every number is positive in its own right when you focus on its strengths.'}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
