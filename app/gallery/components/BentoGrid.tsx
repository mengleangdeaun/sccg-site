import Image from "next/image"
import { PlayIcon } from "@solar-icons/react/bold"
import { cn } from "@/lib/utils"
import type { GalleryItem } from "../data/galleryData"

interface BentoGridProps {
  items: GalleryItem[]
  label: string
  onOpen: (index: number) => void
}

const sizes: Record<GalleryItem["size"], { cell: string; image: string }> = {
  lg: {
    cell: "col-span-2 row-span-2",
    image: "(max-width: 768px) 100vw, (max-width: 1024px) 67vw, 620px",
  },
  md: {
    cell: "col-span-2",
    image: "(max-width: 768px) 100vw, (max-width: 1024px) 67vw, 620px",
  },
  tall: {
    cell: "row-span-2",
    image: "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 310px",
  },
  sm: {
    cell: "",
    image: "(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 310px",
  },
}

export default function BentoGrid({ items, label, onOpen }: BentoGridProps) {
  return (
    <div className="grid animate-in grid-flow-dense auto-rows-[180px] grid-cols-2 gap-3 duration-300 fade-in-0 sm:auto-rows-[200px] sm:gap-4 md:grid-cols-3 lg:auto-rows-[220px] lg:grid-cols-4">
      {items.map((item, index) => {
        const name = item.title || `${label} ${index + 1}`
        const isVideo = item.type === "video"
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onOpen(index)}
            aria-label={`${isVideo ? "Play video" : "View photo"}: ${name}`}
            className={cn(
              "group relative overflow-hidden rounded-xl bg-secondary",
              sizes[item.size].cell
            )}
          >
            <Image
              src={item.thumbnail}
              alt=""
              fill
              sizes={sizes[item.size].image}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {isVideo && (
              <span className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <PlayIcon className="size-5" aria-hidden />
              </span>
            )}
            {item.title && (
              <span className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] truncate rounded-sm bg-card px-2 py-1 text-xs font-medium text-card-foreground">
                {item.title}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
