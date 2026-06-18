import { useState } from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { getNumberColor } from '../utils/numerology.js'

export default function NumberCard({
  label,
  number,
  title,
  description,
  extras = [],
  index = 0,
  fullWidth = false,
}) {
  const [expanded, setExpanded] = useState(false)
  const c = getNumberColor(number)

  return (
    <div
      className={`
        slide-in-up neumorphic cosmic-border p-5 flex flex-col gap-3
        ${fullWidth ? 'col-span-full' : ''}
        stagger-${index + 1}
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        {/* Number circle */}
        <div
          className="flex-shrink-0 w-14 h-14 rounded-full flex items-center justify-center font-display font-black text-2xl border border-white/10"
          style={{
            background: `radial-gradient(circle at 35% 35%, ${c.from}30, ${c.to}15)`,
            boxShadow:  `0 0 24px ${c.glow}, inset 0 1px 0 rgba(255,255,255,0.1)`,
            color:       c.text,
            textShadow: `0 0 16px ${c.glow}`,
          }}
        >
          {number}
        </div>

        {/* Labels */}
        <div className="flex-1 min-w-0">
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-0.5"
            style={{ color: c.text, opacity: 0.75 }}
          >
            {label}
          </p>
          <p className="text-white font-display font-bold text-base leading-tight truncate">
            {title}
          </p>
        </div>
      </div>

      {/* Description */}
      <p className={`text-sm text-white/60 leading-relaxed ${expanded ? '' : 'line-clamp-3'}`}>
        {description}
      </p>

      {/* Expand button */}
      <button
        onClick={() => setExpanded(v => !v)}
        className="flex items-center gap-1 text-xs font-semibold transition-colors self-start"
        style={{ color: c.text, opacity: 0.8 }}
      >
        {expanded ? (
          <><FiChevronUp className="text-sm" /> Show less</>
        ) : (
          <><FiChevronDown className="text-sm" /> Read more</>
        )}
      </button>

      {/* Expanded extras */}
      {expanded && extras.length > 0 && (
        <div className="mt-1 space-y-2 border-t border-white/8 pt-3">
          {extras.map(({ label: el, items }) => (
            <div key={el}>
              <p
                className="text-[10px] uppercase tracking-widest font-semibold mb-1.5"
                style={{ color: c.text, opacity: 0.6 }}
              >
                {el}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {items.map((item, i) => (
                  <span
                    key={i}
                    className="text-xs px-2.5 py-1 rounded-full font-medium border"
                    style={{
                      background:   `${c.from}15`,
                      borderColor:  `${c.from}30`,
                      color:         c.text,
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
