export interface AvoidFoodItem {
  id: string;
  name: string;
  emoji: string;
  description: string;
  badgeText: string;
  badgeType: "danger" | "warning";
}

export const avoidFoodsData: AvoidFoodItem[] = [
  {
    id: "high-mercury-fish",
    name: "High-Mercury Fish",
    emoji: "🐟",
    description: "Swordfish, shark, king mackerel — harm baby's nervous system",
    badgeText: "Avoid completely",
    badgeType: "danger",
  },
  {
    id: "raw-sushi",
    name: "Raw Sushi & Shellfish",
    emoji: "🍣",
    description: "Risk of listeria and salmonella infections",
    badgeText: "Avoid completely",
    badgeType: "danger",
  },
  {
    id: "undercooked-meat",
    name: "Undercooked Meat",
    emoji: "🥩",
    description: "Toxoplasma and E. coli can cause miscarriage",
    badgeText: "Avoid completely",
    badgeType: "danger",
  },
  {
    id: "unpasteurized-cheese",
    name: "Soft Unpasteurized Cheese",
    emoji: "🧀",
    description: "Brie, camembert, feta — listeria risk",
    badgeText: "Avoid completely",
    badgeType: "danger",
  },
  {
    id: "excess-caffeine",
    name: "Excess Caffeine",
    emoji: "☕",
    description: "Limit to 200 mg/day — linked to low birth weight",
    badgeText: "Limit intake",
    badgeType: "warning",
  },
  {
    id: "alcohol",
    name: "Alcohol",
    emoji: "🍷",
    description: "No safe amount — causes fetal alcohol spectrum disorders",
    badgeText: "Avoid completely",
    badgeType: "danger",
  },
  {
    id: "unwashed-produce",
    name: "Unwashed Produce",
    emoji: "🥗",
    description: "Toxoplasmosis from soil contamination on raw produce",
    badgeText: "Wash thoroughly",
    badgeType: "warning",
  },
  {
    id: "deli-meats",
    name: "Hot Dogs & Deli Meats",
    emoji: "🌡️",
    description: "Listeria risk unless heated until steaming hot",
    badgeText: "Heat before eating",
    badgeType: "warning",
  },
];
