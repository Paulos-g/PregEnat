import { useEffect, useState } from "react";
import { FaBell } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import api from "../../lib/axios";
import MotherDashNav from "../../../Dash-Component/MotherDashNav";
import MotherWelcome from "../../../Dash-Component/MotherWelcome";
import MotherCountdown from "../../../Dash-Component/MotherCountdown";
import {
  BabyDevelopmentCard,
  NutritionSummaryCard,
  UpcomingCheckupsCard,
} from "../../../Dash-Component/MotherSummaryCards";
import QuickActions from "../../../Dash-Component/QuickActions";

type MotherOverview = {
  name: string;
  pregnancyWeek: number;
  dueDate: string;
};

function MotherPage() {
  const location = useLocation();
  const [mother, setMother] = useState<MotherOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchMother = async () => {
      try {
        const response = await api.get<MotherOverview>("/journey/mother");
        setMother(response.data);
      } catch (error) {
        console.error("Error fetching mother's profile:", error);
        setErrorMessage(
          "We couldn't load your pregnancy information. Please sign in and try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMother();
  }, []);

  useEffect(() => {
    AOS.init({
      duration: 900,
      easing: "ease-out-cubic",
      once: true,
      offset: 40,
    });
  }, []);

  useEffect(() => {
    if (location.hash !== "#appointments" || isLoading) return;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById("appointments")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, isLoading]);

  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? "Good morning"
      : today.getHours() < 18
        ? "Good afternoon"
        : "Good evening";
  const dueDate = mother ? new Date(mother.dueDate) : null;
  const dueDateLabel =
    dueDate && !Number.isNaN(dueDate.getTime())
      ? dueDate.toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })
      : "";
  const todayUtc = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const dueDateUtc = dueDate
    ? Date.UTC(
        dueDate.getUTCFullYear(),
        dueDate.getUTCMonth(),
        dueDate.getUTCDate(),
      )
    : todayUtc;
  const remainingDays = Math.max(
    0,
    Math.ceil((dueDateUtc - todayUtc) / (24 * 60 * 60 * 1000)),
  );
  const trimester = mother
    ? mother.pregnancyWeek <= 13
      ? 1
      : mother.pregnancyWeek <= 27
        ? 2
        : 3
    : 1;
  const progress = mother
    ? Math.min(Math.round((mother.pregnancyWeek / 40) * 100), 100)
    : 0;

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

          {isLoading ? (
            <p className="rounded-2xl bg-white/80 p-6 text-sm text-slate-600 shadow-sm">
              Loading your pregnancy information...
            </p>
          ) : errorMessage ? (
            <p
              role="alert"
              className="rounded-2xl border border-rose-100 bg-white/90 p-6 text-sm text-rose-700 shadow-sm"
            >
              {errorMessage}
            </p>
          ) : mother ? (
            <>
              <MotherWelcome name={mother.name} greeting={greeting}>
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
                  week={mother.pregnancyWeek}
                  trimester={trimester}
                  dueDate={dueDateLabel}
                  remainingDays={remainingDays}
                  progress={progress}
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
            </>
          ) : null}
        </div>
      </main>
    </div>
  );
}

export default MotherPage;
