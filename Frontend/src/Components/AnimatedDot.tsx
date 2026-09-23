interface Props {
  text: string;
}
function AnimatedPing({ text }: Props) {
  return (
    <div className="inline-flex w-fit max-w-full items-center gap-3 rounded-2xl bg-white/90 px-5 py-4 shadow-[0_14px_28px_rgb(93_45_92_/_12%)] backdrop-blur-sm">
      <span className="relative flex size-3 shrink-0">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-pink-400 opacity-75" />
        <span className="relative inline-flex size-3 rounded-full bg-pink-500" />
      </span>
      <span className="flex flex-col text-left">
        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-pink-400"></span>
        <span className="font-serif text-2sm text-[#71113d]">{text}</span>
      </span>
    </div>
  );
}
export default AnimatedPing;
