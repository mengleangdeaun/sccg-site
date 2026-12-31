"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import "./scc-icons.css"

/* SCC Group's own icons. Each one is drawn on a 48px grid from the two parts of the logo:
   a thick red line and the grey leaf. */

const delay = (seconds: number) =>
  ({ "--delay": `${seconds}s` }) as CSSProperties

const origin = (x: number, y: number): CSSProperties => ({
  transformOrigin: `${x}px ${y}px`,
})

interface LeafProps {
  /** Where the stem end sits. The leaf grows from here. */
  x: number
  y: number
  turn?: number
  length?: number
  width?: number
  wait?: number
  motion?: string
}

function Leaf({
  x,
  y,
  turn = 0,
  length = 11,
  width = 6.5,
  wait = 0,
  motion = "scc-grow",
}: LeafProps) {
  const c = (width * 2) / 3
  const near = -length * 0.3
  const far = -length * 0.7
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        className={cn("fill-input stroke-none", motion)}
        style={delay(wait)}
        d={`M0 0C${c} ${near} ${c} ${far} 0 ${-length}C${-c} ${far} ${-c} ${near} 0 0Z`}
      />
    </g>
  )
}

function Line({ d, wait = 0 }: { d: string; wait?: number }) {
  return <path className="scc-draw" style={delay(wait)} pathLength={1} d={d} />
}

function Wheel({ x }: { x: number }) {
  return (
    <g className="scc-spin" style={origin(x, 34)}>
      <circle cx={x} cy={34} r={5} className="fill-card" />
      <Leaf x={x} y={37} length={6} width={3.5} motion="" />
    </g>
  )
}

const icons = {
  vision: (
    <g className="scc-blink" style={origin(24, 24)}>
      <path d="M4 24C10 14 17 10 24 10s14 4 20 14c-6 10-13 14-20 14S10 34 4 24Z" />
      <g className="scc-look">
        <circle cx={24} cy={24} r={8} />
        <Leaf x={24} y={29} length={10} width={5.5} motion="" />
      </g>
    </g>
  ),
  mission: (
    <>
      <g className="scc-hit" style={origin(22, 26)}>
        <path d="M30 10.1A18 18 0 1 0 37.9 18" />
        <path d="M25 17.5A9 9 0 1 0 30.5 23" />
      </g>
      <g className="scc-dart">
        <path d="M22 26 34 14" />
        <Leaf x={32} y={16} turn={45} length={15} width={8} motion="" />
      </g>
    </>
  ),
  dream: (
    <>
      <Line d="M20 43.5A20 20 0 1 1 28 43.5" />
      <Line d="M24 44V31" wait={0.4} />
      <Leaf x={24} y={31} length={10} wait={0.8} />
      <Leaf x={20} y={29} turn={-78} length={11} wait={1} />
      <Leaf x={28} y={29} turn={78} length={11} wait={1.1} />
      <Leaf x={20.5} y={22} turn={-38} length={10} width={5.5} wait={1.3} />
      <Leaf x={27.5} y={22} turn={38} length={10} width={5.5} wait={1.4} />
      <Leaf x={24} y={19} length={11} wait={1.6} />
    </>
  ),
  automotive: (
    <>
      <g className="scc-drive">
        <path d="M8 34H6a2 2 0 0 1-2-2v-5a4 4 0 0 1 3-3.9L12 22l5-8a4 4 0 0 1 3.4-2H28a4 4 0 0 1 3.2 1.6L37 22l4 1a4 4 0 0 1 3 3.9V32a2 2 0 0 1-2 2h-2M18 34h12" />
        <path d="M12 22h25M24 12v10" />
      </g>
      <Wheel x={13} />
      <Wheel x={35} />
    </>
  ),
  building: (
    <>
      <g className="scc-drop" style={delay(0)}>
        <path d="M8 33h32v9H8zM24 33v9" />
      </g>
      <g className="scc-drop" style={delay(0.35)}>
        <path d="M8 24h32v9H8zM16 24v9M32 24v9" />
      </g>
      <g className="scc-drop" style={delay(0.7)}>
        <path d="M4 24 24 6l20 18" />
      </g>
      <Leaf x={24} y={22} length={10} wait={1.2} />
    </>
  ),
  healthcare: (
    <>
      <Line d="M20 43.5A20 20 0 1 1 28 43.5" />
      <g className="scc-beat" style={origin(24, 24)}>
        <path d="M24 14v20M14 24h20" strokeWidth={5} />
        {[45, 135, 225, 315].map((turn, i) => (
          <Leaf
            key={turn}
            x={24 + [4, 4, -4, -4][i]}
            y={24 + [-4, 4, 4, -4][i]}
            turn={turn}
            length={9}
            width={6}
            wait={0.5 + i * 0.15}
          />
        ))}
      </g>
    </>
  ),
  integrity: (
    <>
      <Line d="M24 4 40 10v13c0 10-6 17-16 21C14 40 8 33 8 23V10Z" />
      <Leaf x={24} y={33} length={19} width={11} wait={0.7} />
    </>
  ),
  fairness: (
    <>
      <path d="M24 14v28M15 42h18" />
      <Leaf x={24} y={12} length={10} width={6} motion="" />
      <g className="scc-tilt" style={origin(24, 14)}>
        <path d="M9 14h30" />
        {[9, 39].map((x) => (
          <g key={x} className="scc-hang" style={origin(x, 14)}>
            <path d={`M${x} 14v12M${x - 6} 27a6 6 0 0 0 12 0Z`} />
          </g>
        ))}
      </g>
    </>
  ),
  ethic: (
    <g className="scc-beat" style={origin(24, 25)}>
      <path d="M24 42C12 34 5 27 5 18A10 10 0 0 1 24 13.5 10 10 0 0 1 43 18c0 9-7 16-19 24Z" />
      <Leaf x={24} y={34} length={16} width={9} motion="" />
    </g>
  ),
  accountability: (
    <>
      <Line d="M34 7H12a5 5 0 0 0-5 5v24a5 5 0 0 0 5 5h24a5 5 0 0 0 5-5V24" />
      <Line d="M15 23l8 8" wait={0.7} />
      <Leaf x={23} y={32} turn={42} length={28} width={9} wait={1.1} />
    </>
  ),
  responsibility: (
    <>
      <Line d="M5 27a19 16 0 0 0 38 0" />
      <Line d="M24 34V19" wait={0.4} />
      <Leaf x={24} y={24} turn={-55} length={15} width={8} wait={0.8} />
      <Leaf x={24} y={24} turn={55} length={15} width={8} wait={1} />
      <Leaf x={24} y={18} length={14} width={8} wait={1.2} />
    </>
  ),
  transparency: (
    <>
      <Leaf x={21} y={32} length={22} width={12} motion="" />
      <g className="scc-search">
        <circle cx={21} cy={21} r={15} />
        <path d="m32 32 11 11" />
      </g>
    </>
  ),
} satisfies Record<string, ReactNode>

export type SccIconName = keyof typeof icons

const PLAY_MS = 2600

/** Plays when it scrolls into view, and again when the card around it is pointed at or tapped. */
export function SccIcon({
  name,
  className,
}: {
  name: SccIconName
  className?: string
}) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer: ReturnType<typeof setTimeout> | undefined
    const play = () => {
      if (timer) return
      svg.dataset.playing = ""
      timer = setTimeout(() => {
        delete svg.dataset.playing
        timer = undefined
      }, PLAY_MS)
    }

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && play(),
      { threshold: 0.5 }
    )
    observer.observe(svg)
    const host = svg.closest("[data-icon-host], [data-slot=card]") ?? svg
    host.addEventListener("pointerenter", play)

    return () => {
      clearTimeout(timer)
      delete svg.dataset.playing
      observer.disconnect()
      host.removeEventListener("pointerenter", play)
    }
  }, [])

  return (
    <svg
      ref={ref}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("scc-icon size-10 overflow-visible text-primary", className)}
    >
      {icons[name]}
    </svg>
  )
}
