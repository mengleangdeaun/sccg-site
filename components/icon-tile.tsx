import type { LucideIcon } from "lucide-react"

export function IconTile({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
      <Icon className="size-4.5" aria-hidden />
    </span>
  )
}
