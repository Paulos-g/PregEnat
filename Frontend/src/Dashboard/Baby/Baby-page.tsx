import { useEffect, useState, type FormEvent } from "react";
import {
  FaBaby,
  FaCalendarAlt,
  FaChartLine,
  FaHistory,
  FaPlus,
  FaRulerVertical,
  FaTimes,
  FaWeight,
} from "react-icons/fa";
import BabyDashNav from "../../../Dash-Component/BabyDashNav";
import BabyProgressRing from "../../../Dash-Component/BabyProgressRing";
import Profile from "../../Components/Profile";
import api from "../../lib/axios";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

type GrowthRecord = {
  weight: number;
  height: number;
  recordedAt: string;
};

type Child = {
  name: string;
  sex: string;
  month: string;
  weight: number;
  height: number;
  growthRecords?: GrowthRecord[];
};

type DashboardDialog = "record" | "history" | null;

function formatAge(dateOfBirth: string) {
  const dob = new Date(dateOfBirth);
  if (Number.isNaN(dob.getTime())) return "Growing every day";

  const now = new Date();
  let months =
    (now.getFullYear() - dob.getFullYear()) * 12 +
    now.getMonth() -
    dob.getMonth();
  if (now.getDate() < dob.getDate()) months -= 1;
  months = Math.max(months, 0);

  if (months < 1) return "Under 1 month";
  if (months < 12) return `${months} ${months === 1 ? "month" : "months"} old`;

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;
  return remainingMonths
    ? `${years} ${years === 1 ? "year" : "years"}, ${remainingMonths} ${
        remainingMonths === 1 ? "month" : "months"
      } old`
    : `${years} ${years === 1 ? "year" : "years"} old`;
}

function BabyDashboard() {
  const [child, setChild] = useState<Child | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [dialog, setDialog] = useState<DashboardDialog>(null);
  const [weightInput, setWeightInput] = useState("");
  const [heightInput, setHeightInput] = useState("");
  const [isSaving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const fetchChild = async () => {
      try {
        const res = await api.get<Child>("/auth/child");
        setChild({
          ...res.data,
          growthRecords: res.data.growthRecords ?? [],
        });
      } catch (error) {
        console.error("Error fetching child:", error);
        setLoadError(
          "We couldn't load your baby's information. Please try again.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchChild();
  }, []);

  const openRecordDialog = () => {
    setWeightInput(String(child?.weight ?? ""));
    setHeightInput(String(child?.height ?? ""));
    setFormError("");
    setDialog("record");
  };

  const handleRecordGrowth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setFormError("");

    try {
      const response = await api.post<
        Pick<Child, "weight" | "height" | "growthRecords">
      >("/journey/child/growth", {
        weight: Number(weightInput),
        height: Number(heightInput),
      });

      setChild((current) =>
        current
          ? {
              ...current,
              weight: response.data.weight,
              height: response.data.height,
              growthRecords: response.data.growthRecords ?? [],
            }
          : current,
      );
      setDialog(null);
    } catch (error) {
      console.error("Error saving baby growth:", error);
      setFormError("We couldn't save this measurement. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (isLoading) {
    return (
      <>
        <BabyDashNav />
        <main
          className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8"
          aria-label="Loading baby dashboard"
          aria-busy="true"
        >
          <div className="mb-8">
            <Profile />
          </div>
          <div className="mb-6 space-y-3">
            <Skeleton width={150} />
            <Skeleton containerClassName="block" width="60%" height={34} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Skeleton height={210} borderRadius={24} />
            <Skeleton height={210} borderRadius={24} />
          </div>
        </main>
      </>
    );
  }

  if (!child) {
    return (
      <>
        <BabyDashNav />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div
            role="alert"
            className="rounded-3xl border border-rose-100 bg-white p-8 text-center shadow-sm"
          >
            <FaBaby className="mx-auto mb-4 text-3xl text-pink-400" />
            <h1 className="text-xl font-bold text-slate-800">
              Baby information unavailable
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              {loadError || "Please sign in and try again."}
            </p>
          </div>
        </main>
      </>
    );
  }

  const ageInMonths = (() => {
    const dob = new Date(child.month);
    if (Number.isNaN(dob.getTime())) return 0;
    const now = new Date();
    let months =
      (now.getFullYear() - dob.getFullYear()) * 12 +
      now.getMonth() -
      dob.getMonth();
    if (now.getDate() < dob.getDate()) months -= 1;
    return Math.max(months, 0);
  })();

  const greeting =
    new Date().getHours() < 12
      ? "Good morning"
      : new Date().getHours() < 18
        ? "Good afternoon"
        : "Good evening";

  const growthRecords =
    (child.growthRecords ?? []).length > 0
      ? [...(child.growthRecords ?? [])].sort(
          (a, b) =>
            new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime(),
        )
      : [{ weight: child.weight, height: child.height, recordedAt: "" }];

  return (
    <>
      <BabyDashNav />

      <main className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)] px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8">
            <Profile />
          </div>

          <section className="mb-8 flex flex-col gap-6 rounded-[28px] border border-white/80 bg-white/75 p-6 shadow-[0_16px_50px_rgba(91,63,111,0.08)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[#d34b87]">
                {greeting}, little one&apos;s grown so much
              </p>
              <h1 className="font-serif text-3xl font-bold tracking-tight text-[#332b48] sm:text-4xl">
                {child.name}&apos;s growth
              </h1>
              <p className="mt-2 text-sm font-medium text-[#827b91]">
                {formatAge(child.month)} <span className="px-1">·</span> A
                lovely day to celebrate every little milestone.
              </p>
            </div>
            <div className="flex size-20 shrink-0 items-center justify-center self-start rounded-[26px] bg-gradient-to-br from-pink-100 to-sky-100 text-4xl shadow-inner sm:size-24 sm:self-auto">
              <span role="img" aria-label="Baby">
                👶
              </span>
            </div>
          </section>

          <section aria-labelledby="growth-heading">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.18em] text-[#d34b87]">
                  Growing beautifully
                </p>
                <h2
                  id="growth-heading"
                  className="font-serif text-2xl font-bold text-[#332b48] sm:text-3xl"
                >
                  Your baby&apos;s growth
                </h2>
              </div>
              <p className="text-sm text-[#827b91]">
                Keep track of the little changes over time.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <article className="group relative overflow-hidden rounded-[26px] border border-pink-100 bg-white p-6 shadow-[0_12px_35px_rgba(238,67,137,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(238,67,137,0.13)] sm:p-7">
                <div className="absolute -right-8 -top-10 size-36 rounded-full bg-pink-50 transition-transform duration-500 group-hover:scale-125" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 place-items-center rounded-2xl bg-pink-100 text-[#d94e8b]">
                        <FaWeight aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#4a3b52]">
                          Weight
                        </p>
                        <p className="text-xs text-[#a49aaa]">
                          Current measurement
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-[#c45b8b]">
                      kg
                    </span>
                  </div>
                  <p className="font-serif text-5xl font-bold tracking-tight text-[#332b48]">
                    {child.weight}
                    <span className="ml-2 text-base font-semibold text-[#9e91a4]">
                      kg
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={openRecordDialog}
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#fff1f7] px-4 text-sm font-bold text-[#bd407b] transition hover:bg-[#ffe4f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94e8b]"
                  >
                    <FaPlus aria-hidden="true" className="text-xs" />
                    Record growth
                  </button>
                </div>
              </article>

              <article className="group relative overflow-hidden rounded-[26px] border border-sky-100 bg-white p-6 shadow-[0_12px_35px_rgba(79,156,204,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(79,156,204,0.13)] sm:p-7">
                <div className="absolute -right-8 -top-10 size-36 rounded-full bg-sky-50 transition-transform duration-500 group-hover:scale-125" />
                <div className="relative">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 place-items-center rounded-2xl bg-sky-100 text-[#4d91b6]">
                        <FaRulerVertical aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#4a3b52]">
                          Length
                        </p>
                        <p className="text-xs text-[#a49aaa]">
                          Current measurement
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#4d91b6]">
                      cm
                    </span>
                  </div>
                  <p className="font-serif text-5xl font-bold tracking-tight text-[#332b48]">
                    {child.height}
                    <span className="ml-2 text-base font-semibold text-[#9e91a4]">
                      cm
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setDialog("history")}
                    className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#eff9ff] px-4 text-sm font-bold text-[#367fa5] transition hover:bg-[#e0f3ff] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4d91b6]"
                  >
                    <FaHistory aria-hidden="true" className="text-xs" />
                    View history
                  </button>
                </div>
              </article>
            </div>
          </section>

          <section
            id="growth"
            className="mt-8 scroll-mt-24 overflow-hidden rounded-[26px] border border-pink-100 bg-white/85 shadow-[0_12px_35px_rgba(238,67,137,0.08)]"
          >
            <div className="border-b border-pink-50 px-6 py-5 sm:px-8">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-violet-50 text-violet-500">
                  <FaChartLine aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-bold text-[#332b48]">
                    Little milestones
                  </h2>
                  <p className="text-xs text-[#948a9d]">
                    A cheerful look at {child.name}&apos;s first year
                  </p>
                </div>
              </div>
            </div>
            <BabyProgressRing
              name={child.name}
              ageInMonths={ageInMonths}
              sex={child.sex}
            />
          </section>
        </div>
      </main>

      {dialog && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-[#24182e]/45 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="growth-dialog-title"
            className="my-auto w-full max-w-lg rounded-[26px] bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#d34b87]">
                  {child.name}&apos;s growth
                </p>
                <h2
                  id="growth-dialog-title"
                  className="font-serif text-2xl font-bold text-[#332b48]"
                >
                  {dialog === "record"
                    ? "Record a measurement"
                    : "Growth history"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDialog(null)}
                aria-label="Close dialog"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-slate-50 text-slate-500 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d94e8b]"
              >
                <FaTimes aria-hidden="true" />
              </button>
            </div>

            {dialog === "record" ? (
              <form onSubmit={handleRecordGrowth} className="space-y-5">
                <p className="text-sm leading-6 text-slate-500">
                  Add today&apos;s measurements to update the dashboard and keep
                  a record of {child.name}&apos;s growth.
                </p>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Weight (kg)
                  </span>
                  <span className="relative block">
                    <FaWeight
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-pink-400"
                      aria-hidden="true"
                    />
                    <input
                      autoFocus
                      type="number"
                      min="0.1"
                      step="0.1"
                      required
                      value={weightInput}
                      onChange={(event) => setWeightInput(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-pink-300 focus:ring-4 focus:ring-pink-100"
                    />
                  </span>
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-slate-700">
                    Length (cm)
                  </span>
                  <span className="relative block">
                    <FaRulerVertical
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-500"
                      aria-hidden="true"
                    />
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      required
                      value={heightInput}
                      onChange={(event) => setHeightInput(event.target.value)}
                      className="w-full rounded-xl border border-slate-200 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                    />
                  </span>
                </label>
                {formError && (
                  <p role="alert" className="text-sm font-medium text-rose-600">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={isSaving}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#e85a99] to-[#c94a8b] px-5 text-sm font-bold text-white shadow-lg shadow-pink-200 transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
                >
                  <FaPlus aria-hidden="true" />
                  {isSaving ? "Saving measurement..." : "Save measurement"}
                </button>
              </form>
            ) : (
              <div>
                <p className="mb-5 text-sm leading-6 text-slate-500">
                  Every entry is a little snapshot of how {child.name} is
                  growing.
                </p>
                <ol className="max-h-[50vh] space-y-3 overflow-y-auto pr-1">
                  {growthRecords.map((record, index) => (
                    <li
                      key={`${record.recordedAt}-${index}`}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-[#d34b87] shadow-sm">
                          <FaCalendarAlt aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-slate-700">
                            {record.recordedAt
                              ? new Date(record.recordedAt).toLocaleDateString(
                                  undefined,
                                  {
                                    year: "numeric",
                                    month: "short",
                                    day: "numeric",
                                  },
                                )
                              : "Starting measurements"}
                          </p>
                          {index === 0 && (
                            <p className="text-xs text-slate-400">Latest</p>
                          )}
                        </div>
                      </div>
                      <p className="shrink-0 text-right text-sm font-semibold text-slate-600">
                        {record.weight} kg
                        <span className="mx-1.5 text-slate-300">·</span>
                        {record.height} cm
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}

export default BabyDashboard;
