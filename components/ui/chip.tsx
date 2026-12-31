/** A small, plain label for a product or material. */
export function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-sm bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
      {children}
    </li>
  )
}

export function ChipList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </ul>
  )
}
