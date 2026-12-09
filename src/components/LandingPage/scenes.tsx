import type { CSSProperties, ReactNode } from 'react'
import { Brick, GuideArrow, iso, planCircle, planPath, Scene, type BrickColor } from '../Brick/Brick'

/*
  A website drawn as a build on a baseplate, read back to front like a page
  read top to bottom: header plate, the red hero block, an image tile and a
  text tile side by side, a footer plate.
*/

export type PieceId = 'header' | 'hero' | 'image' | 'text' | 'footer'

interface PieceSpec { x: number; y: number; w: number; d: number; h: number; color: BrickColor; studs: boolean }

export const PIECES: Record<PieceId, PieceSpec> = {
  header: { x: 1, y: 1, w: 8, d: 1, h: 0.4, color: 'blue', studs: false },
  hero: { x: 1, y: 3, w: 8, d: 2, h: 1.2, color: 'red', studs: true },
  image: { x: 1, y: 6, w: 4, d: 2, h: 0.4, color: 'yellow', studs: false },
  text: { x: 5, y: 6, w: 4, d: 2, h: 0.4, color: 'white', studs: false },
  footer: { x: 1, y: 9, w: 8, d: 1, h: 0.4, color: 'blue', studs: false },
}

const ORDER: PieceId[] = ['header', 'hero', 'image', 'text', 'footer']
const PLATE = { w: 10, d: 11, h: 0.4 }
const COS = 0.8660254
const BASE = PLATE.h
const INK = '#111418'

function Print({ id, unit }: { id: PieceId; unit: number }) {
  const z = BASE + PIECES[id].h
  const thin = Math.max(1.25, unit / 13)
  const thick = Math.max(1.75, unit / 8)
  if (id === 'header') return (
    <g fill="none" stroke="#fff" strokeLinecap="round" strokeLinejoin="round" strokeWidth={thick}>
      <path d={planPath([[1.45, 1.3], [2.05, 1.3], [2.05, 1.7], [1.45, 1.7]], z, unit, true)} strokeWidth={thin} />
      <path d={planPath([[5.1, 1.5], [5.9, 1.5]], z, unit)} />
      <path d={planPath([[6.3, 1.5], [7.1, 1.5]], z, unit)} />
      <path d={planPath([[7.5, 1.5], [8.4, 1.5]], z, unit)} />
    </g>
  )
  if (id === 'image') return (
    <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round" strokeWidth={thin}>
      <path d={planPath([[1.4, 6.35], [4.6, 6.35], [4.6, 7.65], [1.4, 7.65]], z, unit, true)} />
      <path d={planPath([[1.6, 7.5], [2.5, 6.75], [3.15, 7.2], [3.6, 6.95], [4.4, 7.5]], z, unit)} />
      <path d={planCircle(3.95, 6.75, 0.18, z, unit)} />
    </g>
  )
  if (id === 'text') return (
    <g fill="none" stroke={INK} strokeLinecap="round">
      <path d={planPath([[5.45, 6.45], [7.7, 6.45]], z, unit)} strokeWidth={thick} />
      <path d={planPath([[5.45, 7.0], [8.6, 7.0]], z, unit)} strokeWidth={thin} />
      <path d={planPath([[5.45, 7.45], [8.0, 7.45]], z, unit)} strokeWidth={thin} />
    </g>
  )
  if (id === 'footer') return (
    <g fill="none" stroke="#fff" strokeLinecap="round" strokeWidth={thick}>
      <path d={planPath([[1.5, 9.5], [3.1, 9.5]], z, unit)} />
      <path d={planPath([[6.4, 9.5], [8.5, 9.5]], z, unit)} />
    </g>
  )
  return null
}

function Piece({ id, unit, ghost = false }: { id: PieceId; unit: number; ghost?: boolean }) {
  const spec = PIECES[id]
  return (
    <>
      <Brick x={spec.x} y={spec.y} z={BASE} w={spec.w} d={spec.d} h={spec.h} color={spec.color} studs={spec.studs} unit={unit} ghost={ghost} />
      {!ghost && <Print id={id} unit={unit} />}
    </>
  )
}

const ms = (value: number) => ({ '--d': `${value}ms` }) as CSSProperties

interface ModelProps {
  unit: number
  show?: PieceId[]
  ghost?: PieceId[]
  drop?: PieceId[]
  dropClass?: string
  plateStuds?: boolean
  children?: ReactNode
}

/* Plate and pieces in depth order; the caller may take over the hero slot */
function Model({ unit, show = ORDER, ghost = [], drop = [], dropClass = 'drop', plateStuds = true, children }: ModelProps) {
  let dropIndex = 0
  return (
    <>
      <Brick w={PLATE.w} d={PLATE.d} h={PLATE.h} color="gray" unit={unit} studs={plateStuds} />
      {ORDER.filter((id) => show.includes(id)).map((id) => {
        if (id === 'hero' && children) return <g key={id}>{children}</g>
        const drops = drop.includes(id)
        const delay = drops ? dropIndex++ * 140 : 0
        return (
          <g key={id} className={drops ? dropClass : undefined} style={drops ? ms(delay) : undefined}>
            <Piece id={id} unit={unit} ghost={ghost.includes(id)} />
          </g>
        )
      })}
    </>
  )
}

function viewBox(unit: number, top: number, pad = 6, side = 0) {
  const minX = -PLATE.d * COS * unit - pad - side
  const maxX = PLATE.w * COS * unit + pad + side
  const maxY = (PLATE.w + PLATE.d) * 0.5 * unit + pad
  const minY = Math.min(top, -0.6 * unit) - pad
  return `${minX.toFixed(1)} ${minY.toFixed(1)} ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}`
}

const U = 26
const HOVER = 7 * U

/* The landing hero: everything is built except the red hero block, waiting on its arrow */
export function HeroScene({ placed, animated = true, label }: { placed: boolean; animated?: boolean; label?: string }) {
  const hero = PIECES.hero
  const arrowX = iso(5, 4, 0, U)[0]
  const arrowFrom = iso(6, 5, BASE, U)[1] - HOVER + 12
  const arrowTo = iso(5, 4, BASE + hero.h, U)[1] - 4
  const heroTop = iso(1, 3, BASE + hero.h + 0.2, U)[1] - 0.25 * U - HOVER
  const others: PieceId[] = ['header', 'image', 'text', 'footer']
  return (
    <Scene className="hero-scene" viewBox={viewBox(U, heroTop)} label={label}>
      <Model unit={U} drop={animated ? others : []} dropClass="scene-piece">
        <g className="hero-scene__seat" data-placed={placed || undefined}>
          <Piece id="hero" unit={U} ghost />
        </g>
        <g className={animated ? 'hero-scene__next hero-scene__next--animated' : 'hero-scene__next'}>
          <g className="hero-scene__red" data-placed={placed || undefined} style={{ '--hover': `${-HOVER}px` } as CSSProperties}>
            <Piece id="hero" unit={U} />
          </g>
        </g>
        <GuideArrow className="hero-scene__arrow" x={arrowX} from={arrowFrom} to={arrowTo} style={placed ? { opacity: 0 } : undefined} />
      </Model>
    </Scene>
  )
}

/* Numbered call-out keys tying each piece to its section of the brief */
export const KEY_PIECES: PieceId[] = ['hero', 'header', 'image', 'text', 'footer']
const KEY_AT: Record<PieceId, [number, number]> = {
  header: [5, 1.5],
  hero: [5, 4],
  image: [3, 7],
  text: [7, 7],
  footer: [5, 9.5],
}

/* A numbered pin stands on each piece, like a parts key in a manual */
function ModelKeys({ unit }: { unit: number }) {
  return (
    <g>
      {KEY_PIECES.map((id, index) => {
        const spec = PIECES[id]
        const [x, y] = iso(KEY_AT[id][0], KEY_AT[id][1], BASE + spec.h + (spec.studs ? 0.2 : 0), unit)
        const by = y - 1.1 * unit
        return (
          <g key={id}>
            <path d={`M${x.toFixed(1)} ${y.toFixed(1)}V${by.toFixed(1)}`} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
            <ellipse cx={x} cy={y} rx={5} ry={3} fill={INK} />
            <circle cx={x} cy={by} r={14} fill="#1e63d6" stroke={INK} strokeWidth={2.5} />
            <text x={x} y={by + 5.5} textAnchor="middle" fill="#fff" fontFamily="Anybody, sans-serif" fontWeight={900} fontSize={16}>{index + 1}</text>
          </g>
        )
      })}
    </g>
  )
}

/* The finished model, still; with keys it becomes the booklet's last page */
export function FinishedModel({ label, keys = false }: { label?: string; keys?: boolean }) {
  return (
    <Scene className="model-scene" viewBox={viewBox(U, keys ? -2.4 * U : -0.6 * U)} label={label}>
      <Model unit={U} />
      {keys && <ModelKeys unit={U} />}
    </Scene>
  )
}

/* The four booklet frames: one model growing, prior assembly ghosted */
const u = 11
const STAGES: { show: PieceId[]; ghost: PieceId[]; drop: PieceId[] }[] = [
  { show: ['hero'], ghost: [], drop: ['hero'] },
  { show: ['header', 'hero'], ghost: ['hero'], drop: ['header'] },
  { show: ['header', 'hero', 'image', 'text'], ghost: ['header', 'hero'], drop: ['image', 'text'] },
  { show: ORDER, ghost: [], drop: ['footer'] },
]

export const STAGE_NEW: PieceId[][] = STAGES.map((stage) => stage.drop)

export function StageScene({ stage }: { stage: number }) {
  const s = STAGES[stage]
  return (
    <Scene className="step-scene" viewBox={viewBox(u, -0.6 * u, 4)}>
      <Model unit={u} show={s.show} ghost={s.ghost} drop={s.drop} plateStuds={false} />
    </Scene>
  )
}
