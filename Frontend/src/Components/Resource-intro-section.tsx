import { FaPhone, FaHospital, FaCheck } from "react-icons/fa";
import { MdHealthAndSafety } from "react-icons/md";
import Head from "./HeadText";

const trustBadges = [
  "Works on any phone",
  "Tap-to-call numbers",
  "Reviewed sources only",
];

function ResourceIntroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fce4ee] via-[#f5eaf8] to-[#daeef7] py-14 lg:py-20 px-6 sm:px-10 lg:px-16">
      {/* Decorative blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -left-20 size-[340px] rounded-full bg-pink-200/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-16 size-[320px] rounded-full bg-sky-200/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* ── Left: Content ── */}
        <div className="lg:col-span-6 flex flex-col items-start">
          {/* Badge — reuse Head's pill but override alignment with wrapper */}
          <div className="[&>div]:!text-left [&>div]:!mx-0 [&>div]:!mb-0 [&_header]:!items-start">
            <Head
              sText="TRUSTED SUPPORT FOR ETHIOPIAN MOTHERS"
              head=""
              description=""
            />
          </div>

          {/* Hero heading */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight text-[#3b1227]"
          >
            Essential Resources{" "}
            <span className="font-serif italic font-semibold text-[#f5a7cb]">
              &amp;
            </span>
            <br />
            <span className="text-[#ee4389] font-serif italic font-semibold">
              Support
            </span>
          </h1>

          {/* Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-[#8c5777]"
          >
            PregEnat brings together emergency contacts, healthcare support,
            warning signs and trusted pregnancy and baby-care guidance, so the
            right help is one tap away when you need it.
          </p>

          {/* CTA buttons */}
          <div
            data-aos="fade-up"
            data-aos-delay="300"
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <a
              href="#emergency"
              className="inline-flex items-center gap-2.5 rounded-full bg-[#ce2974] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-[0_10px_24px_rgb(206_41_116_/_30%)] transition hover:-translate-y-0.5 hover:bg-[#b5205f]"
            >
              <FaPhone className="text-base shrink-0" />
              Get Emergency Help
            </a>
            <a
              href="#warning-signs"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#ce2974] bg-white/70 px-7 py-[14px] text-sm sm:text-base font-bold text-[#ce2974] backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-pink-50"
            >
              Know the warning signs
            </a>
          </div>

          {/* Trust badges */}
          <ul
            data-aos="fade-up"
            data-aos-delay="400"
            className="mt-7 flex flex-wrap gap-x-6 gap-y-2"
          >
            {trustBadges.map((badge) => (
              <li
                key={badge}
                className="flex items-center gap-1.5 text-xs sm:text-sm text-[#8c5777] font-medium"
              >
                <FaCheck className="text-[#ce2974] shrink-0" />
                {badge}
              </li>
            ))}
          </ul>
        </div>

        {/* ── Right: Visual card ── */}
        <div
          data-aos="fade-left"
          data-aos-delay="200"
          className="lg:col-span-6 flex items-center justify-center lg:justify-end"
        >
          <div className="relative w-full max-w-[420px]">
            {/* Floating top badge */}
            <div className="absolute -top-5 left-6 z-10 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-pink-100 px-4 py-2.5 shadow-lg transition-transform hover:scale-105">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-pink-100">
                <FaPhone className="text-[#ce2974] text-sm" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.62rem] font-extrabold uppercase tracking-widest text-[#ce2974]">
                  Emergency ready
                </span>
                <span className="text-[0.75rem] font-semibold text-[#3b1227]">
                  Numbers one tap away
                </span>
              </span>
            </div>

            {/* Main card */}
            <div className="rounded-3xl bg-white/80 backdrop-blur-md border border-white/90 shadow-[0_20px_60px_rgb(91_56_110_/_16%)] p-6 sm:p-8 flex flex-col items-center">
              {/* Concentric ring icon */}
              <div className="relative flex items-center justify-center my-6">
                {/* Outer ring */}
                <div className="absolute size-52 sm:size-60 rounded-full bg-sky-100/70" />
                {/* Inner ring */}
                <div className="absolute size-36 sm:size-40 rounded-full bg-sky-200/50" />
                {/* Icon container */}
                <div className="relative size-24 sm:size-28 rounded-full bg-gradient-to-br from-[#ee4389] to-[#ce2974] flex items-center justify-center shadow-[0_12px_32px_rgb(238_67_137_/_35%)]">
                  <MdHealthAndSafety className="text-white text-5xl sm:text-6xl" />
                </div>
              </div>

              {/* Card label */}
              <p className="mt-2 text-center text-sm font-semibold text-[#8c5777]">
                Your complete pregnancy safety hub
              </p>
            </div>

            {/* Floating bottom-right badge */}
            <div className="absolute -bottom-5 right-6 z-10 flex items-center gap-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-sky-100 px-4 py-2.5 shadow-lg transition-transform hover:scale-105">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-sky-100">
                <FaHospital className="text-[#1f7095] text-sm" />
              </span>
              <span className="flex flex-col">
                <span className="text-[0.62rem] font-extrabold uppercase tracking-widest text-[#1f7095]">
                  Care nearby
                </span>
                <span className="text-[0.75rem] font-semibold text-[#3b1227]">
                  Clinics and midwives
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ResourceIntroSection;
