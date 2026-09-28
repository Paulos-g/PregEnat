import type { BabySupplementProps } from "../Components/Baby-supplement";

export const babySupplementData: BabySupplementProps[] = [
  {
    icon: <span>☀️</span>,
    title: "Vitamin D",
    badge: "400 IU / day",
    when: "From birth to 12+ months",
    whyItMatters:
      "Essential for calcium absorption, bone density, and immune function. Breast milk alone is insufficient.",
    howToGive:
      "Liquid drops — easiest to give with a dropper on nipple or pacifier",
  },
  {
    icon: <span>💧</span>,
    title: "Iron",
    badge: "1 mg/kg/day",
    when: "From 4–6 months (breastfed babies)",
    whyItMatters:
      "Breast milk is low in iron. Preterm babies may need iron supplements earlier. Formula-fed babies usually don't need extra.",
    howToGive: "Iron drops or iron-rich solid foods at 6 months",
  },
  {
    icon: <span>🧠</span>,
    title: "DHA / Omega-3",
    badge: "100 mg/day",
    when: "From birth — especially if formula-fed",
    whyItMatters:
      "Critical for brain development and visual acuity. Breastfed babies get DHA if mother eats fish or takes DHA supplements.",
    howToGive:
      "DHA-enriched formula or drops. Mother should eat 2 portions of oily fish/week",
  },
  {
    icon: <span>💉</span>,
    title: "Vitamin K",
    badge: "Single injection at birth",
    when: "Immediately after birth",
    whyItMatters:
      "Prevents vitamin K deficiency bleeding (VKDB) — a rare but life-threatening condition in newborns.",
    howToGive:
      "Intramuscular injection given by healthcare provider in hospital",
  },
  {
    icon: <span>🦷</span>,
    title: "Fluoride",
    badge: "0.25 mg/day",
    when: "From 6 months (if water is not fluoridated)",
    whyItMatters:
      "Prevents tooth decay in baby teeth and protects developing permanent teeth.",
    howToGive: "Liquid drops. Check your local water fluoride levels first.",
  },
  {
    icon: <span>🦠</span>,
    title: "Probiotics",
    badge: "As directed",
    when: "Birth to 12 months (optional)",
    whyItMatters:
      "May reduce colic, eczema risk, and digestive discomfort. Growing evidence supports gut microbiome development.",
    howToGive:
      "Liquid probiotic drops containing Lactobacillus reuteri or Lactobacillus rhamnosus",
  },
];
