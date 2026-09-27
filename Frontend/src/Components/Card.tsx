import type { CardData } from "../Data/CardDescription";

interface CardProps extends CardData {
  colorClass: string;
}

function Card({
  Icon,
  smtext,
  title,
  description,
  tags,
  colorClass,
}: CardProps) {
  return (
    <article
      className={`group flex min-h-[14rem] sm:min-h-112.5 flex-col rounded-4xl border p-8 shadow-sm transition duration-500 ease-out hover:-translate-y-2 hover:scale-[1.02] hover:shadow-[0_24px_45px_rgb(91_56_110/16%)] ${colorClass}`}
    >
    >
      <div className="grid size-15 place-items-center rounded-2xl bg-white text-2xl shadow-[0_10px_22px_rgb(91_56_110/10%)] transition duration-500 ease-out group-hover:rotate-6 group-hover:scale-110 group-hover:shadow-[0_14px_28px_rgb(91_56_110/16%)]">
        <Icon aria-hidden="true" />
      </div>
      <p className="mt-7 text-xs font-semibold tracking-[0.12em] transition-colors duration-500 group-hover:text-[#4e0829]">
        {smtext}
      </p>
      <h3 className="mt-3 font-serif text-2xl text-[#4e0829]">{title}</h3>
      <p className="mt-5 text-lg leading-8 opacity-80">{description}</p>
      <div className="mt-auto flex flex-wrap gap-2 pt-7">
        {tags.map((tag) => (
          <span
            className="rounded-full bg-white/80 px-3 py-1 text-xs font-medium"
            key={tag}
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default Card;
