import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import { journeys } from "../Data/Journey-card";
import api from "../lib/axios";

function Journey() {
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 1200, once: true });
  }, []);

  const handleJourneySelect = async (journey: { id: string; path: string }) => {
    try {
      await api.patch("/auth/journey", { journey: journey.id });
      navigate(journey.path);
    } catch (error) {
      console.error("Error saving journey:", error);
    }
  };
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
          {journeys.map((journey) => {
            const isChild = journey.id === "child";

            return (
              <article
                key={journey.id}
                role="button"
                tabIndex={0}
                aria-label={`Start ${journey.heading}`}
                data-aos="fade-up"
                data-aos-delay={journey.delay}
                onClick={() => handleJourneySelect(journey)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleJourneySelect(journey)
                }
                className={`
                  group relative flex flex-col overflow-hidden rounded-4xl border
                  shadow-sm transition-all duration-700 ease-out cursor-pointer
                  hover:-translate-y-2 hover:scale-[1.02]
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-pink-400
                  ${
                    isChild
                      ? "border-pink-200 bg-pink-50 hover:shadow-[0_24px_45px_rgb(236_100_150_/_22%)]"
                      : "border-sky-200 bg-sky-50 hover:shadow-[0_24px_45px_rgb(59_130_246_/_18%)]"
                  }
                `}
              >
                {/* ── Image area ── */}
                <div className="relative h-60 sm:h-72 overflow-hidden">
                  <img
                    src={journey.image}
                    alt={journey.alt}
                    className="h-full w-full object-cover transition duration-500 ease-out group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div
                    className={`
                      absolute inset-0 bg-gradient-to-t opacity-20
                      group-hover:opacity-30 transition-all duration-700 ease-out
                      ${
                        isChild
                          ? "from-pink-400 to-rose-500"
                          : "from-blue-400 to-sky-500"
                      }
                    `}
                  />
                </div>

                {/* ── Content area ── */}
                <div className="flex flex-1 flex-col p-8">
                  {/* Badge */}
                  <div
                    className={`
                      inline-flex self-start items-center rounded-full border
                      px-4 py-1.5 mb-4 shadow-xs
                      ${
                        isChild
                          ? "bg-pink-100/70 border-pink-200/60 text-[#ce2974]"
                          : "bg-sky-100/70 border-sky-200/60 text-sky-700"
                      }
                    `}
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
                        className={`
                          rounded-full px-3 py-1 text-xs font-medium
                          ${
                            isChild
                              ? "bg-pink-100 text-pink-700"
                              : "bg-sky-100 text-sky-700"
                          }
                        `}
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
                      text-center font-bold text-white transition-all duration-500 ease-out
                      hover:-translate-y-0.5 border border-white/40
                      ${
                        isChild
                          ? "bg-gradient-to-br from-pink-400 to-rose-500 hover:from-pink-500 hover:to-rose-600 shadow-[0_6px_20px_rgba(236,85,155,0.35)] hover:shadow-[0_10px_28px_rgba(236,85,155,0.45)]"
                          : "bg-gradient-to-br from-blue-400 to-sky-500 hover:from-blue-500 hover:to-sky-600 shadow-[0_6px_20px_rgba(59,130,246,0.35)] hover:shadow-[0_10px_28px_rgba(59,130,246,0.45)]"
                      }
                    `}
                  >
                    <span className="absolute inset-x-0 top-0 h-1/2 bg-white/20 rounded-t-full" />
                    <span className="relative z-10">Begin this journey →</span>
                  </button>
                </div>
              </article>
            );
          })}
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
