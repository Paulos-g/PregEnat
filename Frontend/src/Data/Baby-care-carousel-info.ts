// ─── Baby Care Carousel Data ─────────────────────────────────────────────────
// All card content for each development stage.
// Navigation labels are kept separate in Baby-care-nav.tsx props/data.

export interface BabyCareCategory {
  id: string;
  /** Category title shown in the card header (e.g. "Physical") */
  title: string;
  /** Emoji icon shown next to the title */
  icon: string;
  /** Tailwind bg gradient class for the category card */
  bgClass: string;
  /** Tailwind text colour for the category icon wrapper */
  iconBgClass: string;
  /** Bullet-point facts for this category */
  items: string[];
}

export interface BabyCareStage {
  /** Unique identifier — used as React key and for active-state tracking */
  id: string;
  /** Short uppercase label shown above the stage title (e.g. "0–1 MONTH") */
  stageLabel: string;
  /** Main stage title (e.g. "Newborn") */
  title: string;
  /** One-sentence description shown beneath the title */
  description: string;
  /** Emoji shown in the stage header card */
  emoji: string;
  /** Six development categories for the 2×3 grid */
  categories: [
    BabyCareCategory, // Physical
    BabyCareCategory, // Cognitive
    BabyCareCategory, // Motor Skills
    BabyCareCategory, // Communication
    BabyCareCategory, // Social & Emotional
    BabyCareCategory, // Key Milestones
  ];
}

// ─── Navigation items (minimal — only what the nav needs) ─────────────────────
export interface BabyCareNavItem {
  id: string;
  name: string;
  emoji: string;
}

export const babyCareNavItems: BabyCareNavItem[] = [
  { id: "newborn", name: "Newborn", emoji: "👶" },
  { id: "1-3m", name: "1–3 Months", emoji: "🌱" },
  { id: "3-6m", name: "3–6 Months", emoji: "🌸" },
  { id: "6-9m", name: "6–9 Months", emoji: "⭐" },
  { id: "9-12m", name: "9–12 Months", emoji: "🚀" },
];

// ─── Full stage data ──────────────────────────────────────────────────────────
export const babyCareCarouselInfo: BabyCareStage[] = [
  // ── 1. Newborn ──────────────────────────────────────────────────────────────
  {
    id: "newborn",
    stageLabel: "0–1 MONTH",
    title: "Newborn",
    description:
      "Your baby is adjusting to the world outside the womb. Focus on skin-to-skin contact, feeding, and sleep.",
    emoji: "👶",
    categories: [
      {
        id: "physical",
        title: "Physical",
        icon: "❤️",
        bgClass: "bg-pink-50 border-pink-100",
        iconBgClass: "bg-gradient-to-br from-pink-400 to-rose-500",
        items: [
          "Weighs 2.7–4.1 kg at birth",
          "Loses up to 10% of birth weight initially",
          "Soft spots (fontanelles) on head are normal",
          "Hands often clenched; reflexes very active",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "✦",
        bgClass: "bg-purple-50 border-purple-100",
        iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600",
        items: [
          "Prefers human faces to other patterns",
          "Responds to familiar voices (especially mother's)",
          "Can see 20–30 cm clearly",
          "Startles at loud sounds (Moro reflex)",
        ],
      },
      {
        id: "motor-skills",
        title: "Motor Skills",
        icon: "🤚",
        bgClass: "bg-sky-50 border-sky-100",
        iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
        items: [
          "Strong sucking and rooting reflexes",
          "Grasp reflex — curls fingers around objects",
          "Tonic neck reflex (fencing position)",
          "Head control very limited — needs full support",
        ],
      },
      {
        id: "communication",
        title: "Communication",
        icon: "💬",
        bgClass: "bg-orange-50 border-orange-100",
        iconBgClass: "bg-gradient-to-br from-orange-400 to-amber-500",
        items: [
          "Communicates through crying",
          "Quiets to familiar voices",
          "Makes small throaty sounds",
          "Different cries signal different needs",
        ],
      },
      {
        id: "social-emotional",
        title: "Social & Emotional",
        icon: "😊",
        bgClass: "bg-teal-50 border-teal-100",
        iconBgClass: "bg-gradient-to-br from-emerald-400 to-teal-500",
        items: [
          "Prefers familiar caregivers",
          "Calms when held or swaddled",
          "Eye contact is beginning to develop",
          "Responds to gentle touch and rocking",
        ],
      },
      {
        id: "key-milestones",
        title: "Key Milestones",
        icon: "⭐",
        bgClass: "bg-rose-50 border-rose-100",
        iconBgClass: "bg-gradient-to-br from-pink-500 to-rose-600",
        items: [
          "First smile may appear by end of month",
          "Tracks moving objects briefly",
          "Lifts head slightly when on tummy",
          "Recognises primary caregiver's voice",
        ],
      },
    ],
  },

  // ── 2. 1–3 Months ───────────────────────────────────────────────────────────
  {
    id: "1-3m",
    stageLabel: "1–3 MONTHS",
    title: "1–3 Months",
    description:
      "Baby becomes more alert and social. Social smiles appear and tummy time is essential for strength building.",
    emoji: "🌱",
    categories: [
      {
        id: "physical",
        title: "Physical",
        icon: "❤️",
        bgClass: "bg-pink-50 border-pink-100",
        iconBgClass: "bg-gradient-to-br from-pink-400 to-rose-500",
        items: [
          "Gains about 150–200 g per week",
          "Grows approximately 2.5 cm per month",
          "Skin becomes smoother and less red",
          "Head circumference increases steadily",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "✦",
        bgClass: "bg-purple-50 border-purple-100",
        iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600",
        items: [
          "Begins to recognise familiar faces",
          "Watches faces intently",
          "Follows moving objects with eyes",
          "Explores by mouthing hands",
        ],
      },
      {
        id: "motor-skills",
        title: "Motor Skills",
        icon: "🤚",
        bgClass: "bg-sky-50 border-sky-100",
        iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
        items: [
          "Holds head up briefly during tummy time",
          "Opens and shuts hands",
          "Brings hands to mouth",
          "Kicks legs actively when on back",
        ],
      },
      {
        id: "communication",
        title: "Communication",
        icon: "💬",
        bgClass: "bg-orange-50 border-orange-100",
        iconBgClass: "bg-gradient-to-br from-orange-400 to-amber-500",
        items: [
          "Social smile appears (6–8 weeks)",
          "Goos and makes vowel sounds (ah, oh)",
          "Responds to voices by turning head",
          "Cries become more differentiated",
        ],
      },
      {
        id: "social-emotional",
        title: "Social & Emotional",
        icon: "😊",
        bgClass: "bg-teal-50 border-teal-100",
        iconBgClass: "bg-gradient-to-br from-emerald-400 to-teal-500",
        items: [
          "Recognises parents and primary caregivers",
          "Shows excitement with arms and legs",
          "Begins to self-soothe briefly",
          "Enjoys social interaction and play",
        ],
      },
      {
        id: "key-milestones",
        title: "Key Milestones",
        icon: "⭐",
        bgClass: "bg-rose-50 border-rose-100",
        iconBgClass: "bg-gradient-to-br from-pink-500 to-rose-600",
        items: [
          "First intentional social smile",
          "Holds head at 45° during tummy time",
          "Tracks objects 180° side to side",
          "Sleeps longer stretches at night",
        ],
      },
    ],
  },

  // ── 3. 3–6 Months ───────────────────────────────────────────────────────────
  {
    id: "3-6m",
    stageLabel: "3–6 MONTHS",
    title: "3–6 Months",
    description:
      "A period of rapid development. Baby becomes more interactive, may start rolling, and shows delight in play.",
    emoji: "🌸",
    categories: [
      {
        id: "physical",
        title: "Physical",
        icon: "❤️",
        bgClass: "bg-pink-50 border-pink-100",
        iconBgClass: "bg-gradient-to-br from-pink-400 to-rose-500",
        items: [
          "Weight roughly doubles by 4–5 months",
          "Drooling begins (teething preparation)",
          "Chubby cheeks and thighs are healthy signs",
          "Head shape rounds out naturally",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "✦",
        bgClass: "bg-purple-50 border-purple-100",
        iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600",
        items: [
          "Shows curiosity and studies objects",
          "Recognises own name",
          "Understands cause and effect (shaking rattle makes noise)",
          "Shows interest in mirror reflections",
        ],
      },
      {
        id: "motor-skills",
        title: "Motor Skills",
        icon: "🤚",
        bgClass: "bg-sky-50 border-sky-100",
        iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
        items: [
          "Rolls from tummy to back (then back to tummy)",
          "Sits with support",
          "Bears weight on legs when held standing",
          "Reaches and grasps objects deliberately",
        ],
      },
      {
        id: "communication",
        title: "Communication",
        icon: "💬",
        bgClass: "bg-orange-50 border-orange-100",
        iconBgClass: "bg-gradient-to-br from-orange-400 to-amber-500",
        items: [
          "Laughs and squeals with delight",
          "Babbles chains of consonants (ba-ba, ma-ma)",
          "Expresses displeasure and joy differently",
          "Imitates some sounds and facial expressions",
        ],
      },
      {
        id: "social-emotional",
        title: "Social & Emotional",
        icon: "😊",
        bgClass: "bg-teal-50 border-teal-100",
        iconBgClass: "bg-gradient-to-br from-emerald-400 to-teal-500",
        items: [
          "Enjoys social play and interaction",
          "Shows excitement when familiar people appear",
          "Begins to show stranger wariness",
          "Expresses a full range of emotions",
        ],
      },
      {
        id: "key-milestones",
        title: "Key Milestones",
        icon: "⭐",
        bgClass: "bg-rose-50 border-rose-100",
        iconBgClass: "bg-gradient-to-br from-pink-500 to-rose-600",
        items: [
          "Rolls in both directions",
          "First laughs and vocal play",
          "Reaches with one hand to grab objects",
          "Sits briefly without support",
        ],
      },
    ],
  },

  // ── 4. 6–9 Months ───────────────────────────────────────────────────────────
  {
    id: "6-9m",
    stageLabel: "6–9 MONTHS",
    title: "6–9 Months",
    description:
      "Baby is on the move! Sitting independently, starting solids, and babbling with increasing purpose.",
    emoji: "⭐",
    categories: [
      {
        id: "physical",
        title: "Physical",
        icon: "❤️",
        bgClass: "bg-pink-50 border-pink-100",
        iconBgClass: "bg-gradient-to-br from-pink-400 to-rose-500",
        items: [
          "First teeth may erupt (lower central incisors)",
          "Weight gain slows slightly as activity increases",
          "Better hand-eye coordination developing",
          "Grows about 1–1.5 cm per month",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "✦",
        bgClass: "bg-purple-50 border-purple-100",
        iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600",
        items: [
          "Object permanence begins developing",
          "Searches for hidden or fallen objects",
          "Explores objects by banging, shaking, dropping",
          "Understands \"no\" even without following it",
        ],
      },
      {
        id: "motor-skills",
        title: "Motor Skills",
        icon: "🤚",
        bgClass: "bg-sky-50 border-sky-100",
        iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
        items: [
          "Sits independently without support",
          "Gets into crawling position; may begin crawling",
          "Transfers objects hand to hand",
          "Pincer grasp developing (thumb + finger)",
        ],
      },
      {
        id: "communication",
        title: "Communication",
        icon: "💬",
        bgClass: "bg-orange-50 border-orange-100",
        iconBgClass: "bg-gradient-to-br from-orange-400 to-amber-500",
        items: [
          "Babbles \"mama\" and \"dada\" (non-specific)",
          "Copies sounds and gestures",
          "Uses gestures like reaching up to be held",
          "Understands some frequently used words",
        ],
      },
      {
        id: "social-emotional",
        title: "Social & Emotional",
        icon: "😊",
        bgClass: "bg-teal-50 border-teal-100",
        iconBgClass: "bg-gradient-to-br from-emerald-400 to-teal-500",
        items: [
          "Clear stranger anxiety develops",
          "Separation anxiety may appear",
          "Enjoys peek-a-boo and social games",
          "Shows preferences for familiar people",
        ],
      },
      {
        id: "key-milestones",
        title: "Key Milestones",
        icon: "⭐",
        bgClass: "bg-rose-50 border-rose-100",
        iconBgClass: "bg-gradient-to-br from-pink-500 to-rose-600",
        items: [
          "Sits independently",
          "Begins self-feeding finger foods",
          "Waves bye-bye",
          "First tooth appears",
        ],
      },
    ],
  },

  // ── 5. 9–12 Months ──────────────────────────────────────────────────────────
  {
    id: "9-12m",
    stageLabel: "9–12 MONTHS",
    title: "9–12 Months",
    description:
      "Baby may pull to stand, cruise along furniture, and say first real words. Personality shines through strongly.",
    emoji: "🚀",
    categories: [
      {
        id: "physical",
        title: "Physical",
        icon: "❤️",
        bgClass: "bg-pink-50 border-pink-100",
        iconBgClass: "bg-gradient-to-br from-pink-400 to-rose-500",
        items: [
          "May triple birth weight by 12 months",
          "More teeth emerging (up to 6–8 by year)",
          "Pulls to standing using furniture",
          "First steps possible by 12 months",
        ],
      },
      {
        id: "cognitive",
        title: "Cognitive",
        icon: "✦",
        bgClass: "bg-purple-50 border-purple-100",
        iconBgClass: "bg-gradient-to-br from-violet-500 to-purple-600",
        items: [
          "Strong object permanence — searches actively",
          "Begins imitation play",
          "Points to objects they want",
          "Problem-solves simple challenges",
        ],
      },
      {
        id: "motor-skills",
        title: "Motor Skills",
        icon: "🤚",
        bgClass: "bg-sky-50 border-sky-100",
        iconBgClass: "bg-gradient-to-br from-sky-400 to-blue-500",
        items: [
          "Crawls well (or bottom-shuffles)",
          "Cruises along furniture confidently",
          "Stands momentarily without support",
          "Neat pincer grasp for small objects",
        ],
      },
      {
        id: "communication",
        title: "Communication",
        icon: "💬",
        bgClass: "bg-orange-50 border-orange-100",
        iconBgClass: "bg-gradient-to-br from-orange-400 to-amber-500",
        items: [
          "Says 1–3 real words with meaning",
          "\"Mama\" and \"dada\" used specifically",
          "Uses pointing to communicate",
          "Follows simple one-step instructions",
        ],
      },
      {
        id: "social-emotional",
        title: "Social & Emotional",
        icon: "😊",
        bgClass: "bg-teal-50 border-teal-100",
        iconBgClass: "bg-gradient-to-br from-emerald-400 to-teal-500",
        items: [
          "Strong attachment to primary caregivers",
          "Tests limits and watches for reactions",
          "Plays alongside (not yet with) other children",
          "Shows clear preferences and dislikes",
        ],
      },
      {
        id: "key-milestones",
        title: "Key Milestones",
        icon: "⭐",
        bgClass: "bg-rose-50 border-rose-100",
        iconBgClass: "bg-gradient-to-br from-pink-500 to-rose-600",
        items: [
          "First words (1–3)",
          "Stands without support",
          "Waves, claps, points on request",
          "May take first independent steps",
        ],
      },
    ],
  },
];
