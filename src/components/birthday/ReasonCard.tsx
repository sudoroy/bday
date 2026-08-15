import { useState } from "react";

const hues = [
  "bg-sprinkle-1/25",
  "bg-sprinkle-2/25",
  "bg-sprinkle-3/25",
  "bg-sprinkle-4/25",
  "bg-sprinkle-5/25",
];

export function ReasonCard({
  index,
  text,
  onOpen,
}: {
  index: number;
  text: string;
  onOpen: (i: number) => void;
}) {
  const [flipped, setFlipped] = useState(false);

  const toggle = () => {
    if (!flipped) onOpen(index);
    setFlipped((f) => !f);
  };


  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={flipped}
      aria-label={`Reason ${index + 1}`}
      className="perspective-1000 group h-40 w-full focus-visible:outline-none"
    >
      <div
        className={`card-3d relative h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-1 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <div
          className={`backface-hidden border-border absolute inset-0 flex flex-col items-center justify-center rounded-3xl border ${
            hues[index % hues.length]
          } shadow-[var(--shadow-soft)]`}
        >
          <span className="font-display text-foreground/80 text-4xl">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="text-muted-foreground mt-1 text-[0.65rem] tracking-[0.18em] uppercase">
            tap to open
          </span>
        </div>
        <div className="backface-hidden rotate-y-180 bg-card border-border absolute inset-0 flex items-center justify-center rounded-3xl border px-4 text-center shadow-[var(--shadow-pop)]">
          <p className="text-foreground text-sm leading-snug text-pretty md:text-[0.95rem]">
            {text}
          </p>
        </div>
      </div>
    </button>
  );
}
