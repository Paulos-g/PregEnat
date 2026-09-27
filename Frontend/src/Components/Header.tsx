interface HeaderProps {
  eyebrow: string;
  firstLine: string;
  accentLine: string;
  lastLine: string;
}

function Header({ eyebrow, firstLine, accentLine, lastLine }: HeaderProps) {
  return (
    <>
      <span className="inline-flex rounded-full bg-sky-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-sky-700">
        {eyebrow}
      </span>
      <h2 className="mt-7 sm:mt-9 max-w-155 font-serif text-3xl sm:text-4xl leading-[1.05] sm:leading-[0.98] text-[#4e0829] min-[700px]:text-5xl min-[1100px]:text-7xl">
        {firstLine}
        <span className="block text-sky-400">{accentLine}</span>
        <span className="block">{lastLine}</span>
      </h2>
    </>
  );
}

export default Header;
