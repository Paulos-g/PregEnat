export interface BabySupplementProps {
  icon: React.ReactNode;
  title: string;
  badge: string;
  when?: string;
  whyItMatters?: string;
  howToGive: string;
}

function BabySupplement({
  icon,
  title,
  badge,
  when,
  whyItMatters,
  howToGive,
}: BabySupplementProps) {
  // Derive theme from title to match reference image colors
  // without modifying the strictly requested props interface
  let bgClass = "bg-orange-50/60 border-orange-100";
  let textClass = "text-orange-600";
  let titleClass = "text-[#4e0829]";
  let badgeClass = "bg-white text-orange-600 border border-orange-100";

  if (title === "Iron") {
    bgClass = "bg-red-50/60 border-red-100";
    textClass = "text-red-500";
    badgeClass = "bg-white text-red-500 border border-red-100";
  } else if (title === "DHA / Omega-3") {
    bgClass = "bg-purple-50/60 border-purple-100";
    textClass = "text-purple-500";
    badgeClass = "bg-white text-purple-500 border border-purple-100";
  } else if (title === "Vitamin K") {
    bgClass = "bg-sky-50/60 border-sky-100";
    textClass = "text-sky-500";
    badgeClass = "bg-white text-sky-500 border border-sky-100";
  } else if (title === "Fluoride") {
    bgClass = "bg-emerald-50/60 border-emerald-100";
    textClass = "text-emerald-500";
    badgeClass = "bg-white text-emerald-500 border border-emerald-100";
  } else if (title === "Probiotics") {
    bgClass = "bg-pink-50/60 border-pink-100";
    textClass = "text-pink-500";
    badgeClass = "bg-white text-pink-500 border border-pink-100";
  }

  return (
    <article
      className={`group flex flex-col rounded-[2rem] border p-6 sm:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${bgClass}`}
    >
      <header className="mb-6 flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center text-4xl transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110">
          {icon}
        </div>
        <div>
          <h3 className={`font-serif text-2xl font-bold ${titleClass}`}>
            {title}
          </h3>
          <span
            className={`mt-2 inline-flex items-center justify-center rounded-full px-3 py-1 text-[0.7rem] font-bold tracking-wide shadow-sm ${badgeClass}`}
          >
            {badge}
          </span>
        </div>
      </header>

      <div className="mb-6 flex flex-1 flex-col gap-5">
        {when && (
          <div>
            <h4
              className={`mb-1.5 text-[0.65rem] font-extrabold uppercase tracking-widest ${textClass}`}
            >
              When
            </h4>
            <p className="text-sm font-medium text-[#8c5777]">{when}</p>
          </div>
        )}

        {whyItMatters && (
          <div>
            <h4
              className={`mb-1.5 text-[0.65rem] font-extrabold uppercase tracking-widest ${textClass}`}
            >
              Why It Matters
            </h4>
            <p className="text-sm leading-relaxed text-[#8c5777]">
              {whyItMatters}
            </p>
          </div>
        )}
      </div>

      <div className="mt-auto rounded-2xl bg-white p-5 shadow-sm">
        <h4
          className={`mb-2 text-[0.65rem] font-extrabold uppercase tracking-widest ${textClass}`}
        >
          How To Give
        </h4>
        <p className="text-sm leading-relaxed text-[#8c5777]">{howToGive}</p>
      </div>
    </article>
  );
}

export default BabySupplement;
