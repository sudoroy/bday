import { useState } from "react";

export function CandleWish() {
  const [blown, setBlown] = useState(false);

  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="bg-card border-border relative flex h-40 w-56 items-end justify-center rounded-t-[2rem] rounded-b-3xl border shadow-[var(--shadow-pop)]">
          <div className="bg-sprinkle-5/40 absolute inset-x-4 bottom-4 h-16 rounded-2xl" />
          <div className="bg-sprinkle-1/50 absolute inset-x-4 bottom-[4.5rem] h-8 rounded-xl" />
          <div className="absolute bottom-[6.5rem] flex flex-col items-center">
            <div className="relative h-6 w-3 rounded-t-md bg-[var(--sprinkle-2)]">
              {!blown && (
                <span className="animate-flicker absolute -top-5 left-1/2 h-5 w-3 -translate-x-1/2 rounded-full bg-[var(--sprinkle-1)] blur-[1px]" />
              )}
              {blown && (
                <span className="text-muted-foreground absolute -top-6 left-1/2 -translate-x-1/2 text-xs">
                  ~
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setBlown((b) => !b)}
        className="bg-primary text-primary-foreground mt-8 rounded-full px-6 py-3 text-sm font-semibold shadow-[var(--shadow-soft)] transition-transform hover:scale-105 active:scale-95"
      >
        {blown ? "Light it again" : "Blow out the candle"}
      </button>

      {blown && (
        <p className="animate-pop-in text-muted-foreground mt-5 max-w-sm text-center text-sm text-pretty">
          Wish made. Now go have the best year yet, Krina. 🤍
        </p>
      )}
    </div>
  );
}
