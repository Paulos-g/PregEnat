interface HeadProps {
  sText: React.ReactNode;
  head: React.ReactNode;
  description: string;
}

function Head({ sText, head, description }: HeadProps) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
      <header className="section-heading">
        <div className="inline-flex items-center rounded-full bg-pink-100/70 border border-pink-200/60 px-4 py-1.5 mb-5 shadow-xs">
          <span className="text-xs sm:text-sm font-bold tracking-widest text-[#ce2974] uppercase">
            {sText}
          </span>
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3b1227] tracking-tight mb-5">
          {head}
        </h2>
        <p className="text-[#8c5777] text-base sm:text-lg leading-relaxed">
          {description}
        </p>{" "}
      </header>
    </div>
  );
}

export default Head;
