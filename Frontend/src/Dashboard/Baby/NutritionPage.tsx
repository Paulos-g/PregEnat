import { useEffect, useState } from "react";
import BabyDashNav from "../../../Dash-Component/BabyDashNav";
import api from "../../lib/axios";

type NutritionPlan = {
  title: string;
  meals: string[];
  mealTimes: string[];
  ingredients: string[];
  preparation: string;
  nutrition: string[];
  supplementGuidance: string;
  safetyNotes: string[];
};

type WeeklyNutrition = {
  babyName: string;
  ageInMonths: number;
  month: number;
  week: number;
  plan: NutritionPlan | null;
  disclaimer: string;
};

function NutritionPage() {
  const [nutrition, setNutrition] = useState<WeeklyNutrition | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchNutrition = async () => {
      try {
        const response = await api.get<WeeklyNutrition>(
          "/journey/child/nutrition",
        );
        setNutrition(response.data);
      } catch (error) {
        console.error("Error fetching baby's weekly nutrition:", error);
        setErrorMessage(
          "We couldn't load your baby's nutrition plan. Please sign in and try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchNutrition();
  }, []);

  return (
    <>
      <BabyDashNav />
      <main className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)] px-4 py-8 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-5xl">
          <header className="mb-8 rounded-[28px] border border-white/80 bg-white/75 p-6 shadow-[0_16px_50px_rgba(91,63,111,0.08)] backdrop-blur sm:p-8">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#d34b87]">
              Baby dashboard
            </p>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#332b48] sm:text-4xl">
              Weekly nutrition
            </h1>
            <p className="mt-2 text-sm leading-6 text-[#827b91]">
              One nutrition plan for your baby&apos;s current week.
            </p>
          </header>

          {isLoading ? (
            <p className="rounded-2xl bg-white p-6 text-sm text-slate-500">
              Loading this week&apos;s nutrition plan...
            </p>
          ) : errorMessage ? (
            <p
              role="alert"
              className="rounded-2xl border border-rose-100 bg-white p-6 text-sm text-rose-700"
            >
              {errorMessage}
            </p>
          ) : nutrition && !nutrition.plan ? (
            <p className="rounded-2xl border border-pink-100 bg-white p-6 text-sm leading-6 text-slate-600">
              There is no nutrition plan available for {nutrition.babyName}
              &apos;s current age yet.
            </p>
          ) : nutrition?.plan ? (
            <article className="overflow-hidden rounded-[26px] border border-pink-100 bg-white/90 shadow-[0_12px_35px_rgba(238,67,137,0.08)]">
              <header className="border-b border-pink-50 bg-gradient-to-r from-pink-50/80 to-sky-50/80 px-6 py-6 sm:px-8">
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#d34b87]">
                  Month {nutrition.month} · Week {nutrition.week}
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#332b48] sm:text-3xl">
                  {nutrition.plan.title}
                </h2>
                <p className="mt-2 text-sm text-[#827b91]">
                  For {nutrition.babyName}
                </p>
              </header>

              <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
                <section className="rounded-2xl bg-pink-50/70 p-5">
                  <h3 className="mb-3 font-bold text-[#5b3850]">Meals</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    {nutrition.plan.meals.map((meal) => (
                      <li key={meal}>{meal}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-sky-50/70 p-5">
                  <h3 className="mb-3 font-bold text-[#3d5364]">Meal times</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    {nutrition.plan.mealTimes.map((time) => (
                      <li key={time}>{time}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-violet-50/70 p-5">
                  <h3 className="mb-3 font-bold text-[#504467]">Ingredients</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    {nutrition.plan.ingredients.map((ingredient) => (
                      <li key={ingredient}>{ingredient}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl bg-amber-50/70 p-5">
                  <h3 className="mb-3 font-bold text-[#675534]">Nutrition</h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    {nutrition.plan.nutrition.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-slate-100 p-5 sm:col-span-2">
                  <h3 className="mb-2 font-bold text-[#4a3b52]">Preparation</h3>
                  <p className="text-sm leading-6 text-slate-600">
                    {nutrition.plan.preparation}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-100 p-5 sm:col-span-2">
                  <h3 className="mb-2 font-bold text-[#4a3b52]">
                    Supplement guidance
                  </h3>
                  <p className="text-sm leading-6 text-slate-600">
                    {nutrition.plan.supplementGuidance}
                  </p>
                </section>

                <section className="rounded-2xl border border-slate-100 p-5 sm:col-span-2">
                  <h3 className="mb-3 font-bold text-[#4a3b52]">
                    Safety notes
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
                    {nutrition.plan.safetyNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </section>

                <p className="text-xs leading-5 text-slate-500 sm:col-span-2">
                  {nutrition.disclaimer}
                </p>
              </div>
            </article>
          ) : null}
        </div>
      </main>
    </>
  );
}

export default NutritionPage;
