import Link from "next/link"
import { ArrowLeftIcon } from "@solar-icons/react/linear"

interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <header className="mb-12">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 rounded-sm py-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeftIcon className="size-4" aria-hidden />
        Back to home
      </Link>
      <h1 className="text-3xl font-semibold text-balance sm:text-4xl">
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-base text-pretty text-muted-foreground">
          {description}
        </p>
      )}
      {children}
    </header>
  )
}

export function SectionHeading({
  title,
  description,
}: {
  title: string
  description?: string
}) {
  return (
    <div className="mb-6">
      <h2 className="text-xl font-semibold text-balance sm:text-2xl">
        {title}
      </h2>
      {description && (
        <p className="mt-1 max-w-2xl text-sm text-pretty text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  )
}

/** The width and side margins that every page and the header and footer share. */
export function Container({
  className = "",
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  )
}
