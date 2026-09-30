import { useState } from "react";
import { whatToDoCategories } from "../Data/WhatToDoData";
import HeadText from "./HeadText";
import { FaExclamationTriangle } from "react-icons/fa";

function WhatToDo() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    whatToDoCategories[0].id,
  );

  const activeCategory =
    whatToDoCategories.find((cat) => cat.id === activeCategoryId) ||
    whatToDoCategories[0];

  const handleTabClick = (categoryId: string) => {
    setActiveCategoryId(categoryId);
  };

  return (
    <section
      className="mx-auto my-16 w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      id="warning-signs"
    >
      {/* Section Header */}
      <div
        data-aos="fade-up"
        className="[&>div]:!text-left [&>div]:!mx-0 [&>div]:!mb-6 [&_header]:!items-start"
      >
        <HeadText
          sText="EMERGENCY INFORMATION"
          head="Know the warning signs"
          description="Short, plain guidance on when to act. Tap a card to see what to do."
        />
      </div>

      {/* Warning Banner */}
      <div
        data-aos="fade-up"
        className="mb-8 max-w-4xl rounded-2xl border border-pink-200/80 bg-white p-5 sm:p-6 shadow-sm flex items-start gap-4"
      >
        <FaExclamationTriangle className="text-[#ce2974] text-xl flex-shrink-0 mt-0.5" />
        <p className="text-sm text-gray-700 leading-relaxed font-normal">
          <strong className="font-bold text-[#3b1227]">
            This guidance does not replace professional medical care.{" "}
          </strong>
          If you notice any sign below, contact emergency services or go to the
          nearest health facility immediately. Do not wait.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-8 flex justify-start">
        <div className="inline-flex rounded-full border border-pink-200/60 p-1 bg-white shadow-xs duration-300! ease-in-out!">
          {whatToDoCategories.map((category) => {
            const isActive = category.id === activeCategoryId;
            return (
              <button
                key={category.id}
                onClick={() => handleTabClick(category.id)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? "bg-[#ce2974] text-white shadow-sm"
                    : "text-[#ce2974] hover:bg-pink-50"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-start">
        {activeCategory.cards.map((card, index) => (
          <div key={card.id} data-aos="fade-up" data-aos-delay={index * 50}>
            <div className="group rounded-2xl border border-pink-100 bg-white p-5 sm:p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-pink-200 hover:shadow-lg">
              {/* Card Header: Icon */}
              <div className="flex items-start justify-between">
                <div className="grid size-10 flex-shrink-0 place-items-center rounded-xl bg-pink-100/80 text-[#ce2974] transition-all duration-300 ease-out group-hover:scale-110">
                  <card.Icon className="text-lg" />
                </div>
              </div>

              {/* Card Title & Description */}
              <div className="mt-5">
                <h3 className="font-bold text-[#3b1227] leading-snug">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              {/* Actionable Content (Always Visible) */}
              <div className="mt-5 pt-5 border-t border-pink-100">
                {card.steps && card.steps.length > 0 && (
                  <div className="mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ce2974]">
                      What to do
                    </span>
                    <ul className="mt-3 space-y-2.5">
                      {card.steps.map((step, i) => (
                        <li
                          key={i}
                          className="text-sm text-gray-700 flex items-start gap-2.5"
                        >
                          <span className="text-[#ce2974] font-bold mt-0.5">
                            &bull;
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {card.warning && (
                  <div className="mt-4 rounded-xl bg-[#FEF2F2] p-3 text-sm text-red-800 border border-red-100 shadow-xs">
                    <strong className="font-bold text-red-700">
                      Important:{" "}
                    </strong>
                    {card.warning}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhatToDo;
