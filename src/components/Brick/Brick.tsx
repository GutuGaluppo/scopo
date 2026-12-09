import type { CSSProperties, ReactNode } from 'react'

// Isometric keyline bricks, drawn the way an instruction booklet draws them:
// flat plastic faces, one ink keyline, studs on top.

export type BrickColor = 'red' | 'blue' | 'yellow' | 'white' | 'gray'

const FACES: Record<BrickColor, { top: string; left: string; right: string }> = {
  red: { top: '#e5392b', left: '#c22a1e', right: '#9e2017' },
  blue: { top: '#2f6fe0', left: '#2156b8', right: '#18418d' },
  yellow: { top: '#ffcb1f', left: '#e6ad00', right: '#b88a00' },
  white: { top: '#ffffff', left: '#dbe3ea', right: '#b7c2cd' },
  gray: { top: '#c9ced4', left: '#a9b0b8', right: '#8a929c' },
}

const COS = 0.8660254
const SIN = 0.5
const INK = '#111418'

export function iso(x: number, y: number, z: number, unit: number): [number, number] {
  return [(x - y) * COS * unit, (x + y) * SIN * unit - z * unit]
}

interface BrickProps {
  x?: number
  y?: number
  z?: number
  w: number
  d: number
  h?: number
  color: BrickColor
  unit: number
  ghost?: boolean
  studs?: boolean
  className?: string
  style?: CSSProperties
}

export function Brick({ x = 0, y = 0, z = 0, w, d, h = 1.2, color, unit, ghost = false, studs = true, className, style }: BrickProps) {
  const point = (a: number, b: number, c: number) => iso(x + a, y + b, z + c, unit).map((value) => value.toFixed(2)).join(',')
  const top = [point(0, 0, h), point(w, 0, h), point(w, d, h), point(0, d, h)].join(' ')
  const left = [point(0, d, 0), point(w, d, 0), point(w, d, h), point(0, d, h)].join(' ')
  const right = [point(w, 0, 0), point(w, d, 0), point(w, d, h), point(w, 0, h)].join(' ')
  const faces = FACES[color]
  const fill = (value: string) => (ghost ? 'rgba(255,255,255,0.28)' : value)

  const studCenters: [number, number][] = []
  if (studs && !ghost) for (let i = 0; i < w; i += 1) for (let j = 0; j < d; j += 1) studCenters.push([i + 0.5, j + 0.5])
  studCenters.sort((a, b) => a[0] + a[1] - (b[0] + b[1]))
  const rx = 1.2247 * 0.3 * unit
  const ry = 0.7071 * 0.3 * unit
  const studHeight = 0.2 * unit

  return (
    <g
      className={className}
      style={style}
      stroke={INK}
      strokeWidth={ghost ? 1.5 : 2}
      strokeLinejoin="round"
      strokeDasharray={ghost ? '5 4' : undefined}
      vectorEffect="non-scaling-stroke"
    >
      <polygon points={left} fill={fill(faces.left)} vectorEffect="non-scaling-stroke" />
      <polygon points={right} fill={fill(faces.right)} vectorEffect="non-scaling-stroke" />
      <polygon points={top} fill={fill(faces.top)} vectorEffect="non-scaling-stroke" />
      {studCenters.map(([a, b]) => {
        const [cx, cy] = iso(x + a, y + b, z + h, unit)
        return (
          <g key={`${a}-${b}`}>
            <path d={`M${(cx - rx).toFixed(2)} ${(cy - studHeight).toFixed(2)}V${cy.toFixed(2)}A${rx.toFixed(2)} ${ry.toFixed(2)} 0 0 0 ${(cx + rx).toFixed(2)} ${cy.toFixed(2)}V${(cy - studHeight).toFixed(2)}`} fill={fill(faces.left)} vectorEffect="non-scaling-stroke" />
            <ellipse cx={cx} cy={cy - studHeight} rx={rx} ry={ry} fill={fill(faces.top)} vectorEffect="non-scaling-stroke" />
          </g>
        )
      })}
    </g>
  )
}

/* Dashed, wordless guide arrow pointing at a seat */
export const ARROW_BLUE = '#1e63d6'

export function GuideArrow({ x, from, to, className, style }: { x: number; from: number; to: number; className?: string; style?: CSSProperties }) {
  return (
    <g className={className} style={style} stroke={ARROW_BLUE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" vectorEffect="non-scaling-stroke">
      <path d={`M${x} ${from}V${to - 4}`} strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
      <path d={`M${x - 8} ${to - 12}L${x} ${to}L${x + 8} ${to - 12}`} vectorEffect="non-scaling-stroke" />
    </g>
  )
}

interface IconProps {
  color: BrickColor
  w?: number
  d?: number
  h?: number
  studs?: boolean
  ghost?: boolean
  size?: number
  title?: string
}

/* A single brick framed to fit a square, for call-outs, inventories and lists */
export function BrickIcon({ color, w = 2, d = 2, h = 1.2, studs = true, ghost = false, size = 40, title }: IconProps) {
  const unit = 10
  const minX = -d * COS * unit
  const maxX = w * COS * unit
  const minY = -(h + (studs ? 0.2 : 0)) * unit - (studs ? 0.7071 * 0.3 * unit : 0)
  const maxY = (w + d) * SIN * unit
  const pad = 2
  return (
    <svg className="brick-icon" width={size} height={size} viewBox={`${(minX - pad).toFixed(1)} ${(minY - pad).toFixed(1)} ${(maxX - minX + pad * 2).toFixed(1)} ${(maxY - minY + pad * 2).toFixed(1)}`} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <Brick w={w} d={d} h={h} studs={studs} color={color} unit={unit} ghost={ghost} />
    </svg>
  )
}

export function Scene({ viewBox, children, className, label }: { viewBox: string; children: ReactNode; className?: string; label?: string }) {
  return (
    <svg className={className} viewBox={viewBox} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {children}
    </svg>
  )
}

/* A path drawn flat on a top face, from plan coordinates (printed tiles) */
export function planPath(points: [number, number][], z: number, unit: number, close = false) {
  return points.map(([a, b], index) => {
    const [px, py] = iso(a, b, z, unit)
    return `${index ? 'L' : 'M'}${px.toFixed(2)} ${py.toFixed(2)}`
  }).join('') + (close ? 'Z' : '')
}

export function planCircle(cx: number, cy: number, r: number, z: number, unit: number) {
  const points: [number, number][] = []
  for (let i = 0; i < 18; i += 1) points.push([cx + Math.cos((i / 18) * Math.PI * 2) * r, cy + Math.sin((i / 18) * Math.PI * 2) * r])
  return planPath(points, z, unit, true)
}

/* Brand mark: an instruction call-out box holding one flat piece */
export function BrandMark({ size = 28 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="1.5" y="1.5" width="29" height="29" rx="7" fill="#fff" stroke={INK} strokeWidth="3" />
      <rect x="7" y="9" width="18" height="8" rx="2" fill="#e5392b" stroke={INK} strokeWidth="2.5" />
      <path d="M8 23.5h6" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  )
}
