import { Metadata } from "next"
import { LetterIcon, PhoneRoundedIcon } from "@solar-icons/react/linear"
import { Container, PageHeader, SectionHeading } from "@/components/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ChipList } from "@/components/ui/chip"
import {
  buildingMaterialsTaxonomy,
  solutionsData,
  type SubItem,
} from "./data/solutionsData"

export const metadata: Metadata = {
  title: "Commercial Solutions",
  description:
    "Integrated commercial solutions across Automotive Solutions, Building Materials Supply Taxonomy, and Healthcare verticals within the Kingdom of Cambodia.",
  openGraph: {
    title: "Commercial Solutions | SCC Group",
    description:
      "Explore SCC Group's 3 core solution divisions: Automotive Solutions, Building Materials Taxonomy, and Healthcare.",
    url: "https://www.scc-group.asia/solutions",
  },
};

function SolutionCard({
  item,
  itemsLabel,
}: {
  item: SubItem
  itemsLabel: string
}) {
  return (
    <Card id={item.slug} className="scroll-mt-24">
      <CardContent className="flex h-full flex-col">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        {item.tagline && (
          <p className="mt-0.5 font-medium text-muted-foreground">
            {item.tagline}
          </p>
        )}
        <p className="mt-3 mb-6">{item.description}</p>
        {item.items && (
          <div className="mt-auto">
            <h4 className="mb-2 text-xs font-medium text-muted-foreground">
              {itemsLabel}
            </h4>
            <ChipList items={item.items} />
          </div>
        )}
      </CardContent>
    </Card>
  )
}

export default function SolutionsPage() {
  const automotive = solutionsData.find((s) => s.id === "automotive")!
  const building = solutionsData.find((s) => s.id === "building-materials")!
  const healthcare = solutionsData.find((s) => s.id === "healthcare")!

  return (
    <Container className="pt-10 pb-20">
      <PageHeader
        title="Commercial solutions"
        description="Standardized import, technical specification, and multi-sector distribution spanning automotive protection, building materials infrastructure, and healthcare supply."
      >
        <nav aria-label="On this page" className="mt-6 flex flex-wrap gap-2">
          {solutionsData.map((item) => (
            <Button key={item.id} asChild variant="secondary">
              <a href={`#${item.anchor}`}>{item.title}</a>
            </Button>
          ))}
        </nav>
      </PageHeader>

      <section id={automotive.anchor} className="mb-16 scroll-mt-24">
        <SectionHeading
          title={automotive.title}
          description={automotive.tagline}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {automotive.subItems.map((item) => (
            <SolutionCard
              key={item.id}
              item={item}
              itemsLabel="Key capabilities & specifications"
            />
          ))}
        </div>
      </section>

      <section id={building.anchor} className="mb-16 scroll-mt-24">
        <SectionHeading
          title={building.title}
          description={building.description}
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {buildingMaterialsTaxonomy.map((vertical) => (
            <Card key={vertical.cat} size="sm">
              <CardContent>
                <h3 className="mb-3 text-base font-semibold">{vertical.cat}</h3>
                <ChipList items={vertical.items} />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id={healthcare.anchor} className="mb-16 scroll-mt-24">
        <SectionHeading
          title={healthcare.title}
          description={healthcare.tagline}
        />
        <div className="grid gap-4 md:grid-cols-2">
          {healthcare.subItems.map((item) => (
            <SolutionCard
              key={item.id}
              item={item}
              itemsLabel="Formulations & product categories"
            />
          ))}
        </div>
      </section>

      <Card>
        <CardContent className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-xl font-semibold text-balance">
              Need technical specs or commercial supply?
            </h2>
            <p className="mt-1 text-muted-foreground">
              Connect directly with our division engineers and commercial
              distribution team across Cambodia.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href="mailto:sccg.cambodia@gmail.com">
                <LetterIcon aria-hidden />
                Contact us
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href="tel:+85589222027">
                <PhoneRoundedIcon aria-hidden />
                +855 89 222 027
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </Container>
  )
}
