import { useEffect, useRef } from "react"

type Point = { x: number; y: number }

type Edge = {
  a: number // node index (left/top end)
  b: number // node index (right/bottom end)
  length: number
  horizontal: boolean
}

type Graph = {
  nodes: Point[]
  edges: Edge[]
  incident: number[][] // incident[nodeIndex] -> edge indices
  signature: string
}

const POOL_SIZE = 18 // max concurrent meteors
const SPAWN_EVERY_MS = 1100
const SPAWN_MIN_ACTIVE = 4
const SPEED = 300 // px per second
const SPEED_VARIANCE = 80
const LIFE_BASE = 2400 // px of travel before a meteor dies
const LIFE_VARIANCE = 1800
const FADE_IN_PX = 120
const FADE_OUT_PX = 280
const SPLIT_CHANCE = 0.5 // odds a junction throws a fresh spark down a line
const DEAD_END_FADE_PX = 140 // dissolve distance before a screen-edge dead end
const OFFSCREEN_MARGIN_PX = 400 // reclaim meteors this far past the viewport

type Meteor = {
  edgeIndex: number
  forward: boolean
  dist: number
  traveled: number
  speed: number
  life: number
  active: boolean
}

/**
 * The line network built from the live section frames: full-width top and
 * bottom lines, and continuous left and right rails (frame borders plus
 * the connectors between frames). Every crossing becomes a junction node;
 * every junction-to-junction stretch becomes an edge.
 */
function buildGraph(): Graph | null {
  const frames = Array.from(document.querySelectorAll(".sheet-rect"))
  if (frames.length < 2) return null
  const scrollX = window.scrollX
  const scrollY = window.scrollY
  const viewportWidth = document.documentElement.clientWidth

  const rects = frames.map((frame) => {
    const rect = (frame as HTMLElement).getBoundingClientRect()
    return {
      x0: rect.left + scrollX,
      x1: rect.right + scrollX,
      yTop: rect.top + scrollY,
      yBottom: rect.bottom + scrollY,
    }
  })

  const nodes: Point[] = []
  const nodeIndex = new Map<string, number>()
  const node = (x: number, y: number): number => {
    const key = `${Math.round(x)}:${Math.round(y)}`
    const existing = nodeIndex.get(key)
    if (existing !== undefined) return existing
    const index = nodes.length
    nodes.push({ x, y })
    nodeIndex.set(key, index)
    return index
  }

  const edges: Edge[] = []
  const connect = (x1: number, y1: number, x2: number, y2: number) => {
    const a = node(x1, y1)
    const b = node(x2, y2)
    if (a === b) return
    const length = Math.hypot(x2 - x1, y2 - y1)
    if (length < 2) return
    edges.push({ a, b, length, horizontal: Math.abs(y2 - y1) < 1 })
  }

  rects.forEach(({ x0, x1, yTop, yBottom }) => {
    connect(0, yTop, x0, yTop)
    connect(x0, yTop, x1, yTop)
    connect(x1, yTop, viewportWidth, yTop)
    connect(0, yBottom, x0, yBottom)
    connect(x0, yBottom, x1, yBottom)
    connect(x1, yBottom, viewportWidth, yBottom)
    connect(x1, yTop, x1, yBottom) // right edge
    connect(x0, yTop, x0, yBottom) // left rail segment
  })
  for (let i = 0; i < rects.length - 1; i++) {
    connect(rects[i].x0, rects[i].yBottom, rects[i + 1].x0, rects[i + 1].yTop)
    connect(rects[i].x1, rects[i].yBottom, rects[i + 1].x1, rects[i + 1].yTop)
  }

  const incident: number[][] = nodes.map(() => [])
  edges.forEach((edge, index) => {
    incident[edge.a].push(index)
    incident[edge.b].push(index)
  })

  const signature = rects
    .map(
      (r) =>
        `${Math.round(r.x0)}:${Math.round(r.x1)}:${Math.round(r.yTop)}:${Math.round(r.yBottom)}`
    )
    .join("|")

  return { nodes, edges, incident, signature }
}

/**
 * Meteor system for the section frames. Bright-headed meteors run along
 * the lines and FLOW THROUGH every junction: the same meteor turns onto
 * one of the other lines meeting there (never back the way it came), so a
 * runner travels seamlessly across line after line with no visual break.
 * Junctions also sometimes throw a fresh spark down a remaining line, and
 * every meteor dissolves smoothly when its travel life runs out or as it
 * approaches a dead end at the screen edge. The spawner keeps a steady
 * base flow going within the viewport band, and meteors that drift out
 * of sight are reclaimed so the pool serves what the visitor actually
 * sees. Skipped entirely under prefers-reduced-motion.
 */
export function LinePulse() {
  const layerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const elements = Array.from(
      layer.querySelectorAll<HTMLElement>(".pulse-unit")
    )
    if (elements.length === 0) return

    const meteors: Meteor[] = elements.map(() => ({
      edgeIndex: 0,
      forward: true,
      dist: 0,
      traveled: 0,
      speed: SPEED,
      life: 0,
      active: false,
    }))

    let graph = buildGraph()

    const hide = (index: number) => {
      meteors[index].active = false
      elements[index].style.opacity = "0"
    }

    const launch = (
      index: number,
      edgeIndex: number,
      forward: boolean,
      life: number
    ) => {
      const meteor = meteors[index]
      meteor.edgeIndex = edgeIndex
      meteor.forward = forward
      meteor.dist = 0
      meteor.traveled = 0
      meteor.speed = SPEED + (Math.random() - 0.5) * SPEED_VARIANCE
      meteor.life = life
      meteor.active = true
    }

    const freeSlot = () => meteors.findIndex((meteor) => !meteor.active)

    const spawnRandom = () => {
      if (!graph) return
      // Spawn within the viewport band (plus margin): junctions launch
      // outward, and screen-edge dead ends send runners in from off-screen.
      const lo = window.scrollY - OFFSCREEN_MARGIN_PX
      const hi = window.scrollY + window.innerHeight + OFFSCREEN_MARGIN_PX
      const candidates: number[] = []
      graph.nodes.forEach((node, idx) => {
        if (node.y >= lo && node.y <= hi) candidates.push(idx)
      })
      if (candidates.length === 0) return
      const nodeIdx = candidates[Math.floor(Math.random() * candidates.length)]
      const options = graph.incident[nodeIdx]
      if (options.length === 0) return
      const edgeIdx = options[Math.floor(Math.random() * options.length)]
      const slot = freeSlot()
      if (slot === -1) return
      launch(
        slot,
        edgeIdx,
        graph.edges[edgeIdx].a === nodeIdx,
        LIFE_BASE + Math.random() * LIFE_VARIANCE
      )
    }

    const resetAll = (nextGraph: Graph) => {
      graph = nextGraph
      meteors.forEach((_, index) => hide(index))
    }

    const refresh = () => {
      const next = buildGraph()
      if (next && next.signature !== graph?.signature) resetAll(next)
    }

    let resizeTimer = 0
    const onResize = () => {
      window.clearTimeout(resizeTimer)
      resizeTimer = window.setTimeout(refresh, 200)
    }
    window.addEventListener("resize", onResize)
    const remeasureInterval = window.setInterval(refresh, 2500)
    const spawnInterval = window.setInterval(() => {
      // Refill up to the minimum in one tick so the flow recovers quickly
      // after the visitor scrolls to a new part of the page.
      let missing = SPAWN_MIN_ACTIVE - meteors.filter((m) => m.active).length
      while (missing-- > 0) spawnRandom()
    }, SPAWN_EVERY_MS)

    spawnRandom()
    spawnRandom()
    spawnRandom()

    let raf = 0
    let last = performance.now()
    const render = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (graph) {
        const { nodes, edges, incident } = graph
        const bandLo = window.scrollY - OFFSCREEN_MARGIN_PX
        const bandHi = window.scrollY + window.innerHeight + OFFSCREEN_MARGIN_PX
        for (let i = 0; i < meteors.length; i++) {
          const meteor = meteors[i]
          if (!meteor.active) continue
          const edge = edges[meteor.edgeIndex]
          const step = meteor.speed * dt
          meteor.dist += step
          meteor.traveled += step
          meteor.life -= step
          if (meteor.life <= 0) {
            hide(i) // ran out of travel life mid-line, already faded out
            continue
          }
          if (meteor.dist >= edge.length) {
            const nodeIdx = meteor.forward ? edge.b : edge.a
            const options = incident[nodeIdx].filter(
              (edgeIdx) => edgeIdx !== meteor.edgeIndex
            )
            if (options.length === 0) {
              hide(i) // dead end at the screen edge, faded on approach
              continue
            }
            // Flow through the junction: this same meteor turns onto one
            // of the other lines — no hide, no fade-in, overshoot carried
            // over so the head never loses a frame of travel.
            const nextEdgeIdx =
              options[Math.floor(Math.random() * options.length)]
            const nextEdge = edges[nextEdgeIdx]
            meteor.edgeIndex = nextEdgeIdx
            meteor.forward = nextEdge.a === nodeIdx
            meteor.dist -= edge.length
            // Sometimes throw a fresh spark down one of the remaining
            // lines so crossings still split, keeping the bursts bounded.
            const rest = options.filter((edgeIdx) => edgeIdx !== nextEdgeIdx)
            if (rest.length > 0 && Math.random() < SPLIT_CHANCE) {
              const slot = freeSlot()
              if (slot !== -1) {
                const childEdgeIdx =
                  rest[Math.floor(Math.random() * rest.length)]
                const childEdge = edges[childEdgeIdx]
                launch(
                  slot,
                  childEdgeIdx,
                  childEdge.a === nodeIdx,
                  Math.max(500, meteor.life * 0.75)
                )
              }
            }
            continue
          }
          const from = meteor.forward ? nodes[edge.a] : nodes[edge.b]
          const to = meteor.forward ? nodes[edge.b] : nodes[edge.a]
          const t = meteor.dist / edge.length
          const x = from.x + (to.x - from.x) * t
          const y = from.y + (to.y - from.y) * t
          if (y < bandLo || y > bandHi) {
            hide(i) // drifted out of sight — free the slot for visible flow
            continue
          }
          const angle = edge.horizontal
            ? meteor.forward
              ? 0
              : Math.PI
            : meteor.forward
              ? Math.PI / 2
              : -Math.PI / 2
          let opacity = Math.min(
            1,
            meteor.traveled / FADE_IN_PX,
            meteor.life / FADE_OUT_PX
          )
          const aheadNode = meteor.forward ? edge.b : edge.a
          if (incident[aheadNode].length === 1) {
            // dissolve smoothly on approach to a screen-edge dead end
            opacity = Math.min(
              opacity,
              (edge.length - meteor.dist) / DEAD_END_FADE_PX
            )
          }
          opacity = Math.max(0, opacity)
          elements[i].style.opacity = opacity.toFixed(3)
          elements[i].style.transform =
            `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${angle}rad)`
        }
      }
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(raf)
      window.clearTimeout(resizeTimer)
      window.clearInterval(remeasureInterval)
      window.clearInterval(spawnInterval)
      window.removeEventListener("resize", onResize)
    }
  }, [])

  return (
    <div ref={layerRef} className="pulse-layer" aria-hidden="true">
      {Array.from({ length: POOL_SIZE }, (_, index) => (
        <div key={index} className="pulse-unit">
          <div className="pulse-tail" />
          <div className="pulse-dot" />
        </div>
      ))}
    </div>
  )
}
