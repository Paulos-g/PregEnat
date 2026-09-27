export interface SupplementItem {
  id: string;
  name: string;
  emoji: string;
  timing: string;
}

export const supplementsData: SupplementItem[] = [
  {
    id: "prenatal-vitamin",
    name: "Prenatal Vitamin",
    emoji: "💊",
    timing: "Daily from preconception",
  },
  {
    id: "folic-acid",
    name: "Folic Acid 400–800 mcg",
    emoji: "🫐",
    timing: "First 12 weeks especially",
  },
  {
    id: "dha-omega-3",
    name: "DHA / Omega-3",
    emoji: "🐟",
    timing: "Throughout pregnancy",
  },
  {
    id: "vitamin-d",
    name: "Vitamin D 1000–2000 IU",
    emoji: "☀️",
    timing: "Daily throughout",
  },
  {
    id: "iron",
    name: "Iron 27 mg",
    emoji: "🧲",
    timing: "If levels are low",
  },
  {
    id: "calcium",
    name: "Calcium 1000 mg",
    emoji: "🦷",
    timing: "Daily — split doses",
  },
];
