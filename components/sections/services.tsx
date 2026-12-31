import Link from "next/link"
import { ArrowRightIcon } from "@solar-icons/react/linear"
import { Container, SectionHeading } from "@/components/page-header"
import { IconTile } from "@/components/icon-tile"
import { Card, CardContent } from "@/components/ui/card"
import { ChipList } from "@/components/ui/chip"
import { solutionsData } from "@/app/solutions/data/solutionsData"

const sectors = {
  automotive: {
    icon: "automotive",
    highlights: ["Window film", "Car care & ceramic coating"],
  },
  "building-materials": {
    icon: "building",
    highlights: [
      "Heat insulation",
      "Sound insulation",
      "Roofing systems",
      "Waterproofing",
      "Geosystems",
      "Subsurface drainage",
      "Technical surfacing",
      "Dry construction",
    ],
  },
  healthcare: {
    icon: "healthcare",
    highlights: ["Healthcare supplements", "Cough & cold solutions"],
  },
} as const

export default function ServicesSection() {
  return (
    <section id="solutions">
      <Container className="py-12">
        <SectionHeading
          title="Commercial solutions"
          description="Explore our 3 sectors."
        />
        <div className="grid gap-4 lg:grid-cols-3">
          {solutionsData.map((pillar) => {
            const { icon, highlights } = sectors[pillar.id]
            return (
              <Card key={pillar.id}>
                <CardContent className="flex h-full flex-col">
                  <IconTile icon={icon} />
                  <h3 className="mt-4 text-lg font-semibold">{pillar.title}</h3>
                  <p className="mt-1 mb-5 text-muted-foreground">
                    {pillar.tagline}
                  </p>
                  <ChipList items={[...highlights]} />
                  <Link
                    href={`/solutions#${pillar.anchor}`}
                    className="group mt-auto inline-flex items-center gap-1.5 self-start rounded-sm pt-6 font-medium text-primary underline-offset-4 hover:underline"
                  >
                    View {pillar.shortTitle.toLowerCase()}
                    <ArrowRightIcon
                      className="size-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </Link>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </Container>
    </section>
  )
}
