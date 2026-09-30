import { avoidFoodsData } from "../Data/AvoidData";
import { FaTimesCircle, FaExclamationTriangle } from "react-icons/fa";

function AvoidingFoods() {
  return (
    <section className="relative py-16 lg:py-24 px-6 sm:px-10 lg:px-16 bg-white">
      <div className="mx-auto max-w-7xl">
        {/* Header Title Section */}
        <div
          data-aos="fade-up"
          className="text-center max-w-3xl mx-auto mb-14 lg:mb-16"
        >
          <div className="inline-flex items-center rounded-full bg-rose-100/80 border border-rose-200/70 px-4 py-1.5 mb-5 shadow-xs">
            <span className="text-xs sm:text-sm font-extrabold tracking-widest text-[#e11d48] uppercase">
              SAFETY FIRST
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] tracking-tight mb-5">
            Foods to{" "}
            <span className="text-[#f43f5e] underline decoration-rose-200 underline-offset-4">
              Avoid
            </span>{" "}
            During Pregnancy
          </h2>

          <p className="text-[#8c5777] text-base sm:text-lg leading-relaxed">
            Protecting your baby starts with knowing what to skip. These foods
            carry risks that are simply not worth taking during pregnancy.
          </p>
        </div>

        {/* 8 Cards Grid (4 columns x 2 rows) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {avoidFoodsData.map((item, idx) => (
            <div
              key={item.id}
              data-aos="fade-upt"
              data-aos-delay={idx * 100}
              className="relative flex flex-col justify-between p-6 rounded-3xl bg-[#fff5f5]/80 border border-rose-100/90 shadow-2xs hover:shadow-md transition-all duration-300 min-h-[190px]"
            >
              <div>
                {/* Top Row: Emoji Icon + Badge */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl" role="img" aria-label={item.name}>
                    {item.emoji}
                  </span>

                  {item.badgeType === "danger" ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.7rem] font-bold bg-rose-100 text-rose-700 border border-rose-200/80">
                      {item.badgeText}
                      <FaTimesCircle className="w-3 h-3 text-rose-600" />
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.7rem] font-bold bg-amber-100/90 text-amber-800 border border-amber-200">
                      {item.badgeText}
                      <FaExclamationTriangle className="w-3 h-3 text-amber-600" />
                    </span>
                  )}
                </div>

                {/* Name */}
                <h3 className="font-serif text-lg font-bold text-[#3b1227] mb-2">
                  {item.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs text-[#8c5777] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AvoidingFoods;
