interface TitleProps {
	sText: string;
	Btext: string;
	description: string;
}

function Title({ sText, Btext, description }: TitleProps) {
	return (
		<section className="mx-auto w-full max-w-5xl px-6 py-12 sm:py-16 md:py-20 text-center">
			<span className="inline-flex rounded-full bg-pink-100 px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-pink-600">
				{sText}
			</span>
			<h2 className="mt-5 sm:mt-6 font-serif text-3xl sm:text-4xl md:text-5xl min-[768px]:text-6xl leading-tight text-[#4e0829]">
				{Btext}
			</h2>
			<p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg leading-7 sm:leading-8 text-pink-500 min-[768px]:text-xl">
				{description}
			</p>
		</section>
	);
}

export default Title;
