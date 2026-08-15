import { useEffect, useState } from "react";

function nextBirthday(now: Date) {
  const year = now.getFullYear();
  const thisYear = new Date(year, 7, 17, 0, 0, 0);
  return now < thisYear ? thisYear : new Date(year + 1, 7, 17, 0, 0, 0);
}

type Parts = { d: number; h: number; m: number; s: number; isToday: boolean };

function compute(): Parts {
  const now = new Date();
  const isToday = now.getMonth() === 7 && now.getDate() === 17;
  const diff = Math.max(0, nextBirthday(now).getTime() - now.getTime());
  return {
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff / 3600000) % 24),
    m: Math.floor((diff / 60000) % 60),
    s: Math.floor((diff / 1000) % 60),
    isToday,
  };
}

export function Countdown() {
  const [parts, setParts] = useState<Parts | null>(null);

  useEffect(() => {
    setParts(compute());
    const id = setInterval(() => setParts(compute()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!parts) {
    return <div className="h-24" aria-hidden />;
  }

  if (parts.isToday) {
    return (
      <p className="font-display text-primary animate-bob text-2xl md:text-3xl">
        It's today! 🎂 Happy Birthday, Krina!
      </p>
    );
  }

  const cells = [
    { v: parts.d, l: "days" },
    { v: parts.h, l: "hours" },
    { v: parts.m, l: "mins" },
    { v: parts.s, l: "secs" },
  ];

  return (
    <div className="flex justify-center gap-3 md:gap-4">
      {cells.map((c) => (
        <div
          key={c.l}
          className="bg-card/80 border-border w-[4.5rem] rounded-2xl border px-3 py-3 shadow-[var(--shadow-soft)] backdrop-blur md:w-24"
        >
          <div className="font-display text-primary text-2xl leading-none tabular-nums md:text-4xl">
            {String(c.v).padStart(2, "0")}
          </div>
          <div className="text-muted-foreground mt-1 text-[0.6rem] tracking-[0.2em] uppercase">
            {c.l}
          </div>
        </div>
      ))}
    </div>
  );
}
