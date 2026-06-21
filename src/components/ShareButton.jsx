import { useState } from 'react'
import { FiShare2, FiCheck, FiAlertCircle } from 'react-icons/fi'

// Captures the DOM node referenced by `targetRef` as a PNG image and lets the
// user download it or use the native share sheet (on supported devices).
//
// Two html2canvas pitfalls this works around:
// 1. SCROLL OFFSET BUG: by default html2canvas locates the element using the
//    page's current scroll position, so capturing after scrolling down often
//    grabs the wrong vertical slice of the page (showing only one card, with
//    the rest painted as the plain background color). Passing explicit
//    scrollX/scrollY/x/y values fixes this regardless of scroll position.
// 2. HANGING FOREVER: if html2canvas or canvas.toBlob never resolves (some
//    browsers/edge cases), the button would stay stuck on "Preparing..."
//    forever with no feedback. A hard timeout plus a visible error state
//    fixes that.
export default function ShareButton({ targetRef, filename = 'numerology-chart' }) {
  const [status, setStatus] = useState('idle') // idle | busy | done | error

  async function captureCanvas(node) {
    const html2canvas = (await import('html2canvas')).default

    // Wait for web fonts to finish loading so text isn't captured with a
    // fallback font (Cinzel/Inter load from Google Fonts asynchronously).
    if (document.fonts && document.fonts.ready) {
      try { await document.fonts.ready } catch (_) { /* ignore */ }
    }

    return html2canvas(node, {
      backgroundColor: '#0d0d1f',
      scale: 2,
      useCORS: true,
      logging: false,
      // Fix for the scroll-offset bug described above — without this,
      // capturing after scrolling down the page grabs the wrong vertical
      // slice of content.
      scrollX: 0,
      scrollY: -window.scrollY,
    })
  }

  function withTimeout(promise, ms) {
    return Promise.race([
      promise,
      new Promise((_, reject) => setTimeout(() => reject(new Error('Timed out')), ms)),
    ])
  }

  async function handleShare() {
    if (!targetRef?.current || status === 'busy') return
    setStatus('busy')

    try {
      const node = targetRef.current
      const canvas = await withTimeout(captureCanvas(node), 20000)

      const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
      if (!blob) throw new Error('Could not generate image')

      const file = new File([blob], `${filename}.png`, { type: 'image/png' })

      // Try native share sheet first (mobile-friendly)
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: 'My Numerology Chart',
            text: 'Check out my numerology reading from Glynis Has Your Number ✦',
          })
          setStatus('done')
          setTimeout(() => setStatus('idle'), 2000)
          return
        } catch (err) {
          // User cancelled the share sheet, or share failed — fall through to download.
          if (err?.name === 'AbortError') {
            setStatus('idle')
            return
          }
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
      setStatus('done')
      setTimeout(() => setStatus('idle'), 2000)
    } catch (err) {
      console.error('Share failed:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <button
      onClick={handleShare}
      disabled={status === 'busy'}
      className="btn-ghost"
      style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, padding:'8px 16px' }}
    >
      {status === 'busy' && (
        <>
          <span style={{ width:14, height:14, border:'2px solid rgba(255,255,255,0.3)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin-slow 0.8s linear infinite', display:'inline-block' }} />
          Preparing…
        </>
      )}
      {status === 'done' && (<><FiCheck /> Saved!</>)}
      {status === 'error' && (<><FiAlertCircle style={{ color:'#f87171' }} /> Couldn't share — try again</>)}
      {status === 'idle' && (<><FiShare2 /> Share as Image</>)}
    </button>
  )
}
