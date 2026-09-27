export interface NutrientCardData {
  id: string;
  title: string;
  subtitle: string;
  dosage: string;
  emojiIcon: string;
  sources: string[];
  theme: {
    cardBg: string;
    cardBorder: string;
    dosageBg: string;
    dosageText: string;
    subtitleColor: string;
  };
}

export const nutrientCardsData: NutrientCardData[] = [
  {
    id: "folic-acid",
    title: "Folic Acid",
    subtitle: "Prevents neural tube defects",
    dosage: "600–800 mcg/day",
    emojiIcon: "🥬",
    sources: ["Spinach", "Lentils", "Fortified cereals", "Asparagus"],
    theme: {
      cardBg: "bg-[#ecfdf3]",
      cardBorder: "border-[#d1f5df]",
      dosageBg: "bg-[#d7f5e3]",
      dosageText: "text-[#168a52]",
      subtitleColor: "text-[#2e9c64]",
    },
  },
  {
    id: "iron",
    title: "Iron",
    subtitle: "Prevents anemia, oxygen supply",
    dosage: "27 mg/day",
    emojiIcon: "🥩",
    sources: ["Lean red meat", "Beans", "Tofu", "Pumpkin seeds"],
    theme: {
      cardBg: "bg-[#fdf2f4]",
      cardBorder: "border-[#fcd9e0]",
      dosageBg: "bg-[#fce1e6]",
      dosageText: "text-[#d63353]",
      subtitleColor: "text-[#df4865]",
    },
  },
  {
    id: "calcium",
    title: "Calcium",
    subtitle: "Baby bones & teeth development",
    dosage: "1,000 mg/day",
    emojiIcon: "🥛",
    sources: ["Dairy", "Kale", "Almonds", "Fortified soy milk"],
    theme: {
      cardBg: "bg-[#f0f9ff]",
      cardBorder: "border-[#d0edff]",
      dosageBg: "bg-[#dcf2ff]",
      dosageText: "text-[#0284c7]",
      subtitleColor: "text-[#0369a1]",
    },
  },
  {
    id: "dha-omega-3",
    title: "DHA / Omega-3",
    subtitle: "Brain & eye development",
    dosage: "200–300 mg/day",
    emojiIcon: "🐟",
    sources: ["Salmon", "Sardines", "Walnuts", "Flaxseed"],
    theme: {
      cardBg: "bg-[#f4f3ff]",
      cardBorder: "border-[#e0e0ff]",
      dosageBg: "bg-[#e8e6ff]",
      dosageText: "text-[#6366f1]",
      subtitleColor: "text-[#4f46e5]",
    },
  },
  {
    id: "vitamin-d",
    title: "Vitamin D",
    subtitle: "Immune function & bone health",
    dosage: "600 IU/day",
    emojiIcon: "☀️",
    sources: ["Fatty fish", "Egg yolks", "Fortified milk", "Sunlight"],
    theme: {
      cardBg: "bg-[#fffbeb]",
      cardBorder: "border-[#fef08a]",
      dosageBg: "bg-[#fef9c3]",
      dosageText: "text-[#d97706]",
      subtitleColor: "text-[#b45309]",
    },
  },
  {
    id: "protein",
    title: "Protein",
    subtitle: "Baby organ & tissue growth",
    dosage: "70–100 g/day",
    emojiIcon: "🥚",
    sources: ["Eggs", "Chicken", "Greek yogurt", "Quinoa"],
    theme: {
      cardBg: "bg-[#fff1f2]",
      cardBorder: "border-[#ffe4e6]",
      dosageBg: "bg-[#ffe4e6]",
      dosageText: "text-[#e11d48]",
      subtitleColor: "text-[#be123c]",
    },
  },
];
