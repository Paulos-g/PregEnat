import React from "react";
import { FaArrowUp } from "react-icons/fa";
import { nutrientCardsData, type NutrientCardData } from "../Data/NutritionData";

export const NutritionCardItem: React.FC<NutrientCardData> = ({
  title,
  subtitle,
  dosage,
  emojiIcon,
  sources,
  theme,
}) => {
  return (
    <div
      className={`relative flex flex-col justify-between p-6 sm:p-7 rounded-3xl border ${theme.cardBg} ${theme.cardBorder} shadow-xs hover:shadow-md transition-all duration-300 hover:-translate-y-1`}
    >
      <div>
        {/* Top Header Row: Icon + Dosage Pill */}
        <div className="flex items-center justify-between mb-5">
          <div className="text-3xl sm:text-4xl p-2 bg-white/70 backdrop-blur-xs rounded-2xl shadow-xs border border-white/80 inline-flex items-center justify-center min-w-[52px] min-h-[52px]">
            {emojiIcon}
          </div>
          <span
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide ${theme.dosageBg} ${theme.dosageText}`}
          >
            {dosage}
          </span>
        </div>

        {/* Title & Subtitle */}
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3b1227] tracking-tight mb-1">
          {title}
        </h3>
        <p className={`text-xs sm:text-sm font-medium ${theme.subtitleColor} mb-6`}>
          {subtitle}
        </p>
      </div>

      {/* Best Sources List */}
      <div>
        <span className="block text-[0.7rem] font-extrabold tracking-widest text-pink-400 uppercase mb-3">
          BEST SOURCES
        </span>
        <div className="flex flex-wrap gap-2">
          {sources.map((source) => (
            <span
              key={source}
              className="bg-white/90 backdrop-blur-xs border border-white/90 text-[#4a2e3e] text-xs font-medium px-3.5 py-1.5 rounded-full shadow-2xs hover:bg-white transition-colors"
            >
              {source}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const NutritionCardSection: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative py-16 lg:py-24 px-6 sm:px-10 lg:px-16 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center rounded-full bg-pink-100/70 border border-pink-200/60 px-4 py-1.5 mb-5 shadow-xs">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#ce2974] uppercase">
              ESSENTIAL NUTRIENTS
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] tracking-tight mb-5">
            What your body <span className="text-[#ee4389]">needs most</span>
          </h2>

          <p className="text-[#8c5777] text-base sm:text-lg leading-relaxed">
            During pregnancy, your nutritional needs increase significantly. Here are the most critical nutrients and exactly where to find them.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {nutrientCardsData.map((card) => (
            <NutritionCardItem key={card.id} {...card} />
          ))}
        </div>
      </div>

      {/* Floating Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className="fixed bottom-8 right-8 z-40 p-4 bg-[#ec559b] hover:bg-[#d83f85] text-white rounded-full shadow-lg transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-pink-200"
      >
        <FaArrowUp className="w-5 h-5" />
      </button>
    </section>
  );
};

export default NutritionCardSection;
