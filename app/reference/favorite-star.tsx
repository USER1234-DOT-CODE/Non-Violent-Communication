"use client";

/** Star toggle for favorites. Shows a symbol and a text label, so it never relies on color alone. */
export function FavoriteStar({ on, onToggle, name, tap }: { on: boolean; onToggle: () => void; name: string; tap: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={`${on ? "Remove" : "Add"} ${name} ${on ? "from" : "to"} favorites`}
      onClick={onToggle}
      className={`inline-flex ${tap} min-w-11 shrink-0 items-center justify-center gap-1 rounded-full border border-line bg-surface px-3 text-base font-bold hover:bg-surface-2`}
    >
      <span aria-hidden className="text-xl leading-none">
        {on ? "⭐" : "☆"}
      </span>
      <span>{on ? "Saved" : "Save"}</span>
    </button>
  );
}
