import { useEffect } from "react";
import { FaBell } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import MotherDashNav from "../../../Dash-Component/MotherDashNav";
import MotherWelcome from "../../../Dash-Component/MotherWelcome";
import MotherCountdown from "../../../Dash-Component/MotherCountdown";
import {
  BabyDevelopmentCard,
  NutritionSummaryCard,
  UpcomingCheckupsCard,
} from "../../../Dash-Component/MotherSummaryCards";
import QuickActions from "../../../Dash-Component/QuickActions";

const motherOverviewData = {
  name: "Sarah",
  greeting: "Good afternoon",
  pregnancyWeek: 24,
  trimester: 2,
  dueDate: "February 12, 2027",
  remainingDays: 86,
  progress: 60,
};

function MotherPage() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
    });
  }, []);

  useEffect(() => {
    if (location.hash !== "#appointments") return;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById("appointments")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)]">
      <MotherDashNav />

      <main className="px-4 py-6 sm:px-6 sm:py-8 lg:ml-[260px] lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between lg:justify-end">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-pink-500 lg:hidden">
              Mother overview
            </p>
            <button
              type="button"
              aria-label="Notifications"
              className="hidden size-11 place-items-center rounded-full border border-pink-100 bg-white text-slate-500 shadow-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:text-pink-500 lg:grid"
            >
              <FaBell aria-hidden="true" />
            </button>
          </div>

          <MotherWelcome
            name={motherOverviewData.name}
            greeting={motherOverviewData.greeting}
          >
            <div
              className="hidden size-24 shrink-0 place-items-center rounded-[28px] border border-pink-100 bg-white/80 text-5xl shadow-[0_12px_32px_rgba(238,67,137,0.10)] transition-all duration-700! ease-out! hover:-translate-y-1! hover:scale-105! hover:shadow-[0_18px_40px_rgba(238,67,137,0.14)] sm:grid"
              role="img"
              aria-label="Pregnancy"
            >
              🌸
            </div>
          </MotherWelcome>

          <div className="mt-6 grid gap-5 md:grid-cols-2 ">
            <MotherCountdown
              week={motherOverviewData.pregnancyWeek}
              trimester={motherOverviewData.trimester}
              dueDate={motherOverviewData.dueDate}
              remainingDays={motherOverviewData.remainingDays}
              progress={motherOverviewData.progress}
            />
            <BabyDevelopmentCard />
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <NutritionSummaryCard />
            <UpcomingCheckupsCard />
          </div>

          <div className="mt-8 pb-10">
            <QuickActions />
          </div>
        </div>
      </main>
    </div>
  );
}

export default MotherPage;
