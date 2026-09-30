import { useState } from "react";
import { FaCheckCircle, FaTimesCircle, FaTag } from "react-icons/fa";
import Babyeat from "../assets/babyeat.avif";
import {
  nutritionStages,
  type NutritionStageData,
} from "../Data/NutritionCardData";

function CarouselCard() {
  const [activeId, setActiveId] = useState(nutritionStages[0].id);

  const activeStage = nutritionStages.find(
    (stage) => stage.id === activeId,
  ) as NutritionStageData;

  return (
    <section className="relative mx-auto w-full max-w-6xl px-6 py-12">
      {/* Top Navigation */}
      <nav className="mb-6 flex flex-wrap justify-center gap-3">
        {nutritionStages.map((stage, idx) => (
          <button
            key={stage.id}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            onClick={() => setActiveId(stage.id)}
            className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all ${
              activeId === stage.id
                ? stage.theme.navActiveBg
                : `${stage.theme.navInactiveBg} hover:-translate-y-0.5 hover:shadow-sm`
            }`}
          >
            <span className="text-lg">{stage.navEmoji}</span>
            {stage.navTitle}
          </button>
        ))}
      </nav>

      {/* Card Container */}
      <div
        data-aos="fade-up"
        className="overflow-hidden rounded-[2rem] border border-gray-100 bg-white shadow-xl"
      >
        {/* Header Section */}
        <div className={`px-8 py-10 sm:px-12 ${activeStage.theme.bgGradient}`}>
          <div className="flex items-start gap-6">
            <span className="text-6xl">{activeStage.emoji}</span>
            <div>
              <span
                className={`text-xs font-bold uppercase tracking-widest ${activeStage.theme.iconText}`}
              >
                {activeStage.stageSubtitle}
              </span>
              <h2 className="mt-2 font-serif text-3xl text-[#4e0829] sm:text-4xl">
                {activeStage.stageTitle}
              </h2>
              <p className="mt-2 text-[#8c5777] italic font-medium">
                {activeStage.stageDescription}
              </p>
            </div>
          </div>
        </div>

        {/* Content Section */}
        <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_380px]">
          {/* Left Column: Foods Guide */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-pink-500">
              Foods Guide
            </h3>
            <div className="grid gap-4">
              {activeStage.foods.map((food, idx) => (
                <div
                  key={food.id}
                  data-aos="fade-upt"
                  data-aos-delay={idx * 100}
                  className={`flex items-start gap-4 rounded-xl border p-4 ${
                    food.isAllowed
                      ? "border-green-100 bg-green-50/50"
                      : "border-red-100 bg-red-50/50"
                  }`}
                >
                  {food.isAllowed ? (
                    <FaCheckCircle className="mt-1 shrink-0 text-xl text-green-600" />
                  ) : (
                    <FaTimesCircle className="mt-1 shrink-0 text-xl text-red-500" />
                  )}
                  <div>
                    <h4
                      className={`font-bold ${
                        food.isAllowed ? "text-[#4e0829]" : "text-[#71113d]"
                      }`}
                    >
                      {food.name}
                    </h4>
                    <p className="mt-1 text-sm text-[#8c5777]">
                      {food.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Supplements, Tips & Image */}
          <div className="flex flex-col gap-6">
            {/* Supplements Box */}
            <div
              className={`rounded-2xl border p-6 ${activeStage.theme.bgGradient} bg-opacity-30 border-opacity-50`}
            >
              <div
                className={`mb-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest ${activeStage.theme.iconText}`}
              >
                <FaTag /> Supplements
              </div>
              <ul className="grid gap-3">
                {activeStage.supplements.map((supp, idx) => (
                  <li
                    key={supp.id}
                    data-aos="fade-upt"
                    data-aos-delay={idx * 100}
                    className="flex items-start gap-3"
                  >
                    <FaCheckCircle
                      className={`mt-0.5 shrink-0 ${activeStage.theme.iconText}`}
                    />
                    <span className="text-sm text-[#8c5777]">{supp.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Feeding Tip Box */}
            <div className="rounded-2xl border border-pink-100 bg-white p-6 shadow-sm">
              <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-pink-500">
                Feeding Tip
              </h3>
              <p className="text-sm leading-relaxed text-[#8c5777]">
                {activeStage.feedingTip}
              </p>
            </div>

            {/* Image */}
            <div className="mt-auto h-48 overflow-hidden rounded-2xl sm:h-56">
              <img
                src={Babyeat}
                alt="Baby eating"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CarouselCard;
