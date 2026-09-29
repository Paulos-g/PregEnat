import Head from "./HeadText";

const tags = [
  "Growth Tracking",
  "Development Milestones",
  "Feeding Guide",
  "Supplements",
];

function BabyCareIntro() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fce4f4] via-[#ede8f8] to-[#d6ecf7] py-14 lg:py-20 px-6 sm:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
        {/* ── Left: Badge + Heading + Description + Tags ── */}
        <div className="lg:col-span-5 flex flex-col items-start">
          {/*
           * HeadText (Head) is used here for the section badge/pill label.
           * Its text-center and mx-auto defaults are overridden by the
           * [&>div]:text-left [&>div]:mx-0 wrapper so the badge aligns left,
           * matching the reference design's left-aligned hero layout.
           * The heading and description are passed as empty strings because
           * this intro section uses a custom multi-color hero heading below.
           */}
          <div className="[&>div]:!text-left [&>div]:!mx-0 [&>div]:!mb-0 [&_header]:!items-start">
            <Head
              sText="BABY CARE CENTEr"
              head={
                <>
                  <h1 className="mt-5 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.18] tracking-tight">
                    <span className="block text-[#3b1227]">
                      Every milestone,
                    </span>
                    <span className="block text-[#ee4389]">every feed,</span>
                    <span className="block text-[#1f7095]">every smile.</span>
                  </h1>
                </>
              }
              description=" A complete developmental and care dashboard for your baby — from
            their first breath through their first birthday and beyond."
            />
          </div>

          {/* Multi-color hero heading — replicates the 3-line reference design */}

          {/* Feature pills / tags */}
          <div className="mt-7 flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-full border border-pink-200 bg-white/70 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#ce2974] shadow-xs backdrop-blur-sm transition-colors hover:bg-pink-50"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* ── Center: Floating stat card ── */}
        <div className="lg:col-span-3 flex items-center justify-center lg:justify-center">
          <div className="inline-flex flex-col gap-1.5 rounded-2xl bg-white/90 border border-white px-6 py-4 shadow-lg backdrop-blur-md">
            <span className="text-[0.6rem] sm:text-[0.65rem] font-extrabold uppercase tracking-widest text-[#ce2974]">
              Avg Weight at 6 Months
            </span>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-[#3b1227]">
                7.5 kg
              </span>
              <span className="text-2xl" role="img" aria-label="baby">
                🧒
              </span>
            </div>
          </div>
        </div>

        {/* ── Right: Baby photo ── */}
        <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
          <div className="w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[420px] overflow-hidden rounded-[2.5rem] rounded-tl-[2.5rem] border-4 border-white/80 shadow-[0_20px_50px_rgb(91_56_110_/_18%)]">
            <img
              src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?auto=format&fit=crop&w=800&q=80"
              alt="Baby hands — tender newborn care"
              className="w-full h-[260px] sm:h-[320px] lg:h-[360px] object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BabyCareIntro;
