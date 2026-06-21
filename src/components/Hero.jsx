import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { GiCrystalBall, GiStaryu, GiHeartKey, GiSpellBook, GiCalendar, GiMagicGate, GiYinYang, GiSunCloud, GiHouse, GiBookCover } from 'react-icons/gi'
import { FiChevronDown } from 'react-icons/fi'

const CATEGORIES = [
  {
    id:    'know-yourself',
    icon:  GiCrystalBall,
    title: 'Know Yourself',
    desc:  'Discover all 6 of your primary numerology numbers from your name & birthdate.',
    bg:    'linear-gradient(135deg,#7c3aed,#4f46e5)',
    glow:  'rgba(139,92,246,0.5)',
    accent:'#a78bfa',
    delay: 0,
  },
  {
    id:    'lucky-numbers',
    icon:  GiStaryu,
    title: 'Lucky Numbers',
    desc:  'Uncover your luckiest days, months, colors, and power numbers.',
    bg:    'linear-gradient(135deg,#d97706,#f59e0b)',
    glow:  'rgba(245,158,11,0.5)',
    accent:'#fbbf24',
    delay: 80,
  },
  {
    id:    'compatibility',
    icon:  GiHeartKey,
    title: 'Love Compatibility',
    desc:  'Find out how you and another person are numerologically matched.',
    bg:    'linear-gradient(135deg,#be185d,#ec4899)',
    glow:  'rgba(244,114,182,0.5)',
    accent:'#f9a8d4',
    delay: 160,
  },
  {
    id:    'name-analyzer',
    icon:  GiSpellBook,
    title: 'Name Analyzer',
    desc:  'Reveal the vibration of any name — for business, baby, or rebrand.',
    bg:    'linear-gradient(135deg,#0e7490,#06b6d4)',
    glow:  'rgba(34,211,238,0.5)',
    accent:'#67e8f9',
    delay: 240,
  },
  {
    id:    'personal-year',
    icon:  GiCalendar,
    title: 'Personal Year',
    desc:  'Know exactly which phase of your 9-year cycle you are in right now.',
    bg:    'linear-gradient(135deg,#065f46,#10b981)',
    glow:  'rgba(52,211,153,0.5)',
    accent:'#6ee7b7',
    delay: 320,
  },
  {
    id:    'career-guide',
    icon:  GiMagicGate,
    title: 'Career Guide',
    desc:  'Find careers that align perfectly with your Life Path energy.',
    bg:    'linear-gradient(135deg,#7e22ce,#d946ef)',
    glow:  'rgba(232,121,249,0.5)',
    accent:'#f0abfc',
    delay: 400,
  },
  {
    id:    'intensity-number',
    icon:  GiYinYang,
    title: 'Intensity Number',
    desc:  'Find the number hidden most often in your name — your hidden agenda.',
    bg:    'linear-gradient(135deg,#6d28d9,#c4b5fd)',
    glow:  'rgba(196,181,253,0.5)',
    accent:'#c4b5fd',
    delay: 480,
  },
  {
    id:    'daily-guide',
    icon:  GiSunCloud,
    title: 'Daily Number Guide',
    desc:  'Live each day by the numbers — a 31-day calendar straight from the book.',
    bg:    'linear-gradient(135deg,#b45309,#fde047)',
    glow:  'rgba(253,224,71,0.5)',
    accent:'#fde047',
    delay: 560,
  },
  {
    id:    'location-numbers',
    icon:  GiHouse,
    title: 'Home, Phone & Hotel',
    desc:  'Decode your address, phone number, hotel room — and your place of residence.',
    bg:    'linear-gradient(135deg,#047857,#6ee7b7)',
    glow:  'rgba(110,231,183,0.5)',
    accent:'#6ee7b7',
    delay: 640,
  },
  {
    id:    'glossary',
    icon:  GiBookCover,
    title: 'Numerology Glossary',
    desc:  'New here? Learn exactly what every number and term means.',
    bg:    'linear-gradient(135deg,#4338ca,#a5b4fc)',
    glow:  'rgba(165,180,252,0.5)',
    accent:'#a5b4fc',
    delay: 720,
  },
]

const FLOATING_NUMS = [
  { n:'1', left:'8%',  top:'18%', size:96, opacity:0.06, delay:'0s',   dur:'7s'  },
  { n:'9', left:'88%', top:'12%', size:112,opacity:0.05, delay:'1s',   dur:'9s'  },
  { n:'3', left:'5%',  top:'65%', size:80, opacity:0.07, delay:'2s',   dur:'6s'  },
  { n:'7', left:'92%', top:'72%', size:128,opacity:0.04, delay:'0.5s', dur:'11s' },
  { n:'5', left:'50%', top:'5%',  size:112,opacity:0.05, delay:'1.5s', dur:'8s'  },
  { n:'2', left:'78%', top:'45%', size:96, opacity:0.06, delay:'3s',   dur:'10s' },
  { n:'8', left:'18%', top:'88%', size:80, opacity:0.05, delay:'2.5s', dur:'7s'  },
  { n:'4', left:'62%', top:'90%', size:96, opacity:0.06, delay:'1s',   dur:'9s'  },
  { n:'6', left:'30%', top:'40%', size:72, opacity:0.04, delay:'4s',   dur:'12s' },
]

export default function Hero({ activeSection }) {
  const titleRef = useRef(null)

  useEffect(() => {
    const cards = document.querySelectorAll('.category-card')
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.05 }
    )
    cards.forEach(c => io.observe(c))
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="hero"
      style={{ position:'relative', minHeight:'100vh', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', paddingTop:40, paddingBottom:64, paddingLeft:16, paddingRight:16, overflow:'hidden' }}
    >
      {/* Hero ambient glow */}
      <div className="hero-glow" aria-hidden="true" />

      {/* Floating number decorations */}
      {FLOATING_NUMS.map((f, i) => (
        <span
          key={i}
          aria-hidden="true"
          style={{
            position:       'absolute',
            left:            f.left,
            top:             f.top,
            fontSize:        f.size,
            opacity:         f.opacity,
            color:           '#8b5cf6',
            fontFamily:     'Cinzel,Georgia,serif',
            fontWeight:      900,
            pointerEvents:  'none',
            userSelect:     'none',
            animationDelay:  f.delay,
            animationDuration: f.dur,
            animation:      `float ${f.dur} ease-in-out ${f.delay} infinite`,
          }}
        >
          {f.n}
        </span>
      ))}

      {/* ── Title block ── */}
      <div ref={titleRef} style={{ position:'relative', zIndex:10, textAlign:'center', marginBottom:56, maxWidth:768, margin:'0 auto 56px' }}>
        {/* Orbital ring decoration */}
        <div style={{ position:'relative', width:112, height:112, margin:'0 auto 32px' }}>
          <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'1px solid rgba(139,92,246,0.3)' }} className="animate-spin-slow" />
          <div style={{ position:'absolute', inset:12, borderRadius:'50%', border:'1px solid rgba(6,182,212,0.2)', animation:'spin-slow 14s linear infinite reverse' }} />
          <div style={{
            position:'absolute', inset:24, borderRadius:'50%',
            background:'linear-gradient(135deg,rgba(109,40,217,0.4),rgba(6,182,212,0.2))',
            backdropFilter:'blur(4px)', border:'1px solid rgba(255,255,255,0.1)',
            display:'flex', alignItems:'center', justifyContent:'center',
          }}>
            <span style={{ fontSize:32, textShadow:'0 0 30px rgba(139,92,246,0.9)' }}>✦</span>
          </div>
        </div>

        <p style={{ fontFamily:'Cinzel,Georgia,serif', fontSize:11, letterSpacing:'0.4em', color:'rgba(167,139,250,0.8)', textTransform:'uppercase', marginBottom:12 }}>
          Glynis Has Your Number
        </p>

        <h1 style={{ fontFamily:'Cinzel,Georgia,serif', fontWeight:900, lineHeight:1.15, marginBottom:16 }}>
          <span className="gradient-text" style={{ fontSize:'clamp(2.5rem,8vw,4.5rem)', background:'linear-gradient(135deg,#ddd6fe,#f0abfc,#a5f3fc)', backgroundClip:'text', WebkitBackgroundClip:'text', color:'transparent', WebkitTextFillColor:'transparent', display:'block' }}>
            The Numbers
          </span>
          <span style={{ fontSize:'clamp(2.5rem,8vw,4.5rem)', color:'rgba(255,255,255,0.9)', display:'block' }}>
            Never Lie
          </span>
        </h1>

        <p style={{ fontSize:18, color:'rgba(255,255,255,0.5)', maxWidth:480, margin:'0 auto 24px', lineHeight:1.7, fontWeight:300 }}>
          Discover your complete Pythagorean numerology chart — your soul, personality,
          life path, lucky numbers, love matches, and the hidden power of your name.
        </p>

        <p style={{ fontSize:11, color:'rgba(255,255,255,0.3)', letterSpacing:'0.2em', textTransform:'uppercase' }}>
          Choose a reading below
        </p>
        <FiChevronDown style={{ margin:'8px auto 0', color:'rgba(139,92,246,0.5)', display:'block' }} className="animate-bounce" />
      </div>

      {/* ── Category cards grid ── */}
      <div style={{
        position:'relative', zIndex:10, width:'100%', maxWidth:960, margin:'0 auto',
        display:'grid',
        gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))',
        gap:20, padding:'0 8px',
      }}>
        {CATEGORIES.map((cat) => {
          const Icon    = cat.icon
          const isActive = activeSection === cat.id

          return (
            <Link
              key={cat.id}
              to={isActive ? '/' : `/${cat.id}`}
              onClick={() => {
                if (!isActive) {
                  setTimeout(() => {
                    document.getElementById(cat.id)?.scrollIntoView({ behavior:'smooth', block:'start' })
                  }, 120)
                }
              }}
              className="category-card reveal"
              style={{
                display:'block',
                animationDelay: `${cat.delay}ms`,
                outline: isActive ? `2px solid rgba(139,92,246,0.6)` : 'none',
                transform: isActive ? 'scale(1.02)' : undefined,
                textDecoration:'none',
              }}
            >
              {/* Card inner glow on active */}
              {isActive && (
                <div style={{ position:'absolute', inset:0, borderRadius:16, boxShadow:`inset 0 0 60px ${cat.glow}`, pointerEvents:'none' }} />
              )}

              {/* Icon */}
              <div style={{
                display:'inline-flex', alignItems:'center', justifyContent:'center',
                width:48, height:48, borderRadius:12,
                background: cat.bg,
                marginBottom:16,
                boxShadow: `0 4px 20px ${cat.glow}`,
                transition:'transform 0.3s',
              }}>
                <Icon style={{ fontSize:24, color:'#fff' }} />
              </div>

              {/* Text */}
              <h3 className="font-display" style={{ fontWeight:700, fontSize:18, color:'#fff', marginBottom:8 }}>
                {cat.title}
              </h3>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.5)', lineHeight:1.6 }}>
                {cat.desc}
              </p>

              {/* Active dot */}
              {isActive && (
                <div style={{
                  position:'absolute', bottom:12, right:12,
                  width:8, height:8, borderRadius:'50%',
                  background: cat.accent,
                }} className="animate-pulse-glow" />
              )}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
