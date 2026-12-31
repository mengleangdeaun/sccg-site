"use client"

import { useRef } from "react"
import Image from "next/image"
import {
  AltArrowLeftIcon,
  AltArrowRightIcon,
  CloseIcon,
} from "@solar-icons/react/linear"
import { Dialog } from "radix-ui"
import { Button } from "@/components/ui/button"
import type { GalleryItem } from "../data/galleryData"

interface MediaModalProps {
  items: GalleryItem[]
  label: string
  index: number | null
  onClose: () => void
  onStep: (by: number) => void
}

export default function MediaModal({
  items,
  label,
  index,
  onClose,
  onStep,
}: MediaModalProps) {
  const openerRef = useRef<HTMLElement | null>(null)
  const item = index === null ? null : items[index]

  return (
    <Dialog.Root open={item !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 animate-in bg-scrim duration-200 fade-in-0" />
        {item && index !== null && (
          <Dialog.Content
            data-slot="dialog-content"
            aria-describedby={undefined}
            // There is no Dialog.Trigger, so give focus back to the photo here.
            onOpenAutoFocus={() => {
              openerRef.current = document.activeElement as HTMLElement | null
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault()
              openerRef.current?.focus()
            }}
            onKeyDown={(event) => {
              // A focused video uses the arrow keys to seek.
              if (event.target instanceof HTMLVideoElement) return
              if (event.key === "ArrowLeft") onStep(-1)
              if (event.key === "ArrowRight") onStep(1)
            }}
            className="fixed top-1/2 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-4xl -translate-x-1/2 -translate-y-1/2 animate-in rounded-2xl bg-popover p-3 text-popover-foreground shadow-lg duration-200 fade-in-0"
          >
            <div className="relative h-[min(70svh,38rem)] overflow-hidden rounded-lg bg-secondary">
              {item.type === "video" ? (
                <video
                  key={item.id}
                  src={item.src}
                  poster={item.thumbnail}
                  controls
                  autoPlay
                  playsInline
                  className="size-full object-contain"
                />
              ) : (
                <Image
                  key={item.id}
                  src={item.src}
                  alt={item.title || `${label} photo ${index + 1}`}
                  fill
                  loading="eager"
                  sizes="(max-width: 928px) 100vw, 872px"
                  className="object-contain"
                />
              )}
            </div>

            <div className="mt-3 flex items-center gap-2 pl-1">
              <div className="mr-auto min-w-0">
                <Dialog.Title className="truncate text-sm font-semibold">
                  {item.title || label}
                </Dialog.Title>
                <p className="text-xs text-muted-foreground">
                  {index + 1} of {items.length}
                  {item.description && `. ${item.description}`}
                </p>
              </div>
              <Button
                variant="secondary"
                size="icon"
                aria-label="Previous"
                onClick={() => onStep(-1)}
              >
                <AltArrowLeftIcon aria-hidden />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                aria-label="Next"
                onClick={() => onStep(1)}
              >
                <AltArrowRightIcon aria-hidden />
              </Button>
              <Dialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label="Close">
                  <CloseIcon aria-hidden />
                </Button>
              </Dialog.Close>
            </div>
          </Dialog.Content>
        )}
      </Dialog.Portal>
    </Dialog.Root>
  )
}
