import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import HeadText from "./HeadText";

const faqData = [
  {
    id: 1,
    question: "How accurate is the due date calculator?",
    answer:
      "The calculator provides an estimated due date based on your last menstrual period or conception date. Only about 5% of babies arrive exactly on their due date — most arrive within 2 weeks before or after. Your healthcare provider will give you a more precise date through ultrasound measurements.",
  },
  {
    id: 2,
    question:
      "What should I do immediately after getting a positive pregnancy test?",
    answer:
      "Schedule an appointment with an obstetrician or midwife to confirm your pregnancy and begin prenatal care. Start taking daily prenatal vitamins containing folic acid, avoid alcohol and smoking, and review any medications with your doctor.",
  },
  {
    id: 3,
    question: "Is it normal to experience morning sickness all day?",
    answer:
      'Yes, despite the name, "morning sickness" can occur at any time of day or night. It is most common during the first trimester. Eating small, frequent meals, staying hydrated, and eating ginger or dry crackers can help manage symptoms.',
  },
  {
    id: 4,
    question: "How much weight should I gain during pregnancy?",
    answer:
      "Recommended weight gain varies based on your pre-pregnancy BMI. On average, women with a normal BMI should gain 25 to 35 pounds (11-16 kg). Your healthcare provider will monitor your weight progress throughout your pregnancy.",
  },
  {
    id: 5,
    question: "When should I go to the emergency room during pregnancy?",
    answer:
      "Seek immediate medical attention if you experience severe abdominal pain, vaginal bleeding, fluid leaking, severe dizziness, sudden swelling of face or hands, high fever, or a noticeable decrease in baby movement in the third trimester.",
  },
];

function Accordion() {
  // Item 0 (index 0) open by default as shown in the reference image
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="mx-auto my-16 w-full max-w-5xl px-4 sm:px-6">
      <div data-aos="fade-up">
        {" "}
        <HeadText
          sText="COMMON QUESTIONS"
          head="Frequently Asked Questions"
          description="Find clear answers to common questions about pregnancy care, symptoms, and health."
        />
      </div>

      <div className="mt-10 space-y-4">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={index * 100}
              onClick={() => toggleAccordion(index)}
              className={`rounded-2xl border p-5 sm:p-6 shadow-xs transition-all duration-300 cursor-pointer ${
                isOpen
                  ? "border-pink-200 bg-[#FFF8FB] shadow-sm"
                  : "border-pink-100/80 bg-white hover:border-pink-200 hover:bg-[#FFFBFD]"
              }`}
            >
              {/* Question Header */}
              <div className="flex items-center justify-between gap-4 select-none">
                <div className="flex items-center gap-4">
                  <span className="grid size-7 sm:size-8 flex-shrink-0 place-items-center rounded-full bg-[#EC559B] text-xs sm:text-sm font-bold text-white shadow-xs">
                    {item.id}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-bold text-[#3F1B2C] leading-snug">
                    {item.question}
                  </h3>
                </div>
                <FaChevronDown
                  className={`text-sm sm:text-base text-[#EC559B] flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </div>

              {/* Answer Content Dropdown with Smooth Height Animation */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                  isOpen
                    ? "grid-template-rows-[1fr] opacity-100 mt-4 pt-4 border-t border-pink-100/80"
                    : "grid-template-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="text-xs sm:text-sm text-[#BE185D]/85 font-normal leading-relaxed pl-11">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Accordion;
