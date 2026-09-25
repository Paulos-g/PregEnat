export interface FoodItem {
  icon: string;
  name: string;
  benefit: string;
}

export interface TrimesterTip {
  id: string;
  weeks: string;
  title: string;
  focus: string;
  theme: {
    weeksTag: string;
    focusText: string;
    cardBg: string;
    cardBorder: string;
    hoverBorder: string;
    hoverShadow: string;
    iconBg: string;
    proTipBg: string;
  };
  foods: FoodItem[];
  proTip: string;
}

export const trimesterTipsData: TrimesterTip[] = [
  {
    id: "trimester-1",
    weeks: "WEEKS 1–13",
    title: "1st Trimester",
    focus: "Focus: Folate & Iron Foundation",
    theme: {
      weeksTag: "text-[#E05297]",
      focusText: "text-[#E05297]",
      cardBg: "bg-[#FDF0F6]",
      cardBorder: "border-pink-200/80",
      hoverBorder: "hover:border-pink-400",
      hoverShadow: "hover:shadow-[0_22px_45px_rgba(236,72,153,0.28)]",
      iconBg: "bg-[#E05297] text-white",
      proTipBg: "bg-white/80 group-hover:bg-white",
    },
    foods: [
      {
        icon: "🥦",
        name: "Leafy Greens",
        benefit: "Folate for neural tube development",
      },
      {
        icon: "🫘",
        name: "Legumes & Lentils",
        benefit: "Iron and protein for cell growth",
      },
      {
        icon: "🍊",
        name: "Citrus Fruits",
        benefit: "Vitamin C boosts iron absorption",
      },
      {
        icon: "🌾",
        name: "Fortified Cereals",
        benefit: "Folic acid, B vitamins",
      },
    ],
    proTip:
      "Take prenatal vitamins daily. Stay hydrated. Small frequent meals help with nausea.",
  },
  {
    id: "trimester-2",
    weeks: "WEEKS 14–26",
    title: "2nd Trimester",
    focus: "Focus: Calcium & Omega-3 Boost",
    theme: {
      weeksTag: "text-[#0EA5E9]",
      focusText: "text-[#0EA5E9]",
      cardBg: "bg-[#F0F9FF]",
      cardBorder: "border-sky-200/80",
      hoverBorder: "hover:border-sky-400",
      hoverShadow: "hover:shadow-[0_22px_45px_rgba(14,165,233,0.28)]",
      iconBg: "bg-[#0EA5E9] text-white",
      proTipBg: "bg-white/80 group-hover:bg-white",
    },
    foods: [
      {
        icon: "🥛",
        name: "Dairy & Yogurt",
        benefit: "Calcium for baby bones & teeth",
      },
      {
        icon: "🐟",
        name: "Salmon & Sardines",
        benefit: "Omega-3 for brain development",
      },
      {
        icon: "🍠",
        name: "Sweet Potatoes",
        benefit: "Beta-carotene, Vitamin A",
      },
      {
        icon: "🥚",
        name: "Eggs",
        benefit: "Choline for brain health",
      },
    ],
    proTip:
      "Appetite returns. Focus on protein-rich meals. Avoid undercooked meat and fish.",
  },
  {
    id: "trimester-3",
    weeks: "WEEKS 27–40",
    title: "3rd Trimester",
    focus: "Focus: Iron, Fiber & Energy",
    theme: {
      weeksTag: "text-[#8B5CF6]",
      focusText: "text-[#8B5CF6]",
      cardBg: "bg-[#F5F3FF]",
      cardBorder: "border-purple-200/80",
      hoverBorder: "hover:border-purple-400",
      hoverShadow: "hover:shadow-[0_22px_45px_rgba(139,92,246,0.28)]",
      iconBg: "bg-[#8B5CF6] text-white",
      proTipBg: "bg-white/80 group-hover:bg-white",
    },
    foods: [
      {
        icon: "🥩",
        name: "Red Meat (lean)",
        benefit: "Iron to prevent anemia",
      },
      {
        icon: "🌾",
        name: "Whole Grains",
        benefit: "Fiber, sustained energy",
      },
      {
        icon: "🥜",
        name: "Nuts & Seeds",
        benefit: "Healthy fats, magnesium",
      },
      {
        icon: "🫐",
        name: "Berries",
        benefit: "Antioxidants, Vitamin C",
      },
    ],
    proTip:
      "Eat smaller portions as baby grows. Stay active with gentle walks. Rest when needed.",
  },
];
