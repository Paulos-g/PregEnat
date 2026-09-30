import type { IconType } from "react-icons";
import {
  FaAmbulance,
  FaShieldAlt,
  FaFireExtinguisher,
  FaHeart,
  FaPhoneAlt,
  FaHandsHelping,
} from "react-icons/fa";

export interface EmergencyPhoneCard {
  id: string;
  serviceName: string;
  serviceNameAmharic: string;
  phoneNumber: string | null;
  description: string;
  Icon: IconType;
  iconBg: string;
  iconColor: string;
}

export const emergencyPhoneCardsData: EmergencyPhoneCard[] = [
  {
    id: "ambulance",
    serviceName: "Ambulance & Emergency Medical",
    serviceNameAmharic: "አምቡላንስ",
    phoneNumber: "8035",
    description:
      "Medical emergencies, labour complications, severe bleeding or collapse.",
    Icon: FaAmbulance,
    iconBg: "bg-rose-700",
    iconColor: "text-white",
  },
  {
    id: "police",
    serviceName: "Police",
    serviceNameAmharic: "ፖሊስ",
    phoneNumber: "911",
    description:
      "Safety threats, violence, or help reaching a facility when unsafe.",
    Icon: FaShieldAlt,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    id: "fire-rescue",
    serviceName: "Fire & Rescue",
    serviceNameAmharic: "እሳት አደጋ",
    phoneNumber: "939",
    description: "Fire, building collapse, rescue and urgent evacuation.",
    Icon: FaFireExtinguisher,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    id: "red-cross",
    serviceName: "Ethiopian Red Cross Society",
    serviceNameAmharic: "ቀይ መስቀል",
    phoneNumber: "907",
    description:
      "Humanitarian aid, ambulance dispatch support and first-aid assistance.",
    Icon: FaHeart,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    id: "health-hotline",
    serviceName: "National Health Information Hotline",
    serviceNameAmharic: "የጤና መረጃ መስመር",
    phoneNumber: "8335",
    description:
      "Free health advice and referral guidance from the Ministry of Health.",
    Icon: FaPhoneAlt,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
  {
    id: "gbv-support",
    serviceName: "Gender-Based Violence Support",
    serviceNameAmharic: "የሴቶች ጥቃት መከላከያ",
    phoneNumber: "916",
    description:
      "Confidential help and referral for women facing abuse or violence.",
    Icon: FaHandsHelping,
    iconBg: "bg-rose-100",
    iconColor: "text-rose-600",
  },
];
