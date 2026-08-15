import { useMemo } from "react";

const colors = [
  "bg-sprinkle-1",
  "bg-sprinkle-2",
  "bg-sprinkle-3",
  "bg-sprinkle-4",
  "bg-sprinkle-5",
];

export function Sprinkles({ count = 26 }: { count?: number }) {
  const bits = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 97) % 100,
        delay: (i * 1.37) % 12,
        duration: 9 + ((i * 3.1) % 8),
        color: colors[i % colors.length],
        round: i % 3 === 0,
        size: 6 + (i % 4) * 3,
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      {bits.map((b) => (
        <span
          key={b.id}
          className={`animate-drift absolute top-0 ${b.color} ${
            b.round ? "rounded-full" : "rounded-[2px]"
          } opacity-70`}
          style={{
            left: `${b.left}%`,
            width: b.size,
            height: b.round ? b.size : b.size * 1.8,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
