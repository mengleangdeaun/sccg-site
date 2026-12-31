"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useTheme } from "next-themes"
import {
  AltArrowDownIcon,
  ArrowRightIcon,
  CloseIcon,
  HamburgerMenuIcon,
  MoonIcon,
  Sun2Icon,
} from "@solar-icons/react/linear"
import { Dialog } from "radix-ui"
import { solutionsData } from "@/app/solutions/data/solutionsData"
import { Button } from "@/components/ui/button"
import { Container } from "@/components/page-header"
import { cn } from "@/lib/utils"

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Solutions", href: "/solutions" },
  { name: "Gallery", href: "/gallery" },
  { name: "Careers", href: "/careers" },
]

function isCurrent(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href)
}

function navItemClass(current: boolean) {
  return cn(
    "inline-flex h-9 items-center rounded-lg px-3 text-sm font-medium transition-colors",
    current
      ? "bg-primary-soft text-primary"
      : "text-muted-foreground hover:bg-accent hover:text-foreground"
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      <MoonIcon className="dark:hidden" aria-hidden />
      <Sun2Icon className="hidden dark:block" aria-hidden />
    </Button>
  )
}

function SolutionsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(closeTimer.current), [])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      if (rootRef.current?.contains(document.activeElement)) {
        triggerRef.current?.focus()
      }
      setOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("keydown", onKeyDown)
    document.addEventListener("pointerdown", onPointerDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.removeEventListener("pointerdown", onPointerDown)
    }
  }, [open])

  const current = isCurrent(pathname, "/solutions")
  const close = () => setOpen(false)

  return (
    <div
      ref={rootRef}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return
        clearTimeout(closeTimer.current)
        setOpen(true)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "mouse") return
        closeTimer.current = setTimeout(close, 200)
      }}
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) close()
      }}
    >
      <div className={cn(navItemClass(current), "gap-0 p-0")}>
        <Link
          href="/solutions"
          onClick={close}
          aria-current={pathname === "/solutions" ? "page" : undefined}
          className="flex h-9 items-center rounded-lg pr-1 pl-3"
        >
          Solutions
        </Link>
        <button
          ref={triggerRef}
          type="button"
          aria-label="Show all solutions"
          aria-expanded={open}
          aria-controls="solutions-menu"
          onClick={() => {
            clearTimeout(closeTimer.current)
            setOpen(!open)
          }}
          className="flex h-9 items-center rounded-lg pr-2.5 pl-1"
        >
          <AltArrowDownIcon
            className={cn(
              "size-4 transition-transform duration-200",
              open && "rotate-180"
            )}
            aria-hidden
          />
        </button>
      </div>

      {/* The top padding keeps the pointer inside the menu on its way down. */}
      <div
        id="solutions-menu"
        className={cn(
          "absolute inset-x-0 top-full px-4 pt-2 transition-[opacity,visibility] duration-150 sm:px-6",
          open ? "visible opacity-100" : "invisible opacity-0"
        )}
      >
        <div className="rounded-xl bg-popover p-4 text-popover-foreground shadow-md">
          <div className="grid grid-cols-3 gap-4">
            {solutionsData.map((pillar) => (
              <div key={pillar.id}>
                <Link
                  href={`/solutions#${pillar.anchor}`}
                  onClick={close}
                  className="block rounded-lg px-3 py-2 text-sm font-semibold transition-colors hover:text-primary"
                >
                  {pillar.title}
                </Link>
                {pillar.subItems.map((sub) => (
                  <Link
                    key={sub.id}
                    href={`/solutions#${sub.slug}`}
                    onClick={close}
                    className="block rounded-lg px-3 py-2 transition-colors hover:bg-accent"
                  >
                    <span className="block text-sm font-medium">
                      {sub.name}
                    </span>
                    {sub.tagline && (
                      <span className="block text-xs text-muted-foreground">
                        {sub.tagline}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 border-t px-3 pt-3">
            <Link
              href="/solutions"
              onClick={close}
              className="inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Explore all solutions
              <ArrowRightIcon className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

function MobileMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false)
  const [solutionsOpen, setSolutionsOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <HamburgerMenuIcon aria-hidden />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-scrim duration-200 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-slot="sheet-content"
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-80 max-w-[85vw] flex-col overflow-y-auto bg-popover p-4 text-popover-foreground shadow-lg duration-200 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right data-[state=open]:animate-in data-[state=open]:slide-in-from-right"
        >
          <div className="mb-4 flex items-center justify-between pl-3">
            <Dialog.Title className="text-base font-semibold">
              SCC Group
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <CloseIcon aria-hidden />
              </Button>
            </Dialog.Close>
          </div>

          <nav aria-label="Main" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const item = (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={close}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={cn(
                    navItemClass(isCurrent(pathname, link.href)),
                    "h-11 min-h-11 w-full text-base"
                  )}
                >
                  {link.name}
                </Link>
              )
              if (link.href !== "/solutions") return item

              return (
                <div key={link.name}>
                  <div className="flex items-center gap-1">
                    {item}
                    <button
                      type="button"
                      aria-label="Show all solutions"
                      aria-expanded={solutionsOpen}
                      onClick={() => setSolutionsOpen(!solutionsOpen)}
                      className="flex size-11 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent"
                    >
                      <AltArrowDownIcon
                        className={cn(
                          "size-4 transition-transform duration-200",
                          solutionsOpen && "rotate-180"
                        )}
                        aria-hidden
                      />
                    </button>
                  </div>
                  {solutionsOpen && (
                    <div className="mt-1 mb-2 ml-3 border-l pl-2">
                      {solutionsData.map((pillar) => (
                        <div key={pillar.id} className="py-1">
                          <Link
                            href={`/solutions#${pillar.anchor}`}
                            onClick={close}
                            className="block rounded-lg px-3 py-2 text-sm font-semibold"
                          >
                            {pillar.title}
                          </Link>
                          {pillar.subItems.map((sub) => (
                            <Link
                              key={sub.id}
                              href={`/solutions#${sub.slug}`}
                              onClick={close}
                              className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export default function Navbar() {
  const pathname = usePathname() ?? "/"

  return (
    <header className="sticky top-0 z-40 border-b bg-card">
      <Container className="relative flex h-16 items-center justify-between">
        <Link href="/" className="rounded-sm">
          <Image
            src="/logo.png"
            alt="SCC Group"
            width={132}
            height={60}
            loading="eager"
            className="h-10 w-auto"
          />
        </Link>

        <div className="flex items-center gap-1">
          <nav
            aria-label="Main"
            className="mr-2 hidden items-center gap-1 md:flex"
          >
            {navLinks.map((link) =>
              link.href === "/solutions" ? (
                <SolutionsMenu key={link.name} pathname={pathname} />
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={pathname === link.href ? "page" : undefined}
                  className={navItemClass(isCurrent(pathname, link.href))}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>
          <ThemeToggle />
          <div className="md:hidden">
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </Container>
    </header>
  )
}
