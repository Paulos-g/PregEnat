import HeadText from "./HeadText";
import { trimesterTipsData } from "../Data/TipsData";
import { FaAppleAlt } from "react-icons/fa";

function PregnancyTips() {
  return (
    <section className="w-full py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div data-aos="fade-up" data-aos-delay="400">
        {" "}
        <HeadText
          sText="NOURISH YOUR JOURNEY"
          head="Nutrition by Trimester"
          description="Your body's needs change each trimester. Here's what to eat and why it matters for you and your baby."
        />
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
        {trimesterTipsData.map((card, idx) => (
          <div
            key={card.id}
            data-aos="fade-up"
            data-aos-delay={idx * 200}
            data-aos-duration="800"
            className="h-full"
          >
            <div
              className={`group relative flex h-full flex-col justify-between rounded-3xl p-6 sm:p-8 border ${card.theme.cardBg} ${card.theme.cardBorder} ${card.theme.hoverBorder} ${card.theme.hoverShadow} transition-all duration-300 ease-out hover:-translate-y-2.5 hover:scale-[1.01] cursor-pointer`}
            >
              <div>
                {/* Card Header Top Row */}
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${card.theme.weeksTag}`}
                  >
                    {card.weeks}
                  </span>
                  <span
                    className={`grid size-9 place-items-center rounded-full ${card.theme.iconBg} shadow-sm group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}
                  >
                    <FaAppleAlt className="text-sm" />
                  </span>
                </div>

                {/* Trimester Title & Focus */}
                <h3
                  className="mt-4 font-playfair text-2xl sm:text-3xl font-bold text-[#3F1B2C]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-1 text-xs sm:text-sm font-semibold ${card.theme.focusText}`}
                >
                  {card.focus}
                </p>

                {/* Food Items List */}
                <div className="mt-6 space-y-4">
                  {card.foods.map((food, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 group/item transition-transform duration-200 hover:translate-x-1"
                    >
                      <span className="text-xl leading-none select-none">
                        {food.icon}
                      </span>
                      <div>
                        <h4 className="text-sm font-bold text-[#3F1B2C] leading-snug">
                          {food.name}
                        </h4>
                        <p className="text-xs text-gray-600/90 leading-normal">
                          {food.benefit}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pro Tip Box at bottom */}
              <div
                className={`mt-8 rounded-2xl p-4 transition-colors duration-300 ${card.theme.proTipBg}`}
              >
                <span className="block text-[11px] font-extrabold uppercase tracking-widest text-[#be185d]">
                  PRO TIP
                </span>
                <p className="mt-1 text-xs text-gray-700 leading-relaxed font-medium">
                  {card.proTip}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PregnancyTips;
export { PregnancyTips as PregTips };
