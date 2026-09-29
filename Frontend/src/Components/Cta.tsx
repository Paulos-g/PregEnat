import { FaBell } from "react-icons/fa";
import PregnantMom2 from "../assets/PregnantMom2.jpg";
import Header from "./Header";

function Cta() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(circle_at_12%_30%,rgb(255_225_240/70%),transparent_38%),radial-gradient(circle_at_88%_24%,rgb(207_239_255/72%),transparent_42%),linear-gradient(135deg,rgb(255_247_251),rgb(243_248_255)_55%,rgb(255_255_255))] px-6 pb-24 pt-28 min-[900px]:px-10 min-[1100px]:pb-28 min-[1100px]:pt-32">
      <div className="relative z-1 mx-auto grid w-full max-w-375 items-center gap-14 min-[900px]:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div data-aos="fade-right" data-aos-duration="1000">
            <Header
              eyebrow="About PregEnat"
              firstLine="Built with"
              accentLine="love & science"
              lastLine="for mothers."
            />
            <p className="mt-7 sm:mt-9 max-w-162.5 text-base sm:text-lg leading-7 sm:leading-8 text-pink-600/85">
              PregEnat was created by healthcare professionals and mothers who
              believe every pregnancy deserves personalized, compassionate
              support. Whether you&apos;re expecting a girl, a boy, or twins -
              our guidance is tailored for you.
            </p>
            <div className="mt-8 sm:mt-10 grid max-w-162.5 grid-cols-3 gap-3 sm:gap-5 text-center text-pink-500">
              <span>
                <strong className="block font-serif text-2xl sm:text-3xl md:text-4xl text-pink-600">
                  50K+
                </strong>
                <small className="text-xs sm:text-sm font-medium">
                  Mothers Supported
                </small>
              </span>
              <span>
                <strong className="block font-serif text-2xl sm:text-3xl md:text-4xl text-pink-600">
                  40
                </strong>
                <small className="text-xs sm:text-sm font-medium">
                  Weeks of Guidance
                </small>
              </span>
              <span>
                <strong className="block font-serif text-2xl sm:text-3xl md:text-4xl text-pink-600">
                  12mo
                </strong>
                <small className="text-xs sm:text-sm font-medium">
                  Post-Birth Care
                </small>
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-175">
          <div className="overflow-hidden rounded-[2rem] sm:rounded-[3rem] border-4 border-white/90 bg-white/50 shadow-[0_24px_50px_rgb(91_56_110/18%)]">
            <div
              className="relative mx-auto w-full max-w-175"
              data-aos="fade-left"
              data-aos-duration="1000"
            >
              <img
                className="aspect-[1.45] w-full object-cover"
                src={PregnantMom2}
                alt="Pregnant mother resting at home"
              />
            </div>
            <div className="relative sm:absolute sm:-bottom-8 sm:-left-4 mt-4 sm:mt-0 max-w-full sm:max-w-66.25 rounded-2xl bg-white/95 p-4 sm:p-5 shadow-[0_18px_32px_rgb(93_45_92/16%)] backdrop-blur-sm min-[600px]:-left-8">
              <FaBell className="mb-2 text-xl text-pink-500" />
              <strong className="block text-sm uppercase tracking-[0.08em] text-pink-600">
                Nutrition alert
              </strong>
              <p className="mt-2 sm:mt-3 text-sm leading-6 text-pink-600">
                Week 24: Increase iron intake. Try spinach, lentils &amp; lean
                meats today.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Cta;
