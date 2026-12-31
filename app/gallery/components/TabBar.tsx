import { cn } from "@/lib/utils"
import type { Category } from "../data/galleryData"

interface TabBarProps {
  categories: Category[]
  activeCategory: string
  onSelect: (id: string) => void
}

export default function TabBar({
  categories,
  activeCategory,
  onSelect,
}: TabBarProps) {
  return (
    <div
      role="group"
      aria-label="Choose an album"
      className="flex flex-wrap gap-1 self-start rounded-xl bg-card p-1"
    >
      {categories.map((category) => {
        const isActive = activeCategory === category.id
        return (
          <button
            key={category.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(category.id)}
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm font-medium transition-colors",
              isActive
                ? "bg-primary-soft text-primary"
                : "text-muted-foreground hover:bg-accent hover:text-foreground"
            )}
          >
            {category.label}
            <span className="text-xs">{category.items.length}</span>
          </button>
        )
      })}
    </div>
  )
}
