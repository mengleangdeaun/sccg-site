import {
  Eye,
  HandHeart,
  Heart,
  Scale,
  ShieldCheck,
  SquareCheckBig,
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: ShieldCheck,
    name: "Integrity",
    desc: "We do what we say. No gap between our words and actions.",
  },
  {
    icon: Scale,
    name: "Fairness",
    desc: "Every stakeholder is treated with equal respect and impartiality.",
  },
  {
    icon: Heart,
    name: "Ethic",
    desc: "Moral clarity guides every decision we make.",
  },
  {
    icon: SquareCheckBig,
    name: "Accountability",
    desc: "We own our outcomes — successes and failures alike. The foundation of trust inside and outside our organization.",
  },
  {
    icon: HandHeart,
    name: "Responsibility",
    desc: "We take ownership of our impact on every community we touch.",
  },
  {
    icon: Eye,
    name: "Transparency",
    desc: "Open communication with every partner, client, and community we serve.",
  },
]

export default function CoreValues() {
  return (
    <Card>
      <CardContent className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {values.map(({ icon: Icon, name, desc }) => (
          <div key={name} className="flex gap-3">
            <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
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
