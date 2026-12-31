"use client"

import { useEffect, useRef } from "react"
import {
  Buildings2Icon,
  CarIcon,
  ClipboardCheckIcon,
  EyeIcon,
  HandHeartIcon,
  HeartIcon,
  HeartPulseIcon,
  JusticeScaleIcon,
  MagnifierIcon,
  Rocket2Icon,
  ShieldCheckIcon,
  TargetIcon,
} from "@solar-icons/react/line-duotone"
import { cn } from "@/lib/utils"
import "./animated-icon.css"

const icons = {
  vision: EyeIcon,
  mission: TargetIcon,
  dream: Rocket2Icon,
  automotive: CarIcon,
  building: Buildings2Icon,
  healthcare: HeartPulseIcon,
  integrity: ShieldCheckIcon,
  fairness: JusticeScaleIcon,
  ethic: HeartIcon,
  accountability: ClipboardCheckIcon,
  responsibility: HandHeartIcon,
  transparency: MagnifierIcon,
}

export type AnimatedIconName = keyof typeof icons

const PLAY_MS = 2600

/** Plays when it scrolls into view, and again when the card around it is pointed at or tapped. */
export function AnimatedIcon({
  name,
  className,
}: {
  name: AnimatedIconName
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const Icon = icons[name]

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let timer: ReturnType<typeof setTimeout> | undefined
    const play = () => {
      if (timer) return
      root.dataset.playing = ""
      timer = setTimeout(() => {
        delete root.dataset.playing
        timer = undefined
      }, PLAY_MS)
    }

    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && play(),
      { threshold: 0.5 }
    )
    observer.observe(root)
    const host = root.closest("[data-icon-host], [data-slot=card]") ?? root
    host.addEventListener("pointerenter", play)

    return () => {
      clearTimeout(timer)
      delete root.dataset.playing
      observer.disconnect()
      host.removeEventListener("pointerenter", play)
    }
  }, [])

  return (
    <span
      ref={ref}
      data-icon={name}
      className={cn("animated-icon block size-8 text-primary", className)}
    >
      <Icon className="size-full overflow-visible" strokeWidth={1.25} />
    </span>
  )
}
