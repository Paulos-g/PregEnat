import { FaBell, FaCheck, FaHeart } from "react-icons/fa";
import PregnantMom from "../assets/PregnantMom.jpg";
import AnimatedPing from "../Components/AnimatedDot";

function HeroDescription() {
  return (
    <>
      <section className="relative z-10 mx-auto grid min-h-[calc(100vh-90px)] w-full max-w-[1500px] items-center gap-12 px-6 pb-16 pt-[130px] min-[900px]:grid-cols-[0.95fr_1.05fr] min-[900px]:gap-6 min-[1100px]:px-10 min-[1100px]:py-20">
        <div className="relative z-[1] max-w-[650px] mt-6 sm:mt-12 min-[900px]:mt-0">
          <AnimatedPing text="Your Pregnancy Companion" />
          <h2 className="mt-6 sm:mt-8 font-serif text-4xl sm:text-5xl min-[900px]:text-6xl min-[1100px]:text-7xl leading-[0.92] tracking-tight text-[#4e0829]">
            A Healthier
            <span className="block text-pink-500">journey</span>
            <span className="block text-sky-600">for you</span>
            <span className="block">& your little one.</span>
          </h2>
          <p className="mt-6 sm:mt-8 max-w-[590px] text-base sm:text-lg leading-7 sm:leading-8 text-pink-700/85">
            Track your pregnancy month by month, discover helpful nutrition
            guidance, and continue caring for your baby after birth - all in one
            nurturing space.
          </p>
          <ul className="mt-6 sm:mt-8 grid gap-3 sm:gap-4 text-sm sm:text-[1.02rem] text-[#8c1853]">
            {[
              "Track your pregnancy - weeks, days & milestones",
              "Nutrition & food guidance for every trimester",
              "After-birth baby care, health & nutrition support",
              "Emergency guidance & online healthcare access",
            ].map((item) => (
              <li className="flex items-center gap-3" key={item}>
                <FaCheck className="size-5 shrink-0 rounded-full bg-pink-400 p-1 text-white" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
            <div className="flex items-center gap-6 rounded-2xl border border-white/70 bg-white/65 px-6 py-4 shadow-sm">
              <span className="flex flex-col">
                <strong className="font-serif text-2xl text-pink-600">
                  24
                </strong>
                <small className="text-xs uppercase tracking-wide text-pink-500">
                  Weeks along
                </small>
              </span>
              <span className="h-12 w-px bg-pink-200" />
              <span className="flex flex-col">
                <strong className="font-serif text-2xl text-sky-600">16</strong>
                <small className="text-xs uppercase tracking-wide text-sky-500">
                  Weeks left
                </small>
              </span>
            </div>
            <a
              className="rounded-full bg-pink-500 px-8 py-4 font-bold text-white shadow-[0_10px_24px_rgb(236_85_155_/_28%)] transition hover:-translate-y-1 hover:bg-pink-600"
              href="#start"
            >
              Start Your Journey <span aria-hidden="true">-&gt;</span>
            </a>
          </div>
        </div>

        <div className="relative mx-auto flex min-h-[380px] sm:min-h-[480px] min-[900px]:min-h-[540px] w-full max-w-[650px] items-center justify-center">
          <div className="absolute size-[min(85vw,560px)] rounded-full border border-dashed border-pink-300/60" />
          <div className="absolute size-[min(70vw,470px)] rounded-full border border-sky-200/80" />
          <div className="relative h-[min(60vh,560px)] w-[min(75vw,450px)] overflow-hidden rounded-[3rem] border-[5px] border-white/90 bg-white/50 shadow-[0_24px_50px_rgb(91_56_110_/_18%)]">
            <img
              className="h-full w-full object-cover"
              src={PregnantMom}
              alt="Pregnant mother standing outdoors"
            />
          </div>
          <div className="absolute left-0 top-[16%] hidden min-[520px]:block">
            <AnimatedPing text="142 BPM Heartbeat" />
          </div>
          <div className="group absolute bottom-[14%] right-0 flex items-center gap-3 rounded-2xl bg-white/90 px-5 py-4 shadow-[0_14px_28px_rgb(93_45_92_/_12%)] backdrop-blur-sm">
            <FaBell className="text-xl text-sky-400 transition-transform group-hover:animate-wiggle" />
            <span className="flex flex-col">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-sky-400">
                Next checkup
              </span>
              <strong className="font-serif text-lg text-sky-800">
                Oct 5, 2026
              </strong>
            </span>
          </div>
          <FaHeart className="absolute right-[16%] top-[8%] animate-pulse text-2xl text-pink-400/70" />
        </div>
      </section>
    </>
  );
}
export default HeroDescription;
