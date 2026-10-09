export interface Journey {
  id: string;
  label: string;
  heading: string;
  description: string;
  image: string;
  alt: string;
  path: string;
  tags: string[];
  delay: number;
}

import BabyImg from "../assets/Babypng.png";
import MotherImg from "../assets/PregnantMom2.jpg";

export const journeys: Journey[] = [
  {
    id: "child",
    label: "FOR PARENTS & CAREGIVERS",
    heading: "My Child's Journey",
    description:
      "Follow your little one's growth, nutrition, developmental milestones, and health as they grow.",
    image: BabyImg,
    alt: "Happy baby",
    path: "/child-journey",
    tags: ["Growth tracking", "Milestones", "Nutrition"],
    delay: 0,
  },
  {
    id: "mother",
    label: "FOR EXPECTING MOTHERS",
    heading: "My Pregnancy Journey",
    description:
      "Follow your pregnancy week by week with personalized guidance on nutrition, baby development, and maternal care.",
    image: MotherImg,
    alt: "Pregnant mother",
    path: "/mother-journey",
    tags: ["Week-by-week", "Nutrition plans", "Maternal care"],
    delay: 150,
  },
];
