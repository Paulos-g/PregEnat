import {
  FaRegCalendarAlt,
  FaSeedling,
  FaRegHeart,
  FaShieldAlt,
} from "react-icons/fa";
import type { IconType } from "react-icons";

export interface CardData {
  Icon: IconType;
  smtext: string;
  title: string;
  description: string;
  tags: string[];
}

export const cardFeaturesData: CardData[] = [
  {
    Icon: FaRegCalendarAlt,
    smtext: "WEEK BY WEEK",
    title: "Pregnancy Tracking",
    description:
      "Monitor every milestone of your pregnancy journey. Know exactly how many weeks remain and what to expect at each stage.",
    tags: ["Week counter", "Trimester guide", "Milestone alerts"],
  },
  {
    Icon: FaSeedling,
    smtext: "MONTH-BY-MONTH GUIDANCE",
    title: "Smart Nutrition",
    description:
      "Receive personalized food and nutrition recommendations for each month of your pregnancy, with timely push notifications.",
    tags: ["Monthly meal plans", "Push notifications", "Supplement tracker"],
  },
  {
    Icon: FaRegHeart,
    smtext: "BABY & MOTHER HEALTH",
    title: "After-Birth Care",
    description:
      "Comprehensive support for newborn nutrition, baby health care, and postpartum recovery after your little one arrives.",
    tags: ["Postpartum care", "Baby nutrition", "Health check-ins"],
  },
  {
    Icon: FaShieldAlt,
    smtext: "BIRTH TO 12 MONTHS",
    title: "Baby Development",
    description:
      "Complete developmental guidelines, nutritional needs, and emergency guidance from birth through the first year — plus online healthcare support.",
    tags: ["0–12 month guide", "Emergency alerts", "Online doctor"],
  },
];
