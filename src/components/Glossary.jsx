import { useState } from 'react'
import { GiBookCover } from 'react-icons/gi'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'

const GLOSSARY = [
  {
    term: 'Life Path Number',
    color: '#a78bfa',
    short: 'The most important number in your chart.',
    full:
      'Describes the path your life must take in order for you to be happy. This is the most important number in your personal Numerology. It is calculated from your full date of birth (month + day + year, each reduced and then added together).',
  },
  {
    term: 'Soul Number',
    color: '#67e8f9',
    short: 'What you feel inside — not necessarily what people see.',
    full:
      'Describes what you feel inside. People may not see this part of your character, but you feel it. It is calculated from the VOWELS in the name you go by — this is the part of you that craves fulfillment from within.',
  },
  {
    term: 'Personality Number',
    color: '#fbbf24',
    short: 'The face you show the world.',
    full:
      'Describes how people will perceive you — it is what you show the world. It is calculated from the CONSONANTS in the name you go by. Think of it as the mask or first impression people form before they really know you.',
  },
  {
    term: 'Power Name Number',
    color: '#6ee7b7',
    short: 'The strength of your name — your most important name number.',
    full:
      'Describes the strength of your name. It is the most important number in your name, calculated by adding together ALL the letters (vowels + consonants) in the name you go by — essentially your Soul Number and Personality Number combined.',
  },
  {
    term: 'Birth Day Number',
    color: '#f9a8d4',
    short: 'The way others see you, just from your birth day.',
    full:
      'Describes the way others see you. It is simply the day of the month you were born, reduced to a single digit (with 11 and 22 preserved as Master Numbers). It reveals your natural first impression.',
  },
  {
    term: 'Attitude Number',
    color: '#fb923c',
    short: 'The first impression people get when talking to you.',
    full:
      'A secondary, but still very important, number that describes your general attitude toward life — the first impression people have when talking to you. It is calculated by adding your birth month + birth day together and reducing.',
  },
  {
    term: 'Master Numbers (11 & 22)',
    color: '#fde68a',
    short: 'Powerful numbers that carry extra spiritual responsibility.',
    full:
      'When any calculation reduces to 11 or 22 instead of continuing down to a single digit, it is kept as a Master Number. Being a Master Number means you have the power to make a difference, and your time on this earth can be used for a higher purpose. The 11 is the most intuitive number; the 22 is the Master Builder, capable of turning grand visions into reality.',
  },
  {
    term: 'Repeating Numbers',
    color: '#f87171',
    short: 'When the same number shows up more than once in your chart.',
    full:
      'When a number comes up several times across your six core numbers — and especially if it matches your Life Path — its characteristics become magnified, or "intensely inside you." Elizabeth Taylor, for example, was a triple 8, which Glynis says explains her love of flawless diamonds and quality.',
  },
  {
    term: 'Intensity Number',
    color: '#c4b5fd',
    short: 'The number hidden most often inside the letters of your name.',
    full:
      'When you break down a name, every letter has a number — whatever number comes up the most often is your Intensity Number, because it is "intensely inside you." Glynis calls this someone\'s hidden agenda — the final ingredient you might miss just from looking at someone\'s birthday and name.',
  },
  {
    term: 'Personal Year Number',
    color: '#86efac',
    short: 'Which of 9 yearly "seasons" you are living through right now.',
    full:
      'Calculated from your Attitude Number (birth month + day) combined with the World Year Number (the current calendar year, reduced). Each Personal Year, 1 through 9, carries its own theme — from new beginnings (1) all the way to release and completion (9) — before the cycle begins again.',
  },
  {
    term: 'World Year Number',
    color: '#93c5fd',
    short: 'The vibration of the current calendar year for everyone.',
    full:
      'The number that the current calendar year breaks down to (for example, 2 + 0 + 2 + 6 for the year 2026). This number sets a collective tone that influences everyone on the planet that year, regardless of their personal numbers.',
  },
  {
    term: 'Natural Match / Compatible / Challenge / Toxic',
    color: '#fca5a5',
    short: 'The four levels of compatibility between any two numbers.',
    full:
      'Every Life Path Number has a built-in relationship to every other one. A Natural Match means an instant, effortless rapport. Compatible means a good, workable relationship. Challenge means real but surmountable differences. Toxic means the two numbers clash most sharply — though Glynis stresses that with awareness and effort, "there really is no such thing as a truly Toxic number."',
  },
]

export default function Glossary({ isActive }) {
  const [openIndex, setOpenIndex] = useState(null)

  if (!isActive) return null

  return (
    <section id="glossary" style={{ position:'relative', zIndex:10, maxWidth:896, margin:'0 auto', padding:'64px 16px' }}>
      <div style={{ display:'flex', alignItems:'flex-start', gap:16, marginBottom:32 }}>
        <div style={{ padding:12, borderRadius:12, background:'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(67,56,202,0.1))', border:'1px solid rgba(99,102,241,0.2)', flexShrink:0 }}>
          <GiBookCover style={{ fontSize:24, color:'#a5b4fc' }} />
        </div>
        <div>
          <h2 className="font-display" style={{ fontWeight:700, fontSize:28, color:'#fff' }}>Numerology Glossary</h2>
          <p style={{ fontSize:14, color:'rgba(255,255,255,0.45)', marginTop:4 }}>
            New to numerology? Here's what every number and term in this app actually means, straight from the book.
          </p>
        </div>
      </div>

      <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
        {GLOSSARY.map((item, i) => {
          const isOpen = openIndex === i
          return (
            <div
              key={item.term}
              className="neumorphic"
              style={{ padding:18, cursor:'pointer', border: isOpen ? `1px solid ${item.color}40` : undefined }}
              onClick={() => setOpenIndex(isOpen ? null : i)}
            >
              <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap:12 }}>
                <div style={{ display:'flex', alignItems:'center', gap:10 }}>
                  <span style={{ width:8, height:8, borderRadius:'50%', background:item.color, boxShadow:`0 0 8px ${item.color}` }} />
                  <p className="font-display" style={{ fontWeight:700, fontSize:15, color:'#fff' }}>{item.term}</p>
                </div>
                {isOpen ? <FiChevronUp style={{ color:item.color }} /> : <FiChevronDown style={{ color:'rgba(255,255,255,0.3)' }} />}
              </div>
              <p style={{ fontSize:13, color:'rgba(255,255,255,0.45)', marginTop:6, marginLeft:18 }}>
                {item.short}
              </p>
              {isOpen && (
                <p style={{ fontSize:13.5, color:'rgba(255,255,255,0.65)', marginTop:12, marginLeft:18, lineHeight:1.7 }}>
                  {item.full}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
