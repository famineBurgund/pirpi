import { useState } from 'react'
import { TYPOLOGIES } from '../data/typologies'

const SIZE = 560
const CENTER = SIZE / 2
const OUTER = 250
const INNER = 92

function polar(angleDeg, r) {
  const a = (angleDeg - 90) * (Math.PI / 180)
  return [CENTER + r * Math.cos(a), CENTER + r * Math.sin(a)]
}

function quarterPath(startAngle, endAngle) {
  const [x1, y1] = polar(startAngle, OUTER)
  const [x2, y2] = polar(endAngle, OUTER)
  const [x3, y3] = polar(endAngle, INNER)
  const [x4, y4] = polar(startAngle, INNER)
  return `M ${x1} ${y1} A ${OUTER} ${OUTER} 0 0 1 ${x2} ${y2} L ${x3} ${y3} A ${INNER} ${INNER} 0 0 0 ${x4} ${y4} Z`
}

export default function NavigationWheel({ active, onSelect }) {
  const [hover, setHover] = useState(null)

  return (
    <div className="wheel-wrap">
      <svg
        className="wheel"
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        role="navigation"
        aria-label="Колесо типологий"
      >
        <defs>
          {TYPOLOGIES.map((t, i) => (
            <linearGradient
              key={t.id}
              id={`grad-${t.id}`}
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
              gradientTransform={`rotate(${i * 25})`}
            >
              <stop offset="0%" stopColor={t.grad[0]} />
              <stop offset="50%" stopColor={t.grad[1]} />
              <stop offset="100%" stopColor={t.grad[0]} />
            </linearGradient>
          ))}
          <filter id="holoGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="10" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <pattern id="dots" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="rgba(255,255,255,0.18)" />
          </pattern>
        </defs>

        {/* outer dotted halo */}
        <circle cx={CENTER} cy={CENTER} r={OUTER + 36} fill="url(#dots)" opacity="0.55" />
        <circle
          cx={CENTER}
          cy={CENTER}
          r={OUTER + 14}
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeDasharray="2 6"
        />

        {TYPOLOGIES.map((t, i) => {
          const startAngle = i * 90
          const endAngle = startAngle + 90
          const midAngle = startAngle + 45
          const [tx, ty] = polar(midAngle, (OUTER + INNER) / 2)
          const isActive = active === t.id
          const isHover = hover === t.id
          const lifted = isActive || isHover
          return (
            <g
              key={t.id}
              className={`quarter ${lifted ? 'is-lifted' : ''}`}
              onMouseEnter={() => setHover(t.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect(t.id)}
              style={{
                transformOrigin: `${CENTER}px ${CENTER}px`,
                cursor: 'pointer',
              }}
            >
              <path
                d={quarterPath(startAngle, endAngle)}
                fill={`url(#grad-${t.id})`}
                stroke="rgba(0,0,0,0.85)"
                strokeWidth="3"
                style={{
                  filter: lifted ? 'url(#holoGlow) saturate(1.3)' : 'none',
                  opacity: hover && !lifted ? 0.35 : 1,
                  transition: 'opacity .35s ease, filter .35s ease',
                }}
              />
              <text
                x={tx}
                y={ty - 4}
                textAnchor="middle"
                className="quarter-index"
              >
                {t.index}
              </text>
              <text
                x={tx}
                y={ty + 22}
                textAnchor="middle"
                className="quarter-title"
              >
                {t.title}
              </text>
            </g>
          )
        })}

        {/* center hub */}
        <circle cx={CENTER} cy={CENTER} r={INNER - 4} fill="#0a0a0f" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
        <text x={CENTER} y={CENTER - 6} textAnchor="middle" className="hub-title">
          INNER
        </text>
        <text x={CENTER} y={CENTER + 14} textAnchor="middle" className="hub-title">
          COMPASS
        </text>
        <text x={CENTER} y={CENTER + 34} textAnchor="middle" className="hub-sub">
          / 00 /
        </text>
      </svg>

      <div className="wheel-hint" aria-live="polite">
        {hover
          ? TYPOLOGIES.find((t) => t.id === hover).tagline
          : '// наведите на сектор — найдите свой путь к себе'}
      </div>
    </div>
  )
}
