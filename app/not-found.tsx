import Link from "next/link"
import { ArrowLeftIcon } from "@solar-icons/react/linear"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/page-header"

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-24 text-center sm:py-32">
      <h1 className="text-3xl font-semibold sm:text-4xl">Page not found</h1>
      <p className="mt-3 max-w-lg text-base text-pretty text-muted-foreground">
        The page you requested could not be located or may have been moved.
        Please verify the URL or return to the homepage.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">
          <ArrowLeftIcon aria-hidden />
          Return to home
        </Link>
      </Button>
    </Container>
  )
}
