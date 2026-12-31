"use client"

import { useState } from "react"
import { categories } from "./data/galleryData"
import TabBar from "./components/TabBar"
import BentoGrid from "./components/BentoGrid"
import MediaModal from "./components/MediaModal"

function count(total: number, noun: string) {
  return `${total} ${noun}${total === 1 ? "" : "s"}`
}

export default function GalleryClient() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const category = categories.find((c) => c.id === activeCategory)!
  const { items, label } = category
  const videos = items.filter((item) => item.type === "video").length

  const step = (by: number) =>
    setOpenIndex((index) =>
      index === null ? null : (index + by + items.length) % items.length
    )

  return (
    <>
      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-semibold">{label}</h2>
          <p className="text-sm text-muted-foreground">
            {count(items.length - videos, "photo")}, {count(videos, "video")}
          </p>
        </div>
        <TabBar
          categories={categories}
          activeCategory={activeCategory}
          onSelect={setActiveCategory}
        />
      </div>

      <BentoGrid
        key={activeCategory}
        items={items}
        label={label}
        onOpen={setOpenIndex}
      />

      <MediaModal
        items={items}
        label={label}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onStep={step}
      />
    </>
  )
}
