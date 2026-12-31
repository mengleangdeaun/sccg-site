import { AnimatedIcon, type AnimatedIconName } from "@/components/animated-icon"

export function IconTile({ icon }: { icon: AnimatedIconName }) {
  return (
    <span className="flex size-14 items-center justify-center rounded-lg bg-primary-soft">
      <AnimatedIcon name={icon} />
    </span>
  )
}
