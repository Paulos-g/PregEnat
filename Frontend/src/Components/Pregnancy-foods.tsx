import { pregnancyFoodsData } from "../Data/PregnancyFoodsData";

function PregnancyFoods() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fcf0f7] via-[#f7eaf7] to-[#e8f4fc] py-16 lg:py-24 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
        {/* Left Column: Heading & Daily Goal */}
        <div
          data-aos="fade-right"
          data-aos-delay="200"
          className="lg:col-span-4 flex flex-col justify-between h-full"
        >
          <div>
            {/* Badge */}
            <div className="inline-flex items-center self-start rounded-full bg-[#dcfce7] border border-[#bbf7d0] px-4 py-1.5 mb-6 shadow-xs">
              <span className="text-xs font-extrabold tracking-widest text-[#15803d] uppercase">
                POWER FOODS
              </span>
            </div>

            {/* Main Title */}
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3b1227] leading-[1.15] mb-5 tracking-tight">
              Pregnancy <br />
              <span className="text-[#ee4389]">Superfoods</span>
            </h2>

            {/* Description */}
            <p className="text-[#8c5777] text-base sm:text-lg leading-relaxed max-w-md mb-8">
              These 12 foods deliver the most nutritional value per bite. Aim to
              include at least 4–6 of these in your daily meals.
            </p>
          </div>

          {/* Daily Goal Card */}
          <div className="bg-white/80 backdrop-blur-md rounded-2xl p-5 border border-white/90 shadow-xs max-w-xs transition-transform duration-300 hover:scale-102">
            <span className="text-[0.7rem] font-extrabold tracking-widest text-[#ee4389] uppercase block mb-1">
              DAILY GOAL
            </span>
            <div className="font-serif text-3xl sm:text-4xl font-bold text-[#ee4389] tracking-tight">
              5–9
            </div>
            <p className="text-xs sm:text-sm font-semibold text-[#8c5777] mt-1">
              servings of fruits &amp; vegetables per day
            </p>
          </div>
        </div>

        {/* Right Column: 12 Superfood Cards (4 Columns Grid) */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-4.5">
            {pregnancyFoodsData.map((food, idx) => (
              <div
                key={food.id}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="group bg-white/90 backdrop-blur-xs rounded-2xl p-5 border border-white/90 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 cursor-pointer flex flex-col justify-between min-h-[160px]"
              >
                <div>
                  <div className="text-3xl mb-2.5 transition-transform duration-300 group-hover:scale-115">
                    {food.emoji}
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#3b1227] group-hover:text-[#ee4389] transition-colors">
                    {food.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#ee4389] mt-0.5">
                    {food.benefit}
                  </div>
                </div>

                <p className="text-xs text-[#8c5777] mt-3 leading-snug">
                  {food.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PregnancyFoods;
