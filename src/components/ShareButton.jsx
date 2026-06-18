import { useState } from 'react'
import { FiShare2, FiCheck } from 'react-icons/fi'

// Captures the DOM node referenced by `targetRef` as a PNG image and lets the
// user download it or use the native share sheet (on supported devices).
export default function ShareButton({ targetRef, filename = 'numerology-chart' }) {
  const [busy, setBusy]   = useState(false)
  const [done, setDone]   = useState(false)

  async function handleShare() {
    if (!targetRef?.current || busy) return
    setBusy(true)
    try {
      const html2canvas = (await import('html2canvas')).default
      const node = targetRef.current
      const canvas = await html2canvas(node, {
        backgroundColor: '#0d0d1f',
        scale: 2,
        useCORS: true,
      })

      canvas.toBlob(async (blob) => {
        if (!blob) { setBusy(false); return }
        const file = new File([blob], `${filename}.png`, { type: 'image/png' })

        // Try native share sheet first (mobile-friendly)
        if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({
              files: [file],
              title: 'My Numerology Chart',
              text: 'Check out my numerology reading from Glynis Has Your Number ✦',
            })
            setBusy(false)
            setDone(true)
            setTimeout(() => setDone(false), 2000)
            return
          } catch (err) {
            // user cancelled share sheet — fall through to download
          }
        }

        // Fallback: trigger a download
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${filename}.png`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
        setBusy(false)
        setDone(true)
        setTimeout(() => setDone(false), 2000)
      }, 'image/png')
    } catch (err) {
      console.error('Share failed:', err)
      setBusy(false)
    }
  }

  return (
    <button
      onClick={handleShare}
      disabled={busy}
      className="btn-ghost"
      style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, padding:'8px 16px' }}
    >
      {busy ? (
        <><span style={{ width:14, height:14, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin-slow 0.8s linear infinite', display:'inline-block' }} /> Preparing…</>
      ) : done ? (
        <><FiCheck /> Saved!</>
      ) : (
        <><FiShare2 /> Share as Image</>
      )}
    </button>
  )
}
