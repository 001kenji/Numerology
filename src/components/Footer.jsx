import { FiGithub, FiExternalLink, FiHeart } from 'react-icons/fi'
import { GiCrystalBall } from 'react-icons/gi'

const NUMBERS = [1,2,3,4,5,6,7,8,9]

export default function Footer() {
  return (
    <footer style={{ position:'relative', zIndex:10, marginTop:80, borderTop:'1px solid rgba(255,255,255,0.06)' }}>
      {/* Top glow line */}
      <div style={{
        position:'absolute', top:0, left:'50%', transform:'translateX(-50%)',
        width:'50%', height:1,
        background:'linear-gradient(90deg,transparent,rgba(139,92,246,0.6),transparent)',
      }} />

      <div style={{ maxWidth:960, margin:'0 auto', padding:'56px 16px 40px' }}>
        {/* Number row */}
        <div style={{ display:'flex', justifyContent:'center', gap:12, marginBottom:40, flexWrap:'wrap' }}>
          {NUMBERS.map(n => (
            <div
              key={n}
              className="font-display"
              style={{
                width:32, height:32, borderRadius:'50%',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:13, fontWeight:900,
                border:'1px solid rgba(255,255,255,0.08)',
                color:'rgba(255,255,255,0.2)',
                cursor:'default',
              }}
            >
              {n}
            </div>
          ))}
        </div>

        {/* Main card */}
        <div className="glass-card" style={{ padding:'40px 32px', textAlign:'center', position:'relative', overflow:'hidden' }}>
          <div style={{
            position:'absolute', inset:0, pointerEvents:'none',
            background:'radial-gradient(ellipse at 50% 0%,rgba(139,92,246,0.08) 0%,transparent 70%)',
          }} />

          {/* Logo */}
          <div style={{ position:'relative', width:64, height:64, margin:'0 auto 20px' }}>
            <div style={{ position:'absolute', inset:0, borderRadius:'50%', border:'1px solid rgba(139,92,246,0.25)' }} className="animate-spin-slow" />
            <div style={{ position:'absolute', inset:8, borderRadius:'50%', border:'1px solid rgba(6,182,212,0.15)', animation:'spin-slow 18s linear infinite reverse' }} />
            <div style={{
              position:'absolute', inset:16, borderRadius:'50%',
              background:'linear-gradient(135deg,rgba(109,40,217,0.3),rgba(6,182,212,0.15))',
              backdropFilter:'blur(4px)', border:'1px solid rgba(255,255,255,0.1)',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>
              <GiCrystalBall style={{ fontSize:18, color:'rgba(196,181,253,0.8)' }} />
            </div>
          </div>

          <h3 className="font-display" style={{ fontSize:28, fontWeight:900, color:'rgba(255,255,255,0.9)', marginBottom:4 }}>
            Glynis Has Your Number
          </h3>
          <p style={{ fontSize:13, color:'rgba(255,255,255,0.35)', marginBottom:24, letterSpacing:'0.05em' }}>
            Pythagorean Numerology Portal · Knowledge sourced from the book by Glynis McCants
          </p>

          {/* Divider */}
          <div style={{ width:96, height:1, margin:'0 auto 24px', background:'linear-gradient(90deg,transparent,rgba(139,92,246,0.5),transparent)' }} />

          <p style={{ fontSize:14, color:'rgba(255,255,255,0.4)', marginBottom:16, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
            Designed &amp; built with
            <FiHeart style={{ color:'#f87171' }} className="animate-pulse-glow" />
            by
          </p>

          <p className="font-display" style={{ fontSize:22, fontWeight:700, color:'#fff', marginBottom:20 }}>
            Brian Njuguna
          </p>

          {/* Links */}
          <div style={{ display:'flex', justifyContent:'center', gap:12, flexWrap:'wrap' }}>
            <a
              href="https://briannjuguna.netlify.app"
              target="_blank" rel="noopener noreferrer"
              className="btn-cosmic"
              style={{ display:'inline-flex', alignItems:'center', gap:8, textDecoration:'none', fontSize:14 }}
            >
              <FiExternalLink />Portfolio
            </a>
            <a
              href="https://github.com/001kenji"
              target="_blank" rel="noopener noreferrer"
              className="btn-ghost"
              style={{ display:'inline-flex', alignItems:'center', gap:8, textDecoration:'none', fontSize:14 }}
            >
              <FiGithub />GitHub
            </a>
          </div>

          <p style={{ marginTop:32, fontSize:11, color:'rgba(255,255,255,0.18)', lineHeight:1.7, maxWidth:480, margin:'32px auto 0' }}>
            All numerological content is based on <em>Glynis Has Your Number</em> by Glynis McCants (Hyperion, 2009).
            This portal is an educational tool and is not affiliated with or endorsed by the author.
          </p>
        </div>

        <p style={{ textAlign:'center', fontSize:11, color:'rgba(255,255,255,0.12)', marginTop:24 }}>
          © {new Date().getFullYear()} Brian Njuguna · briannjuguna.netlify.app
        </p>
      </div>
    </footer>
  )
}
