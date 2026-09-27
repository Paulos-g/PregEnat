export interface PregnancyFood {
  id: string;
  name: string;
  emoji: string;
  benefit: string;
  description: string;
}

export const pregnancyFoodsData: PregnancyFood[] = [
  {
    id: "avocado",
    name: "Avocado",
    emoji: "🥑",
    benefit: "Heart health",
    description: "Folate, potassium & healthy fats",
  },
  {
    id: "blueberries",
    name: "Blueberries",
    emoji: "🫐",
    benefit: "Immunity",
    description: "Antioxidants, Vitamin C & fiber",
  },
  {
    id: "sweet-potato",
    name: "Sweet Potato",
    emoji: "🍠",
    benefit: "Vision",
    description: "Beta-carotene, Vitamin A & fiber",
  },
  {
    id: "broccoli",
    name: "Broccoli",
    emoji: "🥦",
    benefit: "Bone health",
    description: "Calcium, folate & Vitamin K",
  },
  {
    id: "salmon",
    name: "Salmon",
    emoji: "🐟",
    benefit: "Brain dev.",
    description: "Omega-3 DHA for brain growth",
  },
  {
    id: "lentils",
    name: "Lentils",
    emoji: "🫘",
    benefit: "Energy",
    description: "Iron, folate & plant protein",
  },
  {
    id: "eggs",
    name: "Eggs",
    emoji: "🍳",
    benefit: "Neural dev.",
    description: "Choline, protein & Vitamin D",
  },
  {
    id: "walnuts",
    name: "Walnuts",
    emoji: "🥜",
    benefit: "Brain health",
    description: "Omega-3, Vitamin E & magnesium",
  },
  {
    id: "greek-yogurt",
    name: "Greek Yogurt",
    emoji: "🥛",
    benefit: "Gut health",
    description: "Calcium, protein & probiotics",
  },
  {
    id: "spinach",
    name: "Spinach",
    emoji: "🥬",
    benefit: "Blood health",
    description: "Folate, iron & Vitamin K",
  },
  {
    id: "oranges",
    name: "Oranges",
    emoji: "🍊",
    benefit: "Immunity",
    description: "Vitamin C boosts iron absorption",
  },
  {
    id: "oats",
    name: "Oats",
    emoji: "🌾",
    benefit: "Sustained energy",
    description: "Complex carbs, iron & B vitamins",
  },
];
