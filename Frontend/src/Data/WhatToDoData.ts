import type { IconType } from "react-icons";
import {
  FaTint,
  FaHeartbeat,
  FaWind,
  FaExclamationTriangle,
  FaBolt,
  FaEye,
  FaClock,
  FaChild,
  FaThermometerHalf,
} from "react-icons/fa";

export interface WhatToDoCard {
  id: string;
  title: string;
  description: string;
  Icon: IconType;
  steps: string[];
  warning?: string;
}

export interface WhatToDoCategory {
  id: string;
  label: string;
  cards: WhatToDoCard[];
}

export const whatToDoCategories: WhatToDoCategory[] = [
  {
    id: "pregnant",
    label: "During pregnancy",
    cards: [
      {
        id: "severe-bleeding",
        title: "Severe bleeding",
        description:
          "Soaking a pad in an hour, passing clots, or any bleeding with pain.",
        Icon: FaTint,
        steps: [
          "Lie down on your left side immediately.",
          "Do not insert anything or try to stop the bleeding internally.",
          "Call emergency services or have someone take you to the nearest health facility.",
          "Keep track of how many pads you soak and any clots passed.",
        ],
        warning:
          "Do not wait. Heavy bleeding can become life-threatening within minutes.",
      },
      {
        id: "severe-abdominal-pain",
        title: "Severe abdominal pain",
        description:
          "Constant or sharp pain that does not ease with rest.",
        Icon: FaHeartbeat,
        steps: [
          "Stop all activity and rest in a comfortable position.",
          "Do not take painkillers without medical advice.",
          "Note where the pain is, how long it lasts, and if it comes and goes.",
          "Go to the nearest health facility immediately.",
        ],
        warning:
          "Severe or one-sided pain may indicate ectopic pregnancy or placental abruption.",
      },
      {
        id: "difficulty-breathing",
        title: "Difficulty breathing",
        description:
          "Gasping, chest pain, blue lips or breathlessness at rest.",
        Icon: FaWind,
        steps: [
          "Sit upright — do not lie flat.",
          "Loosen any tight clothing around your chest and waist.",
          "Try to stay calm and take slow, deep breaths.",
          "If lips or fingernails turn blue, call emergency services immediately.",
        ],
        warning:
          "Sudden breathlessness with chest pain may indicate a blood clot. Seek help immediately.",
      },
      {
        id: "loss-of-consciousness",
        title: "Loss of consciousness",
        description:
          "Fainting, unresponsiveness or severe confusion.",
        Icon: FaExclamationTriangle,
        steps: [
          "If you feel faint, sit or lie down with your legs raised.",
          "If someone else has fainted, place them on their left side.",
          "Do not give food or water to an unconscious person.",
          "Call emergency services or go to a health facility immediately.",
        ],
        warning:
          "Loss of consciousness may indicate eclampsia, severe anaemia, or low blood sugar.",
      },
      {
        id: "seizures",
        title: "Seizures",
        description:
          "Uncontrolled shaking, muscle stiffness, or sudden collapse.",
        Icon: FaBolt,
        steps: [
          "Do not restrain the person or put anything in their mouth.",
          "Clear the area of hard or sharp objects.",
          "Place the person on their left side after the seizure stops.",
          "Time the seizure and call emergency services immediately.",
        ],
        warning:
          "Seizures during pregnancy may be a sign of eclampsia, which is a medical emergency.",
      },
      {
        id: "severe-headache-vision",
        title: "Severe headache or vision changes",
        description:
          "Sudden intense headache, blurred vision, or seeing spots.",
        Icon: FaEye,
        steps: [
          "Rest in a quiet, dark room.",
          "Do not ignore a headache that does not go away with rest.",
          "Check for swelling in your hands, face, or feet.",
          "Go to a health facility — these may be signs of pre-eclampsia.",
        ],
        warning:
          "A sudden severe headache with vision changes can indicate dangerously high blood pressure.",
      },
      {
        id: "premature-labour",
        title: "Signs of premature labour",
        description:
          "Regular contractions, pelvic pressure, or fluid leaking before 37 weeks.",
        Icon: FaClock,
        steps: [
          "Lie down on your left side and drink water.",
          "Note how often contractions come and how long they last.",
          "Do not ignore regular tightening before 37 weeks.",
          "Go to the nearest health facility immediately.",
        ],
        warning:
          "Regular contractions before 37 weeks may indicate premature labour. Early care improves outcomes.",
      },
      {
        id: "reduced-fetal-movement",
        title: "Reduced or no fetal movement",
        description:
          "Baby moving less than usual, or no movement felt for several hours.",
        Icon: FaChild,
        steps: [
          "Lie on your left side in a quiet place.",
          "Drink cold water and focus on counting movements for one hour.",
          "You should feel at least 10 movements in two hours.",
          "If movement is less than usual or absent, go to a health facility immediately.",
        ],
        warning:
          "A change in your baby's movement pattern can be an early warning sign. Trust your instinct.",
      },
    ],
  },
  {
    id: "newborn",
    label: "Newborn",
    cards: [
      {
        id: "newborn-breathing",
        title: "Newborn breathing trouble",
        description:
          "Fast breathing, grunting, chest pulling in, or blue or grey skin.",
        Icon: FaWind,
        steps: [
          "Keep the baby's nose and mouth clear of any blockages.",
          "Hold the baby upright or slightly reclined.",
          "Do not shake or blow into the baby's face.",
          "If the baby's skin turns blue or grey, go to a health facility immediately.",
        ],
        warning:
          "Fast breathing, grunting, or chest pulling in are signs of respiratory distress. Act fast.",
      },
      {
        id: "newborn-fever",
        title: "Fever or low temperature",
        description:
          "Baby under 3 months with fever, or feeling unusually cold.",
        Icon: FaThermometerHalf,
        steps: [
          "Check the baby's temperature with a thermometer if available.",
          "For fever: remove extra layers, offer more breastmilk, and cool with a damp cloth.",
          "For low temperature: hold the baby skin-to-skin against your chest and cover both of you.",
          "Go to a health facility if the baby is under 3 months or the temperature is very high or very low.",
        ],
        warning:
          "Fever in babies under 3 months can be a sign of serious infection. Do not delay.",
      },
      {
        id: "not-feeding",
        title: "Not feeding or very sleepy",
        description:
          "Refuses feeds, hard to wake, limp, fewer wet nappies, or yellow skin.",
        Icon: FaTint,
        steps: [
          "Try to wake the baby gently by undressing or skin-to-skin contact.",
          "Offer breastmilk or formula frequently in small amounts.",
          "Check for wet nappies — fewer than 6 in 24 hours is a concern.",
          "If the baby is limp, has yellow skin, or refuses all feeds, go to a health facility.",
        ],
        warning:
          "A baby who will not feed or is unusually sleepy may be seriously ill.",
      },
      {
        id: "cord-infection-seizure",
        title: "Cord infection or seizure",
        description:
          "Red, swollen or smelly cord, pus, or jerking movements.",
        Icon: FaBolt,
        steps: [
          "Keep the cord area clean and dry — do not apply anything to it.",
          "If there is redness, swelling, pus, or a bad smell, go to a health facility.",
          "For seizures: do not restrain the baby, place them on their side.",
          "Call emergency services or go to a health facility immediately.",
        ],
        warning:
          "Cord infections can spread quickly. Seizures in a newborn always require urgent medical attention.",
      },
    ],
  },
];
