import Link from "next/link"
import Image from "next/image"
import { ArrowRightIcon } from "@solar-icons/react/linear"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/page-header"

export default function HeroSection() {
  return (
    <section id="home">
      <Container className="grid items-center gap-12 py-16 sm:py-20 lg:min-h-[36rem] lg:grid-cols-2">
        <div>
          <h1 className="text-3xl font-semibold text-balance sm:text-4xl">
            Controlling <span className="text-primary">heat</span>.
            <br />
            Empowering <span className="text-primary">Cambodia</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-pretty text-muted-foreground">
            We offer high-quality, scientifically verified materials and
            integration services designed to decisively solve physical
            environmental problems for our customers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/solutions">
                Explore solutions
                <ArrowRightIcon aria-hidden />
              </Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/about">View corporate mandate</Link>
            </Button>
          </div>
        </div>

        <div className="hidden justify-center lg:flex">
          <Image
            src="/Cambodia2.svg"
            alt="Map of Cambodia"
            width={655}
            height={601}
            className="h-auto w-full max-w-md dark:opacity-60"
          />
        </div>
      </Container>
    </section>
  )
}
