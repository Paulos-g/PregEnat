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

function PregnancyStagePage() {
  const [mother, setMother] = useState<MotherOverview | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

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
    </div>
  );
}

export default PregnancyStagePage;
