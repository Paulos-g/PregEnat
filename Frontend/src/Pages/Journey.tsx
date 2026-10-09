import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import BabyImg from "../assets/Babypng.png";
import MotherImg from "../assets/PregnantMom2.jpg";

// ─── Journey card data ────────────────────────────────────────────────────────
const journeys = [
  {
    id: "child",
    label: "FOR PARENTS & CAREGIVERS",
    heading: "My Child's Journey",
    description:
      "Follow your little one's growth, nutrition, developmental milestones, and health as they grow.",
    image: BabyImg,
    alt: "Happy baby",
    path: "/child-journey",
    // color tokens aligned with existing cardColors: pink palette
    badge: "bg-pink-100/70 border-pink-200/60 text-[#ce2974]",
    border: "border-pink-200",
    bg: "bg-pink-50",
    accent: "from-pink-400 to-rose-500",
    shadow: "hover:shadow-[0_24px_45px_rgb(236_100_150_/_22%)]",
    btn: "bg-gradient-to-br from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 shadow-[0_6px_20px_rgba(236,85,155,0.35)] hover:shadow-[0_10px_28px_rgba(236,85,155,0.45)]",
    tag: "bg-pink-100 text-pink-700",
    tags: ["Growth tracking", "Milestones", "Nutrition"],
    delay: 0,
  },
  {
    id: "mother",
    label: "FOR EXPECTING MOTHERS",
    heading: "My Pregnancy Journey",
    description:
      "Follow your pregnancy week by week with personalized guidance on nutrition, baby development, and maternal care.",
    image: MotherImg,
    alt: "Pregnant mother",
    path: "/mother-journey",
    // sky/blue palette — mirrors the existing "border-sky-200 bg-sky-50 text-sky-600" cardColor
    badge: "bg-sky-100/70 border-sky-200/60 text-sky-700",
    border: "border-sky-200",
    bg: "bg-sky-50",
    accent: "from-blue-400 to-sky-500",
    shadow: "hover:shadow-[0_24px_45px_rgb(59_130_246_/_18%)]",
    btn: "bg-gradient-to-br from-blue-400 to-sky-500 hover:from-blue-500 hover:to-sky-600 shadow-[0_6px_20px_rgba(59,130,246,0.35)] hover:shadow-[0_10px_28px_rgba(59,130,246,0.45)]",
    tag: "bg-sky-100 text-sky-700",
    tags: ["Week-by-week", "Nutrition plans", "Maternal care"],
    delay: 150,
  },
] as const;

// ─── Component ────────────────────────────────────────────────────────────────
function Journey() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  return (
    <>
      {/* ── Page shell — same gradient as Home ── */}
      <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_18%,rgb(255_211_232_/_72%),transparent_38%),radial-gradient(circle_at_88%_26%,rgb(190_232_255_/_72%),transparent_42%),linear-gradient(135deg,rgb(255_239_247),rgb(241_246_255)_55%,rgb(255_255_255))]">
        <Nav />

        {/* ── Page header ── */}
        <div className="pt-32 pb-10 text-center" data-aos="fade-up">
          <div className="inline-flex items-center rounded-full border border-pink-200/60 bg-pink-100/70 px-4 py-1.5 mb-5 shadow-xs">
            <span className="text-xs sm:text-sm font-bold tracking-widest text-[#ce2974] uppercase">
              Choose your path
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] tracking-tight mb-5">
            Where does your journey begin?
          </h1>
          <p className="mx-auto max-w-2xl text-[#8c5777] text-base sm:text-lg leading-relaxed px-6">
            PregEnat walks beside you — whether you're expecting a new arrival
            or nurturing the little one already in your arms.
          </p>
        </div>

        {/* ── Cards grid ── */}
        <section
          aria-label="Journey selection"
          className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-8 px-6 pb-28 min-[760px]:grid-cols-2 min-[760px]:gap-10"
        >
          {journeys.map((journey) => (
            <article
              key={journey.id}
              role="button"
              tabIndex={0}
              aria-label={`Start ${journey.heading}`}
              data-aos="fade-up"
              data-aos-delay={journey.delay}
              onClick={() => navigate(journey.path)}
              onKeyDown={(e) => e.key === "Enter" && navigate(journey.path)}
              className={`
                group relative flex flex-col overflow-hidden rounded-4xl border
                ${journey.border} ${journey.bg}
                shadow-sm transition duration-500 ease-out cursor-pointer
                hover:-translate-y-2 hover:scale-[1.02] ${journey.shadow}
                focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-400
              `}
            >
              {/* ── Image area ── */}
              <div className="relative h-60 sm:h-72 overflow-hidden">
                <img
                  src={journey.image}
                  alt={journey.alt}
                  className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                />
                {/* Gradient overlay for text legibility */}
                <div
                  className={`absolute inset-0 bg-gradient-to-t ${journey.accent} opacity-20 group-hover:opacity-30 transition duration-500`}
                />
              </div>

              {/* ── Content area ── */}
              <div className="flex flex-1 flex-col p-8">
                {/* Badge */}
                <div
                  className={`inline-flex self-start items-center rounded-full border px-4 py-1.5 mb-4 shadow-xs ${journey.badge}`}
                >
                  <span className="text-xs font-bold tracking-widest uppercase">
                    {journey.label}
                  </span>
                </div>

                {/* Heading */}
                <h2 className="font-serif text-2xl sm:text-3xl text-[#4e0829] mb-3 transition-colors duration-500 group-hover:text-[#3b1227]">
                  {journey.heading}
                </h2>

                {/* Description */}
                <p className="text-[#8c5777] text-base sm:text-lg leading-relaxed mb-6 opacity-90">
                  {journey.description}
                </p>

                {/* Tags */}
                <div className="mt-auto flex flex-wrap gap-2 mb-7">
                  {journey.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${journey.tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* CTA button */}
                <button
                  type="button"
                  tabIndex={-1}
                  aria-hidden="true"
                  className={`
                    relative w-full overflow-hidden rounded-full px-6 py-3
                    text-center font-bold text-white transition-all duration-300
                    hover:-translate-y-0.5 border border-white/40
                    ${journey.btn}
                  `}
                >
                  <span className="absolute inset-x-0 top-0 h-1/2 bg-white/20 rounded-t-full" />
                  <span className="relative z-10">Begin this journey →</span>
                </button>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* ── Footer ── */}
      <div data-aos="fade-up">
        <Footer />
      </div>
    </>
  );
}

export default Journey;
