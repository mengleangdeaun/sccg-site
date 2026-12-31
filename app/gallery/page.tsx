import { Metadata } from "next"
import { Container, PageHeader } from "@/components/page-header"
import GalleryClient from "./GalleryClient"

// Export the metadata for the Gallery page
export const metadata: Metadata = {
  title: "Gallery",
  description: "Gallery of SCC Group. We build human capital through structured hiring, intensive onboarding, and performance-based promotion.",
  openGraph: {
    title: "Gallery | SCC Group",
    description: "Explore career opportunities across our departments. We build human capital through structured hiring and performance-based promotion.",
    url: "https://www.scc-group.asia/gallery",
  }
};

export default function GalleryPage() {
  return (
    <Container className="pt-10 pb-20">
      <PageHeader
        title="Our activities"
        description="Explore our collection of photos and videos from our works, training sessions, team activities, corporate social responsibility, and more."
      />
      <GalleryClient />
    </Container>
  )
}
