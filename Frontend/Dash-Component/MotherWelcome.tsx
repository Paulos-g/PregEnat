import type { ReactNode } from "react";

type MotherWelcomeProps = {
  name: string;
  greeting: string;
  title?: string;
  children?: ReactNode;
};

function MotherWelcome({
  name,
  greeting,
  title,
  children,
}: MotherWelcomeProps) {
  return (
    <section
      className="relative overflow-hidden rounded-[32px] border border-white/80 bg-gradient-to-br from-[#fff0f7] via-white to-[#edf7ff] p-6 shadow-[0_18px_55px_rgba(91,63,111,0.09)] transition-all duration-700 ease-out hover:-translate-y-1 hover:shadow-[0_22px_60px_rgba(91,63,111,0.13)] sm:p-8"
      data-aos="fade-up"
    >
      <div className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-pink-200/25 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 size-52 rounded-full bg-sky-200/30 blur-2xl" />
      <div className="relative flex items-center justify-between gap-5">
        <div>
          <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.18em] text-pink-500">
            {greeting}
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#332b48] sm:text-4xl">
            {title ?? `Welcome back, ${name}`}
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Your pregnancy journey is growing beautifully. Here is a gentle
            look at today&apos;s care plan.
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default MotherWelcome;
