import { useEffect, useId, useState } from "react";
import api from "../../../../lib/axios";

type BodyChange = {
  name: string;
  description: string;
  whyItHappens: string;
  tips: string[];
};

type BodyChangeStage = {
  id: string;
  title: string;
  startWeek: number;
  endWeek: number;
  trimester: string;
  summary: string;
  bodyChanges: BodyChange[];
  generalCareTips: string[];
};

type BodyChangesResponse = {
  pregnancyWeek: number;
  stage: BodyChangeStage;
};

export type BodyChangesProps = {
  pregnancyWeek: number;
};

function BodyChanges({ pregnancyWeek }: BodyChangesProps) {
  const sectionId = useId();
  const [bodyChanges, setBodyChanges] =
    useState<BodyChangesResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const fetchBodyChanges = async () => {
      try {
        const response = await api.get<BodyChangesResponse>(
          "/journey/mother/body-changes",
          { params: { week: pregnancyWeek } },
        );
        setBodyChanges(response.data);
      } catch (error) {
        console.error("Error fetching mother's body changes:", error);
        setErrorMessage(
          "We couldn't load your pregnancy body changes. Please sign in and try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchBodyChanges();
  }, [pregnancyWeek]);

  if (isLoading) {
    return (
      <section
        className="rounded-3xl border border-pink-100 bg-white/90 p-6 text-sm text-slate-600 shadow-[0_12px_35px_rgba(91,63,111,0.07)]"
        aria-busy="true"
      >
        Loading your pregnancy body changes...
      </section>
    );
  }

  if (errorMessage) {
    return (
      <section
        className="rounded-3xl border border-rose-100 bg-white/90 p-6 text-sm text-rose-700 shadow-[0_12px_35px_rgba(91,63,111,0.07)]"
        role="alert"
      >
        {errorMessage}
      </section>
    );
  }

  if (!bodyChanges) {
    return null;
  }

  const { pregnancyWeek: week, stage } = bodyChanges;

  return (
    <section
      className="w-full overflow-hidden rounded-[30px] border border-white/90 bg-[radial-gradient(circle_at_5%_0%,rgba(255,226,240,0.68),transparent_34%),radial-gradient(circle_at_100%_10%,rgba(222,241,255,0.72),transparent_35%),rgba(255,255,255,0.94)] text-[#332b48] shadow-[0_18px_55px_rgba(91,63,111,0.09)]"
      aria-labelledby={`${sectionId}-title`}
      aria-describedby={`${sectionId}-summary`}
    >
      <header className="flex flex-col-reverse justify-between gap-5 p-5 sm:flex-row sm:items-start sm:gap-6 sm:p-7">
        <div className="max-w-3xl">
          <p className="mb-2 text-[0.68rem] font-extrabold uppercase tracking-[0.16em] text-[#c4477d]">
            Week {week} · {stage.trimester}
          </p>
          <h2
            className="m-0 font-serif text-3xl font-bold tracking-tight sm:text-4xl"
            id={`${sectionId}-title`}
          >
            {stage.title}
          </h2>
          <p
            className="mt-3 text-sm leading-7 text-[#766e84] sm:text-base"
            id={`${sectionId}-summary`}
          >
            {stage.summary}
          </p>
        </div>
        <div
          className="grid w-fit grid-cols-[auto_auto_auto] items-baseline gap-1 rounded-2xl border border-pink-100 bg-white/80 px-3 py-2.5 sm:min-w-24 sm:grid-cols-1 sm:justify-items-center sm:gap-0 sm:px-4 sm:py-3"
          aria-label={`Pregnancy week ${week}`}
        >
          <span className="text-[0.58rem] font-extrabold tracking-[0.12em] text-[#9a8192] sm:text-center">
            YOUR WEEK
          </span>
          <strong className="font-serif text-xl leading-tight text-[#c4477d] sm:text-3xl">
            {week}
          </strong>
          <span className="text-[0.58rem] font-extrabold text-[#9a8192] sm:text-center">
            of 40
          </span>
        </div>
      </header>

      <div className="mx-5 flex items-center gap-3 border-t border-[#efe2ec] py-4 sm:mx-7">
        <span
          className="grid size-11 shrink-0 place-items-center rounded-2xl bg-pink-50 text-xl text-[#c4477d]"
          aria-hidden="true"
        >
          ✿
        </span>
        <div>
          <h3 className="m-0 text-sm font-extrabold">
            Changes you may notice
          </h3>
          <p className="mt-1 text-xs leading-5 text-[#827b91]">
            Open a card to learn why it happens and see gentle tips.
          </p>
        </div>
      </div>

      <div className="grid gap-2.5 px-5 sm:px-7">
        {stage.bodyChanges.map((change, index) => {
          const changeId = `${sectionId}-change-${index}`;

          return (
            <details
              className="group overflow-hidden rounded-2xl border border-[#eee8f0] bg-white/80 transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-200 hover:shadow-[0_9px_22px_rgba(100,72,108,0.07)] open:border-pink-200 open:shadow-[0_9px_22px_rgba(100,72,108,0.07)]"
              key={change.name}
            >
              <summary
                className="flex min-h-[76px] cursor-pointer list-none items-center gap-3 p-3.5 marker:hidden focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-pink-400 sm:gap-3.5 sm:px-4"
                aria-controls={changeId}
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-pink-50 text-[0.68rem] font-extrabold text-[#c4477d]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="grid min-w-0 gap-1.5">
                  <strong className="text-sm font-bold text-[#4a3b52]">
                    {change.name}
                  </strong>
                  <span className="text-xs leading-5 text-[#827b91]">
                    {change.description}
                  </span>
                </span>
                <span
                  className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-[#f9f4f8] text-lg text-[#a45b83] transition-transform duration-200 group-open:rotate-45 group-open:bg-pink-50"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <div
                className="grid gap-4 px-4 pb-5 pl-[3.75rem] sm:grid-cols-[0.8fr_1.2fr] sm:gap-5 sm:pr-5"
                id={changeId}
              >
                <div>
                  <h4 className="mb-2 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-[#8d5275]">
                    Why it may happen
                  </h4>
                  <p className="m-0 text-xs leading-6 text-[#766e84]">
                    {change.whyItHappens}
                  </p>
                </div>
                <div>
                  <h4 className="mb-2 text-[0.68rem] font-extrabold uppercase tracking-[0.1em] text-[#8d5275]">
                    Gentle tips
                  </h4>
                  <ul className="m-0 grid list-disc gap-1.5 pl-4 text-xs leading-6 text-[#766e84] marker:text-[#d66b9c]">
                    {change.tips.map((tip) => (
                      <li key={tip}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </details>
          );
        })}
      </div>

      <aside className="mx-5 mt-5 rounded-2xl border border-[#dcefe9] bg-[linear-gradient(135deg,rgba(240,250,246,0.92),rgba(255,255,255,0.86))] p-4 sm:mx-7 sm:p-5">
        <div className="flex items-center gap-3">
          <span
            className="grid size-11 shrink-0 place-items-center rounded-2xl bg-[#e7f6ef] text-xl text-[#4c9a7e]"
            aria-hidden="true"
          >
            ♡
          </span>
          <div>
            <h3 className="m-0 text-sm font-extrabold">Care reminders</h3>
            <p className="mt-1 text-xs text-[#827b91]">
              Small supportive steps for this stage
            </p>
          </div>
        </div>
        <ul className="mt-4 grid list-disc gap-2 pl-5 text-xs leading-6 text-[#64776f] marker:text-[#d66b9c]">
          {stage.generalCareTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </aside>

      <p className="mx-5 mb-6 mt-4 text-xs leading-5 text-[#8b8495] sm:mx-7">
        Pregnancy experiences vary. This information is educational and does
        not replace advice from your maternity-care professional.
      </p>
    </section>
  );
}

export default BodyChanges;
