type MotherCountdownProps = {
  week: number;
  trimester: number;
  dueDate: string;
  remainingDays: number;
  progress: number;
};

function MotherCountdown({
  week,
  trimester,
  dueDate,
  remainingDays,
  progress,
}: MotherCountdownProps) {
  return (
    <article
      className="rounded-[28px] border border-pink-100 bg-white p-6 shadow-[0_12px_35px_rgba(238,67,137,0.08)] transition-all! duration-700! ease-out! hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_18px_40px_rgba(238,67,137,0.13)]"
      data-aos="fade-up"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-pink-500">
            Pregnancy countdown
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-[#332b48]">
            Week {week}
          </h2>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            Trimester {trimester}
          </p>
        </div>
        <span
          className="grid size-14 place-items-center rounded-2xl bg-pink-50 text-2xl"
          aria-hidden="true"
        >
          🤰
        </span>
      </div>

      <div className="mt-7">
        <div className="mb-2 flex justify-between text-xs font-bold text-slate-500">
          <span>Pregnancy progress</span>
          <span>{progress}%</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-pink-100/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-pink-400 via-rose-400 to-sky-400 transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-pink-50/80 p-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:bg-pink-100/80 hover:shadow-md">
          <p className="text-xs text-slate-500">Estimated due date</p>
          <p className="mt-1 font-bold text-[#4a3b52]">{dueDate}</p>
        </div>
        <div className="rounded-2xl bg-sky-50/80 p-4 transition-all duration-700 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:bg-sky-100/80 hover:shadow-md">
          <p className="text-xs text-slate-500">Days remaining</p>
          <p className="mt-1 font-bold text-[#4a3b52]">{remainingDays} days</p>
        </div>
      </div>
    </article>
  );
}

export default MotherCountdown;
