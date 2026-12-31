"use client"

import { useEffect, useRef } from "react"
import {
  Building2,
  Car,
  ClipboardCheck,
  Eye,
  HandHeart,
  Heart,
  HeartPulse,
  Rocket,
  Scale,
  Search,
  ShieldCheck,
  Target,
} from "lucide-react"
import { cn } from "@/lib/utils"
import "./animated-icon.css"

const icons = {
  vision: Eye,
  mission: Target,
  dream: Rocket,
  automotive: Car,
  building: Building2,
  healthcare: HeartPulse,
  integrity: ShieldCheck,
  fairness: Scale,
  ethic: Heart,
  accountability: ClipboardCheck,
  responsibility: HandHeart,
  transparency: Search,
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
