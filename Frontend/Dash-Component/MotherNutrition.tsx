import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import api from "../src/lib/axios";

type WeeklyGuide = {
  week: number;
  trimester: number;
  babyDevelopment: string;
  weeklyFocus: string;
  priorityNutrients: string[];
  sampleMeal: string;
  recommendedFoods: string[];
  foodsToLimitOrAvoid: string[];
  hydration: string;
  supplementReminders: string[];
  tip: string;
};

type MotherNutritionResponse = {
  motherWeek: number;
  weeklyGuide: WeeklyGuide;
};

function MotherNutrition() {
  const [nutrition, setNutrition] = useState<MotherNutritionResponse | null>(
    null,
  );
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        const response = await api.get<MotherNutritionResponse>(
          "/journey/mother/nutrition",
        );
        setNutrition(response.data);
      } catch (error) {
        console.error("Error fetching mother's weekly nutrition:", error);
        setErrorMessage(
          "We couldn't load your weekly nutrition guide. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchNutrition();
  }, []);

  return (
    <section
      id="nutrition"
      aria-labelledby="mother-nutrition-title"
      className="scroll-mt-24 py-8"
    >
      <header className="mb-6 max-w-3xl">
        <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">
          Nutrition & supplements
        </p>
        <h2
          id="mother-nutrition-title"
          className="font-serif text-3xl font-bold tracking-tight text-[#332b48] sm:text-4xl"
        >
          Nourishment for you and baby
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">
          A weekly guide matched to your pregnancy dates, with food ideas and
          gentle reminders for you and your baby.
        </p>
      </header>

      <div
        aria-busy={isLoading}
        className={`transition-opacity duration-500 ease-out ${
          isLoading ? "opacity-70" : "opacity-100"
        }`}
      >
        {isLoading ? (
          <article
            aria-label="Loading weekly pregnancy nutrition"
            className="rounded-[28px] border border-white/90 bg-white/90 p-6 shadow-[0_18px_55px_rgba(91,63,111,0.09)] sm:p-8"
          >
            <Skeleton width={150} height={14} className="mb-3" />
            <Skeleton width="58%" height={32} className="mb-3" />
            <Skeleton width="78%" height={16} className="mb-8" />
            <div className="grid gap-5 md:grid-cols-2">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-100 p-5"
                >
                  <Skeleton width="42%" height={18} className="mb-4" />
                  <Skeleton count={3} height={14} className="mb-2" />
                </div>
              ))}
            </div>
          </article>
        ) : errorMessage ? (
          <p
            role="alert"
            className="rounded-2xl border border-rose-100 bg-white/90 p-6 text-sm leading-6 text-rose-700 shadow-sm"
          >
            {errorMessage}
          </p>
        ) : nutrition ? (
          <article
            key={nutrition.motherWeek}
            className="group overflow-hidden rounded-[28px] border border-white/90 bg-white/90 shadow-[0_18px_55px_rgba(91,63,111,0.09)] transition-all duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(91,63,111,0.14)]"
          >
            <header className="relative overflow-hidden border-b border-pink-100/70 bg-gradient-to-br from-[#fff0f7] via-white to-[#eff8ff] px-6 py-7 sm:px-9 sm:py-8">
              <div className="pointer-events-none absolute -right-10 -top-20 size-56 rounded-full bg-gradient-to-br from-pink-200/30 to-sky-200/40 blur-2xl transition-transform duration-700 group-hover:scale-110" />
              <div className="relative">
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#c4477d] shadow-sm">
                  Pregnancy week {nutrition.motherWeek}
                  <span className="text-pink-200">/</span>
                  Trimester {nutrition.weeklyGuide.trimester}
                </p>
                <h3 className="font-serif text-2xl font-bold tracking-tight text-[#332b48] sm:text-3xl">
                  {nutrition.weeklyGuide.weeklyFocus}
                </h3>
                <p className="mt-3 max-w-3xl text-sm leading-6 text-[#827b91]">
                  {nutrition.weeklyGuide.babyDevelopment}
                </p>
              </div>
            </header>

            <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-8">
              <NutritionList
                title="Priority nutrients"
                items={nutrition.weeklyGuide.priorityNutrients}
              />
              <NutritionList
                title="Recommended foods"
                items={nutrition.weeklyGuide.recommendedFoods}
              />
              <NutritionList
                title="Foods to limit or avoid"
                items={nutrition.weeklyGuide.foodsToLimitOrAvoid}
              />
              <NutritionList
                title="Supplement reminders"
                items={nutrition.weeklyGuide.supplementReminders}
              />
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5 transition-colors duration-300 hover:bg-emerald-50">
                <h4 className="text-sm font-bold uppercase tracking-wide text-emerald-700">
                  Sample meal
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {nutrition.weeklyGuide.sampleMeal}
                </p>
              </div>
              <div className="rounded-2xl border border-sky-100 bg-sky-50/70 p-5 transition-colors duration-300 hover:bg-sky-50">
                <h4 className="text-sm font-bold uppercase tracking-wide text-sky-700">
                  Hydration
                </h4>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {nutrition.weeklyGuide.hydration}
                </p>
              </div>
              <p className="rounded-2xl border border-pink-100 bg-pink-50/70 p-5 text-sm leading-6 text-[#8c5777] transition-colors duration-300 hover:bg-pink-50 sm:col-span-2">
                <strong className="text-[#c4477d]">This week&apos;s tip: </strong>
                {nutrition.weeklyGuide.tip}
              </p>
            </div>
          </article>
        ) : null}
      </div>

      <p className="mt-5 text-xs leading-5 text-slate-500">
        This guide is educational and does not replace advice from your
        healthcare provider.
      </p>
    </section>
  );
}

function NutritionList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-100 hover:shadow-sm">
      <h4 className="text-sm font-bold uppercase tracking-wide text-[#c4477d]">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-2 text-sm leading-5 text-slate-600"
          >
            <span
              aria-hidden="true"
              className="mt-2 size-1.5 shrink-0 rounded-full bg-pink-400"
            />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MotherNutrition;
