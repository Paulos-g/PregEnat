export type MotherResource = {
  id: string;
  category: string;
  title: string;
  description: string;
  points: string[];
  note?: string;
};

const motherResourcesData: MotherResource[] = [
  {
    id: "antenatal-care",
    category: "Care guide",
    title: "Making the most of antenatal care",
    description:
      "Regular maternity appointments are a chance to check in on your health, ask questions, and plan the care that suits you.",
    points: [
      "Keep a note of questions, symptoms, and medicines to discuss.",
      "Ask your care team which visits, tests, and vaccinations are recommended for you.",
      "Make sure you know how to contact your maternity team between appointments.",
    ],
  },
  {
    id: "everyday-nourishment",
    category: "Nutrition",
    title: "Everyday nourishment and hydration",
    description:
      "A varied diet and regular fluids can support your wellbeing during pregnancy. Individual needs can differ.",
    points: [
      "Choose a variety of nourishing foods that are available and familiar to you.",
      "Wash produce and follow local food-safety guidance for preparation and storage.",
      "Ask a qualified healthcare professional about supplements, medicines, and foods to avoid.",
    ],
  },
  {
    id: "movement-and-rest",
    category: "Wellbeing",
    title: "Gentle movement and rest",
    description:
      "Comfort, energy, and activity needs can change as pregnancy progresses. Follow guidance suited to your health.",
    points: [
      "Ask your maternity professional which activities are appropriate for you.",
      "Pace yourself, take breaks, and rest when you feel tired.",
      "Stop and seek advice if activity causes pain, dizziness, bleeding, or other worrying symptoms.",
    ],
  },
  {
    id: "emotional-wellbeing",
    category: "Emotional wellbeing",
    title: "Looking after your emotional health",
    description:
      "Pregnancy can bring many feelings. Support is available if worries or low mood are affecting everyday life.",
    points: [
      "Share how you are feeling with someone you trust.",
      "Tell your healthcare professional if anxiety, sadness, or stress feels difficult to manage.",
      "Ask your care team about local counselling and support services.",
    ],
  },
  {
    id: "when-to-seek-care",
    category: "When to seek care",
    title: "Know when to contact your maternity team",
    description:
      "Some symptoms need prompt assessment. If something feels seriously wrong, seek urgent medical help.",
    points: [
      "Get urgent advice for vaginal bleeding, fluid leakage, or severe or persistent abdominal pain.",
      "Seek urgent care for severe headache, changes in vision, chest pain, fainting, or difficulty breathing.",
      "Once you have an established movement pattern, contact your maternity team promptly if your baby's movements reduce or change.",
    ],
    note: "Use your local emergency number or maternity-unit instructions if you need urgent help.",
  },
  {
    id: "birth-preparation",
    category: "Preparing for birth",
    title: "Plan for getting maternity care",
    description:
      "A simple plan can help you and your support people know what to do when you need care or labour begins.",
    points: [
      "Know which maternity service or facility to contact, including after hours.",
      "Think ahead about transport and who you would like to support you.",
      "Ask your maternity team what documents and essentials to prepare.",
    ],
  },
];

export default motherResourcesData;
