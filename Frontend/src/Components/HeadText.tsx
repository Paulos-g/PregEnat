interface HeadProps {
  sText?: string;
  head?: string;
  description?: string;
}

function renderFormattedTitle(title: string) {
  if (title === "Your Pregnancy Guide & Tracker") {
    return (
      <>
        <span className="text-[#3F1B2C]">Your </span>
        <span className="text-[#EC4899]">Pregnancy</span>
        <span className="block text-[#1E658B] mt-1">Guide &amp; Tracker</span>
      </>
    );
  }

  if (title === "Nutrition by Trimester") {
    return (
      <>
        <span className="text-[#3F1B2C]">Nutrition </span>
        <span className="text-[#38BDF8]">by Trimester</span>
      </>
    );
  }

  // Fallback for custom title strings
  const lines = title.split("\n");
  if (lines.length > 1) {
    return lines.map((line, index) => (
      <span
        key={index}
        className={index === 0 ? "text-[#3F1B2C]" : "block text-[#1E658B] mt-1"}
      >
        {line}
      </span>
    ));
  }

  return <span className="text-[#3F1B2C]">{title}</span>;
}

function Head({
  sText = "PREGNANCY JOURNEY",
  head = "Your Pregnancy Guide & Tracker",
  description = "Calculate your due date, discover trimester nutrition, and access essential care information — all in one place.",
}: HeadProps) {
  return (
    <header className="w-full bg-[linear-gradient(90deg,#fdf0f5_0%,#faf8fc_50%,#edf5ff_100%)] py-16 sm:py-20 md:py-24 px-4 sm:px-6 flex flex-col items-center justify-center text-center">
      {sText && (
        <span className="inline-block rounded-full bg-[#fce7f3]/80 px-5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[#be185d]">
          {sText}
        </span>
      )}

      <h1
        className="mt-6 font-playfair font-normal text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.15] tracking-tight text-center max-w-4xl"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {renderFormattedTitle(head)}
      </h1>

      {description && (
        <p className="mt-6 max-w-2xl text-center text-base sm:text-lg text-[#be185d]/85 font-normal leading-relaxed">
          {description}
        </p>
      )}
    </header>
  );
}

export default Head;
export { Head as HeadText };
