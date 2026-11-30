import { useEffect, useState } from "react";
import MotherDashNav from "../../../Dash-Component/MotherDashNav";
import MotherWelcome from "../../../Dash-Component/MotherWelcome";
import BabyDevelopment from "./components/BabyDevelopment/BabyDevelopment";
import BodyChanges from "./components/BodyChanges/BodyChanges";
import api from "../../lib/axios";

type MotherOverview = {
  name: string;
  pregnancyWeek: number;
  daysIntoWeek: number;
  dueDate: string;
};

const getCheckupWeekKey = (date: Date) => {
  const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const daysSinceMonday = (monday.getDay() + 6) % 7;
  monday.setDate(monday.getDate() - daysSinceMonday);

  const year = monday.getFullYear();
  const month = String(monday.getMonth() + 1).padStart(2, "0");
  const day = String(monday.getDate()).padStart(2, "0");
  return `pregenat-checkup-done-${year}-${month}-${day}`;
};

function PregnancyStagePage() {
  const [mother, setMother] = useState<MotherOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isCheckupVisible, setIsCheckupVisible] = useState(false);

  useEffect(() => {
    const updateCheckupVisibility = () => {
      const key = getCheckupWeekKey(new Date());
      setIsCheckupVisible(window.localStorage.getItem(key) !== "done");
    };

    updateCheckupVisibility();
    const intervalId = window.setInterval(updateCheckupVisibility, 60_000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const fetchMother = async () => {
      try {
        const response = await api.get<MotherOverview>("/journey/mother");
        setMother(response.data);
      } catch (error) {
        console.error("Error fetching mother's pregnancy details:", error);
        setErrorMessage(
          "We couldn't load your pregnancy details. Please sign in and try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchMother();
  }, []);

  const today = new Date();
  const greeting =
    today.getHours() < 12
      ? "Good morning"
      : today.getHours() < 18
        ? "Good afternoon"
        : "Good evening";
  const trimester = mother
    ? mother.pregnancyWeek <= 13
      ? 1
      : mother.pregnancyWeek <= 27
        ? 2
        : 3
    : 1;

  const markCheckupDone = () => {
    window.localStorage.setItem(
      getCheckupWeekKey(new Date()),
      "done",
    );
    setIsCheckupVisible(false);
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)]">
      <MotherDashNav />
      <main className="px-4 py-8 sm:px-6 sm:py-10 lg:ml-[260px] lg:px-8">
        <div className="mx-auto max-w-5xl space-y-6">
          {isLoading ? (
            <p className="rounded-2xl bg-white/80 p-6 text-sm text-slate-600 shadow-sm">
              Loading your pregnancy details...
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
              <MotherWelcome
                name={mother.name}
                greeting={greeting}
                title={`Hey, ${mother.name}`}
              />
              <BabyDevelopment
                pregnancyWeek={mother.pregnancyWeek}
                daysIntoWeek={mother.daysIntoWeek}
                trimester={trimester}
                dueDate={mother.dueDate}
              />
              <BodyChanges pregnancyWeek={mother.pregnancyWeek} />
            </>
          ) : null}
        </div>
      </main>
      {mother && isCheckupVisible && (
        <aside
          className="fixed bottom-4 right-4 z-[60] w-[min(22rem,calc(100vw-2rem))] rounded-3xl border border-pink-100 bg-white/95 p-5 shadow-[0_18px_50px_rgba(91,63,111,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(91,63,111,0.22)] sm:bottom-6 sm:right-6"
          aria-labelledby="upcoming-checkup-title"
        >
          <div className="flex items-start gap-3">
            <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pink-50 text-pink-600">
              <svg
                className="size-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <rect x="3.5" y="5" width="17" height="16" rx="3" />
                <path d="M8 3v4M16 3v4M3.5 10h17" />
                <path d="m9 15 2 2 4-4" />
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-pink-500">
                Upcoming checkup
              </p>
              <h2
                className="mt-1 font-serif text-xl font-bold text-[#332b48]"
                id="upcoming-checkup-title"
              >
                Monday
              </h2>
              <p className="mt-1 text-sm font-semibold text-slate-500">
                8:00 AM
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[0.65rem] font-bold text-emerald-700">
              Weekly
            </span>
          </div>
          <button
            className="mt-4 flex min-h-11 w-full items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
            type="button"
            onClick={markCheckupDone}
          >
            Mark as done
          </button>
        </aside>
      )}
    </div>
  );
}

export default PregnancyStagePage;
