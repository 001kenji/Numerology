import { useEffect, useRef, useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import Background3D    from './components/Background3D.jsx'
import Hero             from './components/Hero.jsx'
import KnowYourself      from './components/KnowYourself.jsx'
import LuckyNumbers       from './components/LuckyNumbers.jsx'
import Compatibility       from './components/Compatibility.jsx'
import NameAnalyzer          from './components/NameAnalyzer.jsx'
import PersonalYear            from './components/PersonalYear.jsx'
import CareerGuide               from './components/CareerGuide.jsx'
import IntensityNumber             from './components/IntensityNumber.jsx'
import DailyGuide                    from './components/DailyGuide.jsx'
import LocationNumbers                 from './components/LocationNumbers.jsx'
import Glossary                          from './components/Glossary.jsx'
import Footer        from './components/Footer.jsx'
import { getRouteByPath } from './data/routes.js'
import { useSEO } from './utils/useSEO.js'

const SECTIONS = [
  'know-yourself','lucky-numbers','compatibility','name-analyzer',
  'personal-year','career-guide','intensity-number','daily-guide',
  'location-numbers','glossary',
]

function ScrollTop() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <button
      onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
      className="glass"
      aria-label="Scroll to top"
      style={{
        position:'fixed', bottom:24, right:24, zIndex:50,
        width:44, height:44, borderRadius:'50%',
        display:'flex', alignItems:'center', justifyContent:'center',
        fontSize:18, color:'#c4b5fd', cursor:'pointer', border:'1px solid rgba(139,92,246,0.3)',
        boxShadow:'0 4px 24px rgba(139,92,246,0.3)',
        transition:'all 0.4s',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      ✦
    </button>
  )
}

function SectionWrapper({ id, activeSection, children }) {
  const ref = useRef(null)
  const isOpen = activeSection === id

  useEffect(() => {
    if (isOpen && ref.current) {
      const t = setTimeout(() => {
        ref.current?.scrollIntoView({ behavior:'smooth', block:'start' })
      }, 80)
      return () => clearTimeout(t)
    }
  }, [isOpen, id])

  if (!isOpen) return null

  return (
    <div
      ref={ref}
      style={{
        position:'relative', zIndex:10,
        borderTop:'1px solid rgba(255,255,255,0.05)',
        animation:'fadeInUp 0.6s cubic-bezier(0.22,1,0.36,1) forwards',
      }}
    >
      <div style={{
        position:'absolute', top:0, left:0, right:0, height:1,
        background:'linear-gradient(90deg,transparent,rgba(139,92,246,0.4),rgba(6,182,212,0.3),transparent)',
      }} />
      <div style={{ maxWidth:896, margin:'0 auto', padding:'20px 16px 0' }}>
        <Link
          to="/"
          style={{
            display:'inline-flex', alignItems:'center', gap:6,
            fontSize:13, color:'rgba(196,181,253,0.7)', textDecoration:'none',
          }}
        >
          ← All Readings
        </Link>
      </div>
      {children}
    </div>
  )
}

export default function App() {
  const location = useLocation()

  // The active section is now DERIVED FROM THE URL rather than local state.
  // Visiting /lucky-numbers directly, refreshing the page, or hitting the
  // browser back/forward buttons all just work, because the URL is the
  // single source of truth for which section is showing.
  const activeSection = SECTIONS.includes(location.pathname.replace(/^\/+/, ''))
    ? location.pathname.replace(/^\/+/, '')
    : null

  const currentRoute = getRouteByPath(location.pathname)
  useSEO({ title: currentRoute.title, description: currentRoute.description, path: currentRoute.path })

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold:0.08, rootMargin:'0px 0px -40px 0px' }
    )
    const els = document.querySelectorAll('.reveal')
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [activeSection])

  return (
    <div className="bg-mystic" style={{ minHeight:'100vh', overflowX:'hidden', position:'relative' }}>
      <Background3D />
      <Hero activeSection={activeSection} />
      {SECTIONS.map(id => (
        <SectionWrapper key={id} id={id} activeSection={activeSection}>
          {id === 'know-yourself'    && <KnowYourself    isActive />}
          {id === 'lucky-numbers'    && <LuckyNumbers     isActive />}
          {id === 'compatibility'    && <Compatibility    isActive />}
          {id === 'name-analyzer'    && <NameAnalyzer     isActive />}
          {id === 'personal-year'    && <PersonalYear     isActive />}
          {id === 'career-guide'     && <CareerGuide      isActive />}
          {id === 'intensity-number' && <IntensityNumber  isActive />}
          {id === 'daily-guide'      && <DailyGuide       isActive />}
          {id === 'location-numbers' && <LocationNumbers  isActive />}
          {id === 'glossary'         && <Glossary         isActive />}
        </SectionWrapper>
      ))}
      <Footer />
      <ScrollTop />
    </div>
  )
}
