import { supplementsData } from "../Data/SupplementsData";

function Supplements() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-[#fdf0f5] via-[#faebf3] to-[#f7e6f0] py-16 lg:py-24 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
        {/* Left Column: Heading */}
        <div data-aos="fade-right" className="lg:col-span-4">
          <div className="inline-flex items-center rounded-full bg-[#fce7f3] border border-pink-200/80 px-4 py-1.5 mb-6 shadow-xs">
            <span className="text-xs font-extrabold tracking-widest text-[#be185d] uppercase">
              FOR MOTHERS
            </span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] leading-[1.15] mb-5 tracking-tight">
            Prenatal Supplement <br />
            Checklist
          </h2>

          <p className="text-[#8c5777] text-sm sm:text-base leading-relaxed max-w-md">
            A good prenatal vitamin covers most bases, but some mothers need
            additional supplementation based on blood tests and individual
            needs.
          </p>
        </div>

        {/* Right Column: 6 Supplement Cards Grid (3 cols x 2 rows) - STATIC NO HOVER ANIMATIONS */}
        <div className="lg:col-span-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {supplementsData.map((item, idx) => (
              <div
                key={item.id}
                className="bg-white/90 backdrop-blur-xs rounded-2xl p-4 sm:p-5 border border-white/80 shadow-2xs flex items-center gap-3.5"
                data-aos="fade-upt"
                data-aos-delay={idx * 100}
              >
                <div className="text-3xl p-2 bg-[#faf5f8] rounded-xl flex items-center justify-center min-w-[48px] min-h-[48px]">
                  {item.emoji}
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-[#3b1227]">
                    {item.name}
                  </h3>
                  <p className="text-xs text-[#ee4389] font-medium mt-0.5">
                    {item.timing}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Supplements;
