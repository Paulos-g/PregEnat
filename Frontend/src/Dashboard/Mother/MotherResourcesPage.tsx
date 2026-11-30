import MotherDashNav from "../../../Dash-Component/MotherDashNav";
import motherResourcesData from "../../Data/MotherResourcesData";

function MotherResourcesPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_8%_8%,rgb(255_228_240/70%),transparent_28%),radial-gradient(circle_at_94%_14%,rgb(221_242_255/75%),transparent_32%),linear-gradient(180deg,#fffafd_0%,#f8fbff_100%)]">
      <MotherDashNav />
      <main className="px-4 py-8 sm:px-6 sm:py-10 lg:ml-[260px] lg:px-8">
        <div className="mx-auto max-w-6xl">
          <header className="mb-7 overflow-hidden rounded-[30px] border border-white/80 bg-gradient-to-br from-[#fff0f7] via-white to-[#edf7ff] p-6 shadow-[0_18px_55px_rgba(91,63,111,0.08)] sm:p-9">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.16em] text-pink-500">
              Mother resources
            </p>
            <h1 className="font-serif text-3xl font-bold tracking-tight text-[#332b48] sm:text-4xl">
              Helpful guidance for your journey
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
              Pregnancy information for your wellbeing, care, and preparation.
              Every pregnancy is different, so speak with your maternity-care
              professional about your individual needs.
            </p>
          </header>

          <section
            className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
            aria-label="Pregnancy resources"
          >
            {motherResourcesData.map((resource, index) => (
              <article
                className="flex h-full flex-col rounded-[26px] border border-white/90 bg-white/90 p-6 shadow-[0_12px_35px_rgba(91,63,111,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(91,63,111,0.12)]"
                key={resource.id}
              >
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl ${
                      index % 3 === 0
                        ? "bg-pink-50 text-pink-600"
                        : index % 3 === 1
                          ? "bg-sky-50 text-sky-600"
                          : "bg-emerald-50 text-emerald-600"
                    }`}
                    aria-hidden="true"
                  >
                    <span className="size-2.5 rounded-full bg-current" />
                  </span>
                  <p className="m-0 text-[0.65rem] font-extrabold uppercase tracking-[0.14em] text-[#c4477d]">
                    {resource.category}
                  </p>
                </div>

                <h2 className="font-serif text-xl font-bold leading-snug text-[#332b48]">
                  {resource.title}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {resource.description}
                </p>

                <ul className="mt-5 grid gap-3 border-t border-pink-50 pt-5">
                  {resource.points.map((point) => (
                    <li
                      className="flex items-start gap-2.5 text-sm leading-6 text-slate-600"
                      key={point}
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-pink-400"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>

                {resource.note && (
                  <p className="mt-4 rounded-2xl border border-rose-100 bg-rose-50/70 p-3 text-xs leading-5 text-rose-800">
                    {resource.note}
                  </p>
                )}
              </article>
            ))}
          </section>

          <p className="mt-6 text-center text-xs leading-5 text-slate-500">
            This page provides general education and does not replace advice,
            diagnosis, or treatment from a qualified healthcare professional.
          </p>
        </div>
      </main>
    </div>
  );
}

export default MotherResourcesPage;
