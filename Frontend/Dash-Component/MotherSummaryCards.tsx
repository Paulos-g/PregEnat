import { FaAppleAlt, FaCapsules, FaCalendarAlt, FaBaby } from "react-icons/fa";
import { Link } from "react-router-dom";

export function BabyDevelopmentCard() {
  return (
    <article
      className="group relative overflow-hidden rounded-[28px] border border-sky-100 bg-white p-6 shadow-[0_12px_35px_rgba(79,156,204,0.08)] transition-all! duration-700! ease-out! hover:-translate-y-1! hover:scale-[1.01]! hover:shadow-[0_18px_40px_rgba(79,156,204,0.14)]!"
      data-aos="fade-up"
    >
      <div className="absolute -right-10 -top-12 size-36 rounded-full bg-sky-50 transition-transform duration-700 ease-out group-hover:scale-125" />
      <div className="relative">
        <span className="grid size-12 place-items-center rounded-2xl bg-sky-100 text-sky-600">
          <FaBaby aria-hidden="true" />
        </span>
        <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-sky-600">
          Baby development
        </p>
        <h2 className="mt-2 font-serif text-2xl font-bold text-[#332b48]">
          Your baby is about the size of an ear of corn
        </h2>
        <p className="mt-3 text-sm leading-6 text-slate-500">
          At week 24, hearing is developing and your baby is practicing
          breathing movements.
        </p>
      </div>
    </article>
  );
}

export function NutritionSummaryCard() {
  return (
    <article
      className="group rounded-[28px] border border-emerald-100 bg-white p-6 shadow-[0_12px_35px_rgba(73,174,137,0.08)] transition-all! duration-700! ease-out! hover:-translate-y-1! hover:scale-[1.01]! hover:shadow-[0_18px_40px_rgba(73,174,137,0.13)]!"
      data-aos="fade-up"
      data-aos-delay="100"
    >
      <div className="flex items-center justify-between">
        <span className="grid size-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
          <FaAppleAlt aria-hidden="true" />
        </span>
        <FaCapsules className="text-xl text-emerald-400" aria-hidden="true" />
      </div>
      <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-emerald-600">
        Nutrition & supplements
      </p>
      <h2 className="mt-2 font-serif text-2xl font-bold text-[#332b48]">
        Feed strength, gently
      </h2>
      <ul className="mt-4 space-y-2 text-sm text-slate-500">
        <li>• Add iron-rich leafy greens and beans</li>
        <li>• Continue your prenatal vitamin</li>
        <li>• Stay hydrated throughout the day</li>
      </ul>
      <Link
        to="/nutrition"
        className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-emerald-50 px-4 text-sm font-bold text-emerald-700 transition-all duration-500 ease-out hover:-translate-y-0.5 hover:bg-emerald-100"
      >
        View nutrition plan
      </Link>
    </article>
  );
}

export function UpcomingCheckupsCard() {
  return (
    <article
      id="appointments"
      className="scroll-mt-24 rounded-[28px] border border-violet-100 bg-white p-6 shadow-[0_12px_35px_rgba(131,112,171,0.08)] transition-all! duration-700 ease-out! hover:-translate-y-1! hover:scale-[1.01]! hover:shadow-[0_18px_40px_rgba(131,112,171,0.13)]!"
      data-aos="fade-up"
      data-aos-delay="150"
    >
      <div className="flex items-center gap-3">
        <span className="grid size-12 place-items-center rounded-2xl bg-violet-100 text-violet-600">
          <FaCalendarAlt aria-hidden="true" />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-violet-500">
            Upcoming checkup
          </p>
          <h2 className="mt-1 font-serif text-xl font-bold text-[#332b48]">
            Prenatal visit
          </h2>
        </div>
      </div>
      <div className="mt-5 flex items-end justify-between gap-4 rounded-2xl bg-violet-50/70 p-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:scale-[1.01] hover:bg-violet-100/70 hover:shadow-md">
        <div>
          <p className="text-sm font-bold text-[#4a3b52]">November 28, 2026</p>
          <p className="mt-1 text-xs text-slate-500">10:30 AM · 45 minutes</p>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-violet-600 shadow-sm">
          10 days
        </span>
      </div>
    </article>
  );
}
