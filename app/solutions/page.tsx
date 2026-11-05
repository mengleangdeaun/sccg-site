import { Metadata } from "next";
import Footer from "@/components/footer";
import Navbar from "@/components/navbar";
import Link from "next/link";
import { solutionsData, buildingMaterialsTaxonomy } from "./data/solutionsData";

export const metadata: Metadata = {
  title: "Commercial Solutions | SCC Group",
  description:
    "Integrated commercial solutions across Automotive Solutions, Building Materials Supply Taxonomy, and Healthcare verticals within the Kingdom of Cambodia.",
  openGraph: {
    title: "Commercial Solutions | SCC Group",
    description:
      "Explore SCC Group's 3 core solution divisions: Automotive Solutions, Building Materials Taxonomy, and Healthcare.",
    url: "https://www.scc-group.asia/solutions",
  },
};

export default function SolutionsPage() {
  const automotivePillar = solutionsData.find((s) => s.id === "automotive")!;
  const buildingPillar = solutionsData.find((s) => s.id === "building-materials")!;
  const healthcarePillar = solutionsData.find((s) => s.id === "healthcare")!;

  return (
    <div className="relative min-h-screen bg-gray-100 dark:bg-neutral-900 text-gray-900 dark:text-gray-50 font-sans selection:bg-red-500 selection:text-white antialiased transition-colors duration-300">
      {/* Background Grid */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]"></div>

      <Navbar />

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-24">
        {/* Breadcrumb */}
        <Link
          href="/"
          className="inline-flex items-center px-3 py-2 gap-2 text-sm font-bold text-red-500 hover:text-red-600 transition-colors mb-6 uppercase"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            color="currentColor"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M10.5303 5.46967C10.8232 5.76256 10.8232 6.23744 10.5303 6.53033L5.81066 11.25H20C20.4142 11.25 20.75 11.5858 20.75 12C20.75 12.4142 20.4142 12.75 20 12.75H5.81066L10.5303 17.4697C10.8232 17.7626 10.8232 18.2374 10.5303 18.5303C10.2374 18.8232 9.76256 18.8232 9.46967 18.5303L3.46967 12.5303C3.17678 12.2374 3.17678 11.7626 3.46967 11.4697L9.46967 5.46967C9.76256 5.17678 10.2374 5.17678 10.5303 5.46967Z"
              fill="currentColor"
            ></path>
          </svg>
          Return to Home
        </Link>

        {/* Editorial Header */}
        <div className="mb-12 pb-8 border-b border-zinc-200 dark:border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-3">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 dark:text-white">
                Commercial
                <span className="text-red-600"> Solutions</span>
              </h1>
            </div>

            <div className="lg:col-span-5 space-y-4 lg:pb-1">
              <p className="text-base text-left md:text-right text-zinc-600 dark:text-zinc-400 border-r-4 border-red-600 pr-4 font-sans">
                Standardized import, technical specification, and multi-sector distribution spanning Automotive protection, Building Materials infrastructure, and Healthcare supply.
              </p>
            </div>
          </div>

          {/* Quick Jump Navigation Bar */}
          <div className="mt-8 pt-6 flex flex-wrap gap-3">
            {solutionsData.map((item) => (
              <a
                key={item.id}
                href={`#${item.anchor}`}
                className="inline-flex items-center px-4 py-2 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 hover:border-red-600 dark:hover:border-red-500 text-xs font-semibold uppercase tracking-wide text-zinc-800 dark:text-zinc-200 transition-colors shadow-xs"
              >
                <span>{item.title}</span>
              </a>
            ))}
          </div>
        </div>

        {/* =========================================================
            AUTOMOTIVE SOLUTIONS
        ========================================================== */}
        <section id="automotive" className="mb-20 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-white/10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white uppercase flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-red-600 inline-block"></span>
                {automotivePillar.title}
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-400 font-light">
              {automotivePillar.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {automotivePillar.subItems.map((sub) => (
              <div
                key={sub.id}
                id={sub.slug}
                className="scroll-mt-28 group p-8 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 relative transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
              >
                {/* Glowing Top Border */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <div className="absolute right-0 bottom-0 w-12 h-3 bg-red-500" />

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white uppercase mb-2">
                    {sub.name}
                  </h3>

                  {sub.tagline && (
                    <p className="text-xs font-mono text-red-600 dark:text-red-500 font-medium mb-4">
                      {sub.tagline}
                    </p>
                  )}

                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6 font-light">
                    {sub.description}
                  </p>
                </div>

                {sub.items && (
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                      Key Capabilities & Specifications
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {sub.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300 rounded-none"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            BUILDING MATERIALS (CURRENT SUPPLY TAXONOMY)
        ========================================================== */}
        <section id="building-materials" className="mb-20 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-white/10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white uppercase flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-red-600 inline-block"></span>
                {buildingPillar.title}
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-400 font-light">
              Standardized import, supply, and integration logistics across 11 distinct commercial infrastructure verticals operating within the Kingdom of Cambodia.
            </p>
          </div>

          {/* The Detailed 11-Vertical Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildingMaterialsTaxonomy.map((v, i) => (
              <div
                key={i}
                className="group p-8 bg-white dark:bg-zinc-950 backdrop-blur-sm border border-zinc-200 dark:border-white/10 transition-all duration-300 relative hover:shadow-md"
              >
                <div className="absolute right-0 bottom-0 w-12 h-3 bg-red-500" />
                <div className="absolute top-0 left-0 w-full h-0.5 bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>

                <div className="flex items-start justify-between mb-8">
                  <h3 className="text-sm font-bold tracking-wide text-red-600 dark:text-red-500 uppercase">
                    {v.cat}
                  </h3>
                  <span className="text-xs font-mono text-zinc-400">
                    {i < 9 ? `0${i + 1}` : i + 1}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {v.items.map((item, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="px-2 py-1 bg-gray-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs text-zinc-600 dark:text-zinc-300 rounded-none"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            HEALTHCARE
        ========================================================== */}
        <section id="healthcare" className="mb-20 scroll-mt-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-4 border-b border-zinc-200 dark:border-white/10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white uppercase flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-red-600 inline-block"></span>
                {healthcarePillar.title}
              </h2>
            </div>
            <p className="max-w-xl text-sm text-zinc-600 dark:text-zinc-400 font-light">
              {healthcarePillar.tagline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {healthcarePillar.subItems.map((sub) => (
              <div
                key={sub.id}
                id={sub.slug}
                className="scroll-mt-28 group p-8 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 relative transition-all duration-300 hover:shadow-xl flex flex-col justify-between"
              >
                {/* Glowing Top Border */}
                <div className="absolute top-0 left-0 w-full h-0.5 bg-red-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                <div className="absolute right-0 bottom-0 w-12 h-3 bg-red-500" />

                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white uppercase mb-2">
                    {sub.name}
                  </h3>

                  {sub.tagline && (
                    <p className="text-xs font-mono text-red-600 dark:text-red-500 font-medium mb-4">
                      {sub.tagline}
                    </p>
                  )}

                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6 font-light">
                    {sub.description}
                  </p>
                </div>

                {sub.items && (
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-zinc-400 mb-3">
                      Formulations & Product Categories
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {sub.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-1 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-medium text-zinc-700 dark:text-zinc-300 rounded-none"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* =========================================================
            BOTTOM INQUIRIES & DISTRIBUTION BANNER
        ========================================================== */}
        <div className="mt-16 p-8 md:p-12 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-white/10 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl md:text-3xl font-bold uppercase text-zinc-900 dark:text-white">
              Need technical specs or commercial supply?
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-xl">
              Connect directly with our division engineers and commercial distribution team across Cambodia.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <a
              href="mailto:sccg.cambodia@gmail.com"
              className="px-6 py-3.5 bg-red-600 text-white text-xs font-bold uppercase tracking-wider hover:bg-red-500 transition-colors"
            >
              Contact Us
            </a>
            <a
              href="tel:+85589222027"
              className="px-6 py-3.5 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-white/10 text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-white hover:border-red-600 transition-colors"
            >
              +855 89 222 027
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
