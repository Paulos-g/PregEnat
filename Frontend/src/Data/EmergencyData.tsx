export interface EmergencyContact {
  id: string;
  category: string;
  number: string;
  actionUrl: string;
  description: string;
  iconType: "warning" | "shield" | "heart" | "phone" | "medical" | "chat";
  theme: {
    titleColor: string;
    numberColor: string;
    cardBg: string;
    cardBorder: string;
    hoverBorder: string;
    hoverShadow: string;
    iconBg: string;
  };
}

export const emergencyContactsData: EmergencyContact[] = [
  {
    id: "emerg-1",
    category: "EMERGENCY SERVICES",
    number: "911",
    actionUrl: "tel:911",
    description:
      "Life-threatening emergencies, severe bleeding, unconsciousness",
    iconType: "warning",
    theme: {
      titleColor: "text-red-500",
      numberColor: "text-red-600",
      cardBg: "bg-[#FEF2F2]",
      cardBorder: "border-red-200/80",
      hoverBorder: "hover:border-red-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(239,68,68,0.22)]",
      iconBg: "bg-red-500 text-white",
    },
  },
  {
    id: "emerg-2",
    category: "POISON CONTROL",
    number: "1-800-222-1222",
    actionUrl: "tel:18002221222",
    description: "If you suspect exposure to toxic substances or medications",
    iconType: "shield",
    theme: {
      titleColor: "text-amber-600",
      numberColor: "text-amber-700",
      cardBg: "bg-[#FFFBEB]",
      cardBorder: "border-amber-200/80",
      hoverBorder: "hover:border-amber-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(245,158,11,0.22)]",
      iconBg: "bg-amber-500 text-white",
    },
  },
  {
    id: "emerg-3",
    category: "NATIONAL MATERNAL HELPLINE",
    number: "1-800-994-9662",
    actionUrl: "tel:18009949662",
    description: "Women's health questions, pregnancy concerns, and guidance",
    iconType: "heart",
    theme: {
      titleColor: "text-pink-500",
      numberColor: "text-pink-600",
      cardBg: "bg-[#FDF2F8]",
      cardBorder: "border-pink-200/80",
      hoverBorder: "hover:border-pink-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(236,72,153,0.22)]",
      iconBg: "bg-pink-500 text-white",
    },
  },
  {
    id: "emerg-4",
    category: "POSTPARTUM SUPPORT INTERNATIONAL",
    number: "1-800-944-4773",
    actionUrl: "tel:18009444773",
    description: "Postpartum depression, anxiety, and mental health support",
    iconType: "phone",
    theme: {
      titleColor: "text-purple-500",
      numberColor: "text-purple-600",
      cardBg: "bg-[#F5F3FF]",
      cardBorder: "border-purple-200/80",
      hoverBorder: "hover:border-purple-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(139,92,246,0.22)]",
      iconBg: "bg-purple-600 text-white",
    },
  },
  {
    id: "emerg-5",
    category: "BIRTH DEFECTS & GENETICS",
    number: "1-888-663-4637",
    actionUrl: "tel:18886634637",
    description:
      "MotherToBaby — safe medications, exposures during pregnancy",
    iconType: "medical",
    theme: {
      titleColor: "text-sky-500",
      numberColor: "text-sky-600",
      cardBg: "bg-[#F0F9FF]",
      cardBorder: "border-sky-200/80",
      hoverBorder: "hover:border-sky-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(14,165,233,0.22)]",
      iconBg: "bg-sky-500 text-white",
    },
  },
  {
    id: "emerg-6",
    category: "CRISIS TEXT LINE",
    number: "Text HOME to 741741",
    actionUrl: "sms:741741?body=HOME",
    description: "Free, 24/7 mental health crisis support via text message",
    iconType: "chat",
    theme: {
      titleColor: "text-emerald-600",
      numberColor: "text-emerald-700",
      cardBg: "bg-[#ECFDF5]",
      cardBorder: "border-emerald-200/80",
      hoverBorder: "hover:border-emerald-300",
      hoverShadow: "hover:shadow-[0_20px_40px_rgba(16,185,129,0.22)]",
      iconBg: "bg-emerald-500 text-white",
    },
  },
];

export const emergencyNotice = {
  importantText:
    "Important: If you experience heavy bleeding, severe pain, vision changes, sudden swelling, or decreased fetal movement — call 911 or go to your nearest emergency room immediately. Do not wait.",
};
