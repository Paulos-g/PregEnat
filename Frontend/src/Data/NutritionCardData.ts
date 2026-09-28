import { FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export interface FoodItem {
  id: string;
  name: string;
  description: string;
  isAllowed: boolean;
}

export interface SupplementItem {
  id: string;
  text: string;
}

export interface NutritionStageData {
  id: string;
  navTitle: string;
  navEmoji: string;
  emoji: string;
  stageTitle: string;
  stageSubtitle: string;
  stageDescription: string;
  foods: FoodItem[];
  supplements: SupplementItem[];
  feedingTip: string;
  theme: {
    bgGradient: string;
    iconText: string;
    navActiveBg: string;
    navInactiveBg: string;
  };
}

export const nutritionStages: NutritionStageData[] = [
  {
    id: "0-6m",
    navTitle: "0–6 Months",
    navEmoji: "🤱",
    emoji: "👩‍🍼",
    stageSubtitle: "0–6 MONTHS",
    stageTitle: "Breast Milk & Formula",
    stageDescription: "💡 Exclusive breastfeeding is recommended for the first 6 months.",
    foods: [
      {
        id: "breast-milk",
        name: "Breast Milk",
        description: "Complete nutrition — antibodies, fats, proteins & enzymes",
        isAllowed: true,
      },
      {
        id: "infant-formula",
        name: "Infant Formula",
        description: "Iron-fortified formula if breastfeeding is not possible",
        isAllowed: true,
      },
      {
        id: "water",
        name: "Water",
        description: "Not needed before 6 months — breast milk provides all fluids",
        isAllowed: false,
      },
      {
        id: "cows-milk",
        name: "Cow's Milk",
        description: "Not suitable as main drink until 12 months",
        isAllowed: false,
      },
      {
        id: "solid-foods",
        name: "Solid Foods",
        description: "Digestive system is not ready yet",
        isAllowed: false,
      },
    ],
    supplements: [
      { id: "vit-d", text: "Vitamin D drops 400 IU/day (if breastfed)" },
      { id: "iron", text: "Iron drops if formula is not iron-fortified" },
    ],
    feedingTip: "Feed on demand — typically every 2–3 hours. Watch for hunger cues like sucking motions and rooting.",
    theme: {
      bgGradient: "bg-gradient-to-r from-pink-50 to-pink-100",
      iconText: "text-pink-600",
      navActiveBg: "bg-gradient-to-r from-pink-400 to-pink-500 text-white shadow-lg",
      navInactiveBg: "bg-white text-pink-600 border border-pink-200",
    },
  },
  {
    id: "6-8m",
    navTitle: "6–8 Months",
    navEmoji: "🥄",
    emoji: "🥄",
    stageSubtitle: "6–8 MONTHS",
    stageTitle: "First Purees & Soft Foods",
    stageDescription: "💡 Introduce one new food every 3 days to watch for allergies.",
    foods: [
      {
        id: "cereals",
        name: "Single-grain baby cereals",
        description: "Iron-fortified oat or rice cereal mixed with milk",
        isAllowed: true,
      },
      {
        id: "veg",
        name: "Pureed vegetables",
        description: "Sweet potato, peas, squash, carrots — mild flavors first",
        isAllowed: true,
      },
      {
        id: "fruit",
        name: "Pureed fruits",
        description: "Applesauce, pear, peach, banana",
        isAllowed: true,
      },
      {
        id: "meat",
        name: "Pureed meats",
        description: "Pureed chicken, turkey or beef for iron & zinc",
        isAllowed: true,
      },
      {
        id: "honey",
        name: "Honey",
        description: "Risk of infant botulism — avoid completely until 1 year",
        isAllowed: false,
      },
    ],
    supplements: [
      { id: "vit-d", text: "Continue Vitamin D 400 IU/day" },
      { id: "iron", text: "Iron-rich foods or iron drops if needed" },
    ],
    feedingTip: "Start with 1–2 teaspoons. Gradually increase to 3–4 tablespoons per meal as baby accepts new foods.",
    theme: {
      bgGradient: "bg-gradient-to-r from-sky-50 to-blue-50",
      iconText: "text-sky-600",
      navActiveBg: "bg-gradient-to-r from-sky-400 to-blue-500 text-white shadow-lg",
      navInactiveBg: "bg-white text-sky-600 border border-sky-200",
    },
  },
  {
    id: "8-10m",
    navTitle: "8–10 Months",
    navEmoji: "🤏",
    emoji: "🤏",
    stageSubtitle: "8–10 MONTHS",
    stageTitle: "Mashed & Soft Finger Foods",
    stageDescription: "💡 Baby is developing the pincer grasp — perfect time for soft finger foods.",
    foods: [
      {
        id: "legumes",
        name: "Mashed legumes",
        description: "Lentils, beans — great protein & iron source",
        isAllowed: true,
      },
      {
        id: "soft-veg",
        name: "Soft cooked vegetables",
        description: "Broccoli florets, zucchini, green beans",
        isAllowed: true,
      },
      {
        id: "soft-fruit",
        name: "Soft ripe fruits",
        description: "Banana slices, mango pieces, avocado chunks",
        isAllowed: true,
      },
      {
        id: "eggs",
        name: "Scrambled eggs",
        description: "Well-cooked — excellent choline source",
        isAllowed: true,
      },
      {
        id: "choking",
        name: "Whole grapes / raw carrots",
        description: "Choking hazards — always cut or cook until soft",
        isAllowed: false,
      },
    ],
    supplements: [
      { id: "vit-d", text: "Vitamin D 400 IU/day" },
      { id: "dairy", text: "Introduce full-fat dairy (yogurt, cheese)" },
    ],
    feedingTip: "Introduce allergenic foods (peanut products, eggs, fish) early and repeatedly to reduce allergy risk.",
    theme: {
      bgGradient: "bg-gradient-to-r from-purple-50 to-indigo-50",
      iconText: "text-purple-600",
      navActiveBg: "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg",
      navInactiveBg: "bg-white text-purple-600 border border-purple-200",
    },
  },
  {
    id: "10-12m",
    navTitle: "10–12 Months",
    navEmoji: "🍽️",
    emoji: "🍽️",
    stageSubtitle: "10–12 MONTHS",
    stageTitle: "Family Foods & Self-Feeding",
    stageDescription: "💡 Baby can now eat most family foods with soft textures.",
    foods: [
      {
        id: "pasta",
        name: "Soft-cooked pasta & rice",
        description: "Good energy source with simple sauces",
        isAllowed: true,
      },
      {
        id: "meat-pieces",
        name: "Small pieces of soft meat",
        description: "Chicken, fish, beef — protein & zinc",
        isAllowed: true,
      },
      {
        id: "dairy",
        name: "Full-fat dairy",
        description: "Cheese cubes, whole milk yogurt",
        isAllowed: true,
      },
      {
        id: "bread",
        name: "Finger bread & toast",
        description: "Whole grain — fiber and B vitamins",
        isAllowed: true,
      },
      {
        id: "salt",
        name: "Added salt & sugar",
        description: "Kidneys can't process much salt; avoid added sugars",
        isAllowed: false,
      },
    ],
    supplements: [
      { id: "vit-d", text: "Vitamin D 400 IU/day" },
      { id: "iron", text: "Iron-rich foods at every meal" },
    ],
    feedingTip: "Offer 3 meals + 2 snacks per day. Breast milk or formula (500–600 ml) remains important alongside solids.",
    theme: {
      bgGradient: "bg-gradient-to-r from-emerald-50 to-teal-50",
      iconText: "text-emerald-600",
      navActiveBg: "bg-gradient-to-r from-emerald-400 to-teal-500 text-white shadow-lg",
      navInactiveBg: "bg-white text-emerald-600 border border-emerald-200",
    },
  },
];
