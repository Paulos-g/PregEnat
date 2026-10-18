interface AboutInfoCardProps {
  title: string;
  description: string;
}

function AboutInfoCard({ title, description }: AboutInfoCardProps) {
  return (
    <article className="rounded-3xl border border-pink-100 bg-white/80 p-7 shadow-[0_12px_32px_rgb(148_70_111_/_8%)] sm:p-9">
      <h2 className="font-serif text-2xl text-[#4e0829] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-4 leading-7 text-slate-600">{description}</p>
    </article>
  );
}

export default AboutInfoCard;
