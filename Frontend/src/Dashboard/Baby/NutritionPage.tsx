import { useEffect, useState } from "react";
import BabyDashNav from "../../../Dash-Component/BabyDashNav";
import api from "../../lib/axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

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
      <main className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,rgba(255,221,237,0.72),transparent_36%),radial-gradient(ellipse_at_top_right,rgba(211,237,255,0.72),transparent_34%),linear-gradient(180deg,#fffafd_0%,#f7f9ff_100%)] px-4 py-8 sm:px-6 sm:py-12 lg:py-14">
        <div className="mx-auto max-w-5xl">
          <header className="relative mb-8 overflow-hidden rounded-[30px] border border-white/80 bg-white/75 p-6 shadow-[0_20px_60px_rgba(91,63,111,0.10)] backdrop-blur-xl sm:p-9">
            <div className="pointer-events-none absolute -right-12 -top-20 size-56 rounded-full bg-gradient-to-br from-pink-100/70 to-sky-100/60 blur-2xl" />
            <div className="relative">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50/80 px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.18em] text-[#c4477d]">
                <span className="size-1.5 rounded-full bg-[#e85a99]" />
                Baby dashboard
              </p>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-[#332b48] sm:text-4xl">
                A little nourishment,{" "}
                <span className="text-[#d34b87]">every week</span>
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#827b91] sm:text-base">
                One nutrition plan for your baby&apos;s current week.
              </p>
            </div>
          </header>

          {isLoading ? (
            <article
              className="overflow-hidden rounded-[28px] border border-white/90 bg-white/90 shadow-[0_18px_55px_rgba(91,63,111,0.09)]"
              aria-label="Loading weekly nutrition plan"
              aria-busy="true"
            >
              <div className="border-b border-pink-50 bg-gradient-to-r from-pink-50/90 via-white to-sky-50/90 px-6 py-7 sm:px-9">
                <Skeleton width={150} height={14} className="mb-3" />
                <Skeleton width="68%" height={34} className="mb-2" />
                <Skeleton width={180} height={14} />
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-2 sm:gap-5 sm:p-8">
                {[0, 1, 2, 3].map((card) => (
                  <div
                    key={card}
                    className="rounded-2xl border border-slate-100 bg-gradient-to-br from-white to-[#fcfaff] p-5"
                  >
                    <Skeleton width="42%" height={18} className="mb-4" />
                    <Skeleton count={3} height={13} className="mb-2" />
                  </div>
                ))}
                {[0, 1, 2].map((section) => (
                  <div
                    key={section}
                    className="rounded-2xl border border-slate-100 bg-white p-5 sm:col-span-2"
                  >
                    <Skeleton width="34%" height={18} className="mb-4" />
                    <Skeleton
                      count={section === 2 ? 3 : 2}
                      height={13}
                      className="mb-2"
                    />
                  </div>
                ))}
              </div>
            </article>
          ) : errorMessage ? (
            <p
              role="alert"
              className="rounded-2xl border border-rose-100 bg-white/90 p-6 text-sm leading-6 text-rose-700 shadow-[0_12px_35px_rgba(91,63,111,0.06)]"
            >
              {errorMessage}
            </p>
          ) : nutrition && !nutrition.plan ? (
            <p className="rounded-2xl border border-pink-100 bg-white/90 p-6 text-sm leading-6 text-slate-600 shadow-[0_12px_35px_rgba(91,63,111,0.06)]">
              There is no nutrition plan available for {nutrition.babyName}
              &apos;s current age yet.
            </p>
          ) : nutrition?.plan ? (
            <article className="overflow-hidden rounded-[28px] border border-white/90 bg-white/90 shadow-[0_18px_55px_rgba(91,63,111,0.09)] backdrop-blur">
              <header className="relative overflow-hidden border-b border-pink-100/70 bg-gradient-to-br from-[#fff0f7] via-white to-[#eff8ff] px-6 py-7 sm:px-9 sm:py-8">
                <div className="pointer-events-none absolute -right-10 -top-20 size-56 rounded-full bg-gradient-to-br from-pink-200/30 to-sky-200/40 blur-2xl" />
                <div className="relative">
                  <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/75 px-3 py-1.5 text-[0.65rem] font-extrabold uppercase tracking-[0.16em] text-[#c4477d] shadow-sm">
                    <span className="size-1.5 rounded-full bg-[#e85a99]" />
                    Month {nutrition.month}{" "}
                    <span className="text-pink-200">/</span> Week{" "}
                    {nutrition.week}
                  </p>
                  <h2 className="font-serif text-2xl font-bold text-[#332b48] sm:text-3xl">
                    {nutrition.plan.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#827b91]">
                    For {nutrition.babyName}
                  </p>
                </div>
              </header>

              <div className="grid gap-4 p-5 sm:grid-cols-2 sm:gap-5 sm:p-8">
                <section className="rounded-2xl border border-pink-100/80 bg-gradient-to-br from-pink-50/80 to-white p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-[#5b3850]">
                    <span className="size-2 rounded-full bg-[#e85a99]" />
                    Meals
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#e78ab1]">
                    {nutrition.plan.meals.map((meal) => (
                      <li key={meal}>{meal}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-sky-100/80 bg-gradient-to-br from-sky-50/80 to-white p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-[#3d5364]">
                    <span className="size-2 rounded-full bg-[#69add1]" />
                    Meal times
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#83bfdd]">
                    {nutrition.plan.mealTimes.map((time) => (
                      <li key={time}>{time}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-violet-100/80 bg-gradient-to-br from-violet-50/80 to-white p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-[#504467]">
                    <span className="size-2 rounded-full bg-[#9a85c8]" />
                    Ingredients
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#ac9bd0]">
                    {nutrition.plan.ingredients.map((ingredient) => (
                      <li key={ingredient}>{ingredient}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-amber-100/80 bg-gradient-to-br from-amber-50/80 to-white p-5 sm:p-6">
                  <h3 className="mb-3 flex items-center gap-2 font-bold text-[#675534]">
                    <span className="size-2 rounded-full bg-[#d5a74a]" />
                    Nutrition
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#d9b866]">
                    {nutrition.plan.nutrition.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>

                <section className="rounded-2xl border border-[#eee9f2] bg-white p-5 shadow-[0_4px_18px_rgba(91,63,111,0.035)] sm:col-span-2 sm:p-6">
                  <h3 className="mb-2 font-bold text-[#4a3b52]">Preparation</h3>
                  <p className="text-sm leading-7 text-slate-600">
                    {nutrition.plan.preparation}
                  </p>
                </section>

                <section className="rounded-2xl border border-[#eee9f2] bg-white p-5 shadow-[0_4px_18px_rgba(91,63,111,0.035)] sm:col-span-2 sm:p-6">
                  <h3 className="mb-2 font-bold text-[#4a3b52]">
                    Supplement guidance
                  </h3>
                  <p className="text-sm leading-7 text-slate-600">
                    {nutrition.plan.supplementGuidance}
                  </p>
                </section>

                <section className="rounded-2xl border border-[#eee9f2] bg-white p-5 shadow-[0_4px_18px_rgba(91,63,111,0.035)] sm:col-span-2 sm:p-6">
                  <h3 className="mb-3 font-bold text-[#4a3b52]">
                    Safety notes
                  </h3>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600 marker:text-[#d887a8]">
                    {nutrition.plan.safetyNotes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                </section>

                <p className="border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500 sm:col-span-2">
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
