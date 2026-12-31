import { Metadata } from "next"
import { Eye, Sparkles, Target } from "lucide-react"
import { Container, PageHeader, SectionHeading } from "@/components/page-header"
import { IconTile } from "@/components/icon-tile"
import { Card, CardContent } from "@/components/ui/card"
import CoreValues from "./components/CoreValue"
import PhotoGroup from "./components/PhotoGroup"

// Export page-specific metadata based on the page content
export const metadata: Metadata = {
  title: "The Mandate",
  description: "Learn about SCC Group's mission, vision, and core values. Founded in 2007 through a collaboration between Cambodia & Singapore investors.",
  openGraph: {
    title: "The Mandate | SCC Group",
    description: "Discover how SCC Group aims to make permanent, compounding positive changes to the lives of the people where we operate.",
    url: "https://www.scc-group.asia/about", 
  }
}

const philosophy = [
  {
    icon: Eye,
    title: "Vision",
    text: "To make permanent, compounding positive changes to the lives of the people where we operate our business.",
  },
  {
    icon: Target,
    title: "Mission",
    text: "We offer high-quality products and services that solve core infrastructure problems for our customers.",
  },
  {
    icon: Sparkles,
    title: "The dream",
    text: "SCC Group will be a vibrant international company that combines people with great talents from different culture and expertise to make meaningful and valuable products, services that will improve the quality of life for our customers.",
  },
]

export default function AboutPage() {
  return (
    <Container className="pt-10 pb-20">
      <PageHeader title="The mandate">
        <div className="mt-4 max-w-3xl space-y-4 text-base text-pretty text-muted-foreground">
          <p>
            SCC Group is found through collaboration between Cambodia &
            Singapore investors. The team want to contribute to the development
            of Cambodia through business activities that solve major problems in
            the country since 2007. Due to hot weather in Cambodia, the team
            decided to focus on controlling heat as key focus. Over the years,
            the company imported and distributes various products including heat
            protection window films, rockwool & glass wool, acoustic foam, heat
            protective paints, roofing sheeting etc.
          </p>
          <p>
            The team is looking to expand further to be the leading company to
            offer value to customers through quality products and services. Our
            main product includes heat insulation, constructions materials and
            other materials and services.
          </p>
        </div>
      </PageHeader>

      <section className="mb-16">
        <SectionHeading title="Philosophy" />
        <div className="grid gap-4 lg:grid-cols-3">
          {philosophy.map((item) => (
            <Card key={item.title}>
              <CardContent>
                <IconTile icon={item.icon} />
                <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <SectionHeading
          title="Core values"
          description="We believe we are gifted with great talents to make this place a better world!"
        />
        <CoreValues />
      </section>

      <PhotoGroup />
    </Container>
  )
}
