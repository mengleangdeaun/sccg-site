"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

// ─── Pixel font: each letter is 5 columns × 7 rows ───────────────
const LETTERS: Record<string, number[][]> = {
  S: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0],
    [0, 1, 1, 1, 0],
    [0, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  C: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  G: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 0],
    [1, 0, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  R: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
  ],
  O: [
    [0, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  U: [
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [0, 1, 1, 1, 0],
  ],
  P: [
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 1],
    [1, 0, 0, 0, 1],
    [1, 1, 1, 1, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
    [1, 0, 0, 0, 0],
  ],
};

const LETTER_W = 5;
const LETTER_H = 7;
const LETTER_GAP = 1;
const LINE_GAP = 2;

// ─── Mosaic images ───────────────────────────────────────────────
const MOSAIC_IMAGES = [
  "/gallery/csr/photo_2026-07-01_11-37-25.jpg",
  "/gallery/others/photo_2026-07-01_12-16-19.jpg",
  "/gallery/training/photo_2026-06-04_17-36-51.jpg",
  "/gallery/training/photo_2026-05-06_17-45-06.jpg",
  "/gallery/csr/photo_2026-07-01_11-35-17.jpg",
  "/gallery/training/photo_2026-07-01_13-54-08.jpg",
  "/gallery/training/photo_2026-07-01_12-27-38.jpg",
  "/gallery/training/photo_2026-05-06_17-45-06 (2).jpg",
  "/gallery/csr/photo_2025-10-18_13-58-22.jpg",
  "/gallery/csr/photo_2025-12-22_15-34-26.jpg",
  "/gallery/csr/photo_2026-07-01_11-24-04.jpg",
  "/gallery/csr/photo_2026-07-01_11-23-21.jpg",
  "/gallery/tbd/photo_2022-12-18_17-14-01.jpg",
  "/gallery/tbd/photo_2024-04-11_17-27-02.jpg",
  "/gallery/tbd/photo_2021-10-23_14-14-03.jpg",
  "/gallery/tbd/photo_2023-12-24_11-41-36.jpg",
];

// ─── Build 2-line pixel grid: "SCC" on top, "GROUP" below ────────
function buildGrid(line1: string, line2: string) {
  const getLetters = (word: string) =>
    word.split("").map((ch) => LETTERS[ch.toUpperCase()]);

  const getLineWidth = (letters: number[][][]) =>
    letters.length * LETTER_W + (letters.length - 1) * LETTER_GAP;

  const l1 = getLetters(line1);
  const l2 = getLetters(line2);
  const w1 = getLineWidth(l1);
  const w2 = getLineWidth(l2);
  const totalW = Math.max(w1, w2);
  const totalH = LETTER_H + LINE_GAP + LETTER_H;

  const grid: boolean[][] = Array.from({ length: totalH }, () =>
    Array(totalW).fill(false)
  );

  const writeLine = (
    letters: number[][][],
    lineWidth: number,
    rowOffset: number
  ) => {
    let col = Math.floor((totalW - lineWidth) / 2);
    for (let li = 0; li < letters.length; li++) {
      const letter = letters[li];
      for (let r = 0; r < LETTER_H; r++) {
        for (let c = 0; c < LETTER_W; c++) {
          if (letter[r][c]) {
            grid[rowOffset + r][col + c] = true;
          }
        }
      }
      col += LETTER_W + LETTER_GAP;
    }
  };

  writeLine(l1, w1, 0);
  writeLine(l2, w2, LETTER_H + LINE_GAP);

  return { grid, totalW, totalH };
}

const { grid, totalW, totalH } = buildGrid("SCC", "GROUP");

const TILES = grid
  .flatMap((cells, row) =>
    cells.flatMap((on, col) => (on ? [{ row, col }] : []))
  )
  .map((cell, i) => ({
    ...cell,
    src: MOSAIC_IMAGES[i % MOSAIC_IMAGES.length],
    // Tiles near the middle show first.
    delay: Math.round(
      Math.hypot(cell.row - totalH / 2, cell.col - totalW / 2) * 60
    ),
  }));

export default function PhotoGroup() {
  const [isVisible, setIsVisible] = useState(false);
  const mosaicRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mosaicRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsVisible(true);
        observer.disconnect();
      },
      { threshold: 0.05, rootMargin: "50px" }
    );
    observer.observe(mosaicRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="rounded-xl bg-card px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <h2 className="text-xl font-semibold sm:text-2xl">
          Built from every moment
        </h2>
        <p className="mx-auto mt-1 max-w-sm text-sm text-balance text-muted-foreground">
          Each tile is a real photo from our journey, together they form who we
          are.
        </p>
      </div>

      <div
        ref={mosaicRef}
        role="img"
        aria-label="The words SCC Group, made from photos of our team"
        className="mx-auto grid max-w-3xl gap-0.5 sm:gap-1"
        style={{
          gridTemplateColumns: `repeat(${totalW}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${totalH}, auto)`,
        }}
      >
        {TILES.map(({ row, col, src, delay }) => (
          <div
            key={`${row}-${col}`}
            className={cn(
              "relative aspect-square overflow-hidden rounded-[2px] bg-secondary transition duration-500 motion-reduce:delay-0! sm:rounded-sm",
              isVisible ? "scale-100 opacity-100" : "scale-50 opacity-0"
            )}
            style={{
              gridRow: row + 1,
              gridColumn: col + 1,
              transitionDelay: `${delay}ms`,
            }}
          >
            <Image src={src} alt="" fill sizes="32px" className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
