import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Sprinkles } from "@/components/birthday/Sprinkles";
import { Countdown } from "@/components/birthday/Countdown";
import { ReasonCard } from "@/components/birthday/ReasonCard";
import { CandleWish } from "@/components/birthday/CandleWish";
import { reasons } from "@/components/birthday/reasons";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Happy 28th Birthday, Krina Hatkar 🎂" },
      {
        name: "description",
        content:
          "A little interactive birthday page for Krina Hatkar — 28 reasons why her 28th year is going to be the best one yet.",
      },
      { property: "og:title", content: "Happy 28th Birthday, Krina Hatkar 🎂" },
      {
        property: "og:description",
        content:
          "28 reasons, a countdown, and a candle to blow out — a tiny celebration made just for Krina.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState<Set<number>>(new Set());

  const handleOpen = (i: number) =>
    setOpened((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));

  const allOpen = opened.size === reasons.length;

  return (
    <div className="text-foreground relative min-h-screen">
      <Sprinkles />

      <main className="relative mx-auto max-w-5xl px-5 pb-24">
        <header className="flex flex-col items-center pt-20 pb-16 text-center md:pt-28">
          <span className="border-border bg-card/70 text-muted-foreground rounded-full border px-4 py-1 text-[0.7rem] tracking-[0.25em] uppercase backdrop-blur">
            17 August 1998
          </span>

          <h1 className="font-display mt-7 text-5xl leading-[1.05] text-balance md:text-7xl">
            Happy Birthday,
            <br />
            <span className="text-primary">Krina Hatkar</span>
          </h1>

          <p className="text-muted-foreground mt-6 max-w-md text-base text-pretty md:text-lg">
            Twenty-eight looks very good on you. Here's a tiny corner of the
            internet built just to say so.
          </p>

          <svg
            viewBox="0 0 120 110"
            className="animate-bob mt-8 h-28 w-28 md:h-32 md:w-32"
            aria-hidden
          >
            <rect x="56" y="14" width="8" height="20" rx="4" fill="var(--sprinkle-2)" />
            <ellipse cx="60" cy="10" rx="6" ry="9" fill="var(--sprinkle-1)" />
            <rect x="18" y="52" width="84" height="30" rx="12" fill="var(--sprinkle-5)" />
            <rect x="26" y="34" width="68" height="26" rx="12" fill="var(--sprinkle-3)" />
            <rect x="12" y="78" width="96" height="20" rx="10" fill="var(--sprinkle-4)" />
            <circle cx="40" cy="66" r="3" fill="var(--card)" />
            <circle cx="60" cy="72" r="3" fill="var(--card)" />
            <circle cx="80" cy="64" r="3" fill="var(--card)" />
          </svg>


          <div className="mt-10">
            <Countdown />
          </div>
        </header>

        <section aria-labelledby="reasons-heading" className="pt-4">
          <div className="mb-8 flex flex-col items-center text-center">
            <h2 id="reasons-heading" className="font-display text-3xl md:text-4xl">
              28 reasons this year is yours
            </h2>
            <p className="text-muted-foreground mt-3 text-sm">
              Flip every card — {opened.size} of {reasons.length} opened
            </p>
            <div className="bg-muted mt-4 h-2 w-56 overflow-hidden rounded-full">
              <div
                className="bg-primary h-full rounded-full transition-[width] duration-500"
                style={{ width: `${(opened.size / reasons.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {reasons.map((text, i) => (
              <ReasonCard key={i} index={i} text={text} onOpen={handleOpen} />
            ))}
          </div>

          {allOpen && (
            <p className="animate-pop-in font-display text-primary mt-10 text-center text-xl">
              That's all 28. Every single one true. 🎉
            </p>
          )}
        </section>

        <section
          aria-labelledby="wish-heading"
          className="border-border mt-24 border-t pt-20"
        >
          <h2
            id="wish-heading"
            className="font-display mb-10 text-center text-3xl md:text-4xl"
          >
            Make a wish, Krina
          </h2>
          <CandleWish />
        </section>

        <footer className="text-muted-foreground mt-20 text-center text-xs tracking-[0.2em] uppercase">
          Made with love · 17 August
        </footer>
      </main>
    </div>
  );
}
