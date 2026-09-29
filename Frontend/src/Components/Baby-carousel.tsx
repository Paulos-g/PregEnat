import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import BabyCareNav from "./Baby-care-nav";
import {
  babyCareCarouselInfo,
  babyCareNavItems,
  type BabyCareCategory,
} from "../Data/Baby-care-carousel-info";

// ─── Category card ────────────────────────────────────────────────────────────
// Renders one of the six development-category panels (Physical, Cognitive, etc.)
function CategoryCard({ category }: { category: BabyCareCategory }) {
  return (
    <article
      className={[
        "flex flex-col rounded-2xl border p-5 sm:p-6",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-1 hover:shadow-md",
        category.bgClass,
      ].join(" ")}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className={[
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white text-lg shadow-sm",
            category.iconBgClass,
          ].join(" ")}
          aria-hidden="true"
        >
          {category.icon}
        </div>
        <h3 className="font-bold text-[#3b1227] text-base sm:text-lg">
          {category.title}
        </h3>
      </div>

      {/* Bullet items */}
      <ul className="flex flex-col gap-2">
        {category.items.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-[#8c5777]">
            <FaCheckCircle
              className="mt-0.5 shrink-0 text-[#ee4389] text-base"
              aria-hidden="true"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

// ─── Main carousel ────────────────────────────────────────────────────────────
function BabyCareCarousel() {
  // Use first stage's id as the default active stage
  const [activeId, setActiveId] = useState(babyCareCarouselInfo[0].id);

  // Derive the active stage from the selected id
  const activeStage =
    babyCareCarouselInfo.find((stage) => stage.id === activeId) ??
    babyCareCarouselInfo[0];

  return (
    <section className="w-full px-4 sm:px-6 lg:px-16 pb-14 lg:pb-20">
      <div className="mx-auto max-w-6xl">
        {/* ── Navigation ── */}
        <div className="mb-8">
          <BabyCareNav
            items={babyCareNavItems}
            activeId={activeId}
            onSelect={setActiveId}
          />
        </div>

        {/* ── Stage header card ── */}
        <div
          key={activeStage.id + "-header"}
          className={[
            "mb-6 flex items-center gap-5 rounded-2xl bg-white border border-gray-100",
            "px-6 py-5 shadow-sm",
            "animate-fade-in",
          ].join(" ")}
          style={{ animation: "babyCareCardIn 0.35s ease both" }}
        >
          <span className="text-5xl leading-none shrink-0" aria-hidden="true">
            {activeStage.emoji}
          </span>
          <div>
            <span className="block text-[0.65rem] font-extrabold uppercase tracking-widest text-[#ce2974] mb-1">
              {activeStage.stageLabel}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3b1227] mb-1">
              {activeStage.title}
            </h2>
            <p className="text-sm sm:text-base text-[#8c5777] leading-relaxed">
              {activeStage.description}
            </p>
          </div>
        </div>

        {/* ── 2×3 category grid ── */}
        <div
          key={activeStage.id + "-grid"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
          style={{ animation: "babyCareCardIn 0.4s ease both" }}
        >
          {activeStage.categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>

      {/* Inline keyframes — CSS transitions only, no extra library needed */}
      <style>{`
        @keyframes babyCareCardIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}

export default BabyCareCarousel;
