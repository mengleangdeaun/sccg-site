import Link from "next/link"
import { ArrowRightIcon } from "@solar-icons/react/linear"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Container } from "@/components/page-header"
import { IconTile } from "@/components/icon-tile"

const points = [
  {
    icon: "vision" as const,
    title: "Vision",
    text: "To make positive changes to the lives of people where we operate our business.",
  },
  {
    icon: "mission" as const,
    title: "Mission",
    text: "We offer high quality products and services that solve problems to our customers.",
  },
  {
    icon: "dream" as const,
    title: "The dream",
    text: "SCC Group will be a vibrant international company that combines people with great talents from different culture and expertise to make meaningful and valuable products, services that will improve the quality of life for our customers.",
  },
]

export default function AboutSection() {
  return (
    <section id="about">
      <Container className="pt-12 pb-20">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-12">
          <h2 className="text-2xl font-semibold text-balance sm:text-3xl">
            Driving change for almost{" "}
            <span className="whitespace-nowrap text-primary">20 years</span>
          </h2>
          <p className="text-base text-pretty text-muted-foreground">
            Established in 2007 through a strategic collaboration between
            Cambodian and Singaporean investors, SCC Group was founded with a
            singular mandate: to solve the most pressing environmental
            infrastructure challenges within the Kingdom.
          </p>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {points.map((point) => (
            <Card key={point.title}>
              <CardContent>
                <IconTile icon={point.icon} />
                <h3 className="mt-4 text-base font-semibold">{point.title}</h3>
                <p className="mt-1 text-muted-foreground">{point.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button asChild variant="secondary" className="mt-8">
          <Link href="/about">
            Learn more
            <ArrowRightIcon aria-hidden />
          </Link>
        </Button>
      </Container>
    </section>
  )
}
