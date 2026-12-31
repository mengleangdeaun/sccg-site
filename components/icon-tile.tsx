import { SccIcon, type SccIconName } from "@/components/scc-icons"

export function IconTile({ icon }: { icon: SccIconName }) {
  return (
    <span className="flex size-14 items-center justify-center rounded-lg bg-primary-soft">
      <SccIcon name={icon} />
    </span>
  )
}
