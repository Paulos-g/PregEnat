import type { BabyCareNavItem } from "../Data/Baby-care-carousel-info";

// ─── Props ────────────────────────────────────────────────────────────────────
interface BabyCareNavProps {
  /** Navigation items to render — names come from data, not hardcoded here */
  items: BabyCareNavItem[];
  /** ID of the currently active stage */
  activeId: string;
  /** Called with the selected item's ID when the user clicks a nav item */
  onSelect: (id: string) => void;
}

// ─── Component ────────────────────────────────────────────────────────────────
function BabyCareNav({ items, activeId, onSelect }: BabyCareNavProps) {
  return (
    <nav
      aria-label="Baby development stages"
      className="w-full overflow-x-auto pb-1"
    >
      <ul className="flex min-w-max items-center justify-center gap-2 sm:gap-3 px-4 sm:px-0">
        {items.map((item) => {
          const isActive = item.id === activeId;
          return (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => onSelect(item.id)}
                className={[
                  // base
                  "flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold",
                  "transition-all duration-300 ease-out cursor-pointer whitespace-nowrap",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ee4389]/50",
                  // active vs inactive
                  isActive
                    ? "bg-gradient-to-r from-[#ee4389] to-[#d63578] text-white shadow-[0_6px_20px_rgb(238_67_137_/_35%)] scale-[1.04]"
                    : "bg-white/80 text-[#8c5777] border border-[#e8d5e8] hover:bg-pink-50 hover:border-pink-300 hover:text-[#ce2974] hover:-translate-y-0.5 hover:shadow-sm",
                ].join(" ")}
              >
                <span className="text-base leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                {item.name}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default BabyCareNav;
