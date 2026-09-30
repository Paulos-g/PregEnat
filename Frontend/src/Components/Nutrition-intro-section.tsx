function NutritionIntroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fcf0f7] via-[#f7eaf7] to-[#e8f4fc] py-12 lg:py-20 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Badge */}
          <div className="inline-flex items-center self-start rounded-full bg-[#fce4ee]/80 border border-[#f7cee0]/70 px-4 py-1.5 mb-6 shadow-xs">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#ce2974] uppercase">
              NOURISH &amp; THRIVE
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#3b1227] leading-[1.15] mb-6 tracking-tight">
            Nutrition for <br />
            <span className="text-[#ee4389]">Mother</span>{" "}
            <span className="font-serif italic font-normal text-[#f5a7cb] text-4xl sm:text-5xl lg:text-6xl">
              &amp;
            </span>{" "}
            <span className="text-[#1f7095]">Baby</span>
          </h1>

          {/* Description */}
          <p className="text-[#8c5777] text-base sm:text-lg lg:text-xl leading-relaxed max-w-xl mb-10">
            Everything you need to know about eating well during pregnancy and
            feeding your baby from birth through the first year.
          </p>

          {/* Metrics / Stat Cards */}
          <div className="flex flex-wrap gap-3 sm:gap-5">
            {/* Card 1 */}
            <div
              data-aos="fade-right"
              data-aos-delay="200"
              className="bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-4 sm:p-5 text-center shadow-xs min-w-[110px] sm:min-w-[130px] flex-1 max-w-[160px] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#d82470]">
                27<sup className="text-lg sm:text-xl font-normal">+</sup>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#8c5777] mt-1">
                Key Nutrients
              </div>
            </div>

            {/* Card 2 */}
            <div
              data-aos="fade-right"
              data-aos-delay="800"
              className="bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-4 sm:p-5 text-center shadow-xs min-w-[110px] sm:min-w-[130px] flex-1 max-w-[160px] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#1f7095]">
                40
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#8c5777] mt-1">
                Weeks Guidance
              </div>
            </div>

            {/* Card 3 */}
            <div
              data-aos="fade-right"
              data-aos-delay="1200"
              className="bg-white/80 backdrop-blur-md border border-white/90 rounded-2xl p-4 sm:p-5 text-center shadow-xs min-w-[110px] sm:min-w-[130px] flex-1 max-w-[160px] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="font-serif text-2xl sm:text-3xl font-bold text-[#7d3b8c]">
                12mo
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#8c5777] mt-1">
                Baby Feeding
              </div>
            </div>
          </div>
        </div>

        {/* Right Images Column */}
        <div className="lg:col-span-5 relative flex flex-col items-center lg:items-end justify-center mt-6 lg:mt-0">
          {/* Floating Badge */}
          <div className="z-10 mb-[-1.25rem] mr-4 self-end sm:mr-8 bg-white/95 backdrop-blur-md border border-pink-100 rounded-full py-2 px-4 sm:px-5 shadow-md flex items-center gap-2 transition-transform hover:scale-105">
            <span className="text-lg" role="img" aria-label="salad">
              🥗
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#d82470]">
              Eat the rainbow daily
            </span>
          </div>

          {/* Image Gallery Showcase */}
          <div className="flex items-end gap-2.5 sm:gap-3.5 p-2 bg-white/50 backdrop-blur-xs rounded-3xl border border-white/70 shadow-lg">
            {/* Left Image - Vegetables */}
            <div className="w-1/2 overflow-hidden rounded-tl-[36px] rounded-bl-[36px] rounded-tr-xl rounded-br-xl shadow-xs border-2 border-white">
              <img
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80"
                alt="Fresh healthy vegetables"
                className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Right Image - Colorful Fruits / Arch shape */}
            <div className="w-1/2 overflow-hidden rounded-t-[70px] rounded-br-[36px] rounded-bl-xl shadow-xs border-2 border-white">
              <img
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=700&q=80"
                alt="Colorful fresh fruits"
                className="w-full h-[320px] sm:h-[380px] lg:h-[420px] object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NutritionIntroSection;
