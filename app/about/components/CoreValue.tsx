import { AnimatedIcon } from "@/components/animated-icon"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: "integrity",
    name: "Integrity",
    desc: "We do what we say. No gap between our words and actions.",
  },
  {
    icon: "fairness",
    name: "Fairness",
    desc: "Every stakeholder is treated with equal respect and impartiality.",
  },
  {
    icon: "ethic",
    name: "Ethic",
    desc: "Moral clarity guides every decision we make.",
  },
  {
    icon: "accountability",
    name: "Accountability",
    desc: "We own our outcomes — successes and failures alike. The foundation of trust inside and outside our organization.",
  },
  {
    icon: "responsibility",
    name: "Responsibility",
    desc: "We take ownership of our impact on every community we touch.",
  },
  {
    icon: "transparency",
    name: "Transparency",
    desc: "Open communication with every partner, client, and community we serve.",
  },
] as const

export default function CoreValues() {
  return (
    <Card>
      <CardContent className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {values.map(({ icon, name, desc }) => (
          <div key={name} data-icon-host className="flex gap-4">
            <AnimatedIcon name={icon} className="shrink-0" />
            <div>
              <h3 className="text-base font-semibold">{name}</h3>
              <p className="mt-1 text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
