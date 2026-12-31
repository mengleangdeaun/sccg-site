import HeroSection from "@/components/sections/hero"
import AboutSection from "@/components/sections/about"
import ServicesSection from "@/components/sections/services"

export default function Home() {
  return (
    <>
      {/* The map only shows on wide screens, so phones don't download it early. */}
      <link
        rel="preload"
        as="image"
        href="/Cambodia2.svg"
        type="image/svg+xml"
        media="(min-width: 1024px)"
        fetchPriority="high"
      />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
    </>
  )
}
