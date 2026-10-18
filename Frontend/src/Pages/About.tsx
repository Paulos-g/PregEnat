import AboutInfoCard from "../Components/AboutInfoCard";
import Footer from "../Components/Footer";
import Nav from "../Components/Nav";

function About() {
  return (
    <>
      <main className="min-h-screen bg-[radial-gradient(circle_at_12%_18%,rgb(255_211_232_/_55%),transparent_38%),radial-gradient(circle_at_88%_26%,rgb(190_232_255_/_55%),transparent_42%),linear-gradient(135deg,rgb(255_239_247),rgb(241_246_255)_55%,rgb(255_255_255))]">
        <Nav />
        <section className="mx-auto w-full max-w-6xl px-6 pb-20 pt-36 sm:pt-40">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full bg-pink-100 px-5 py-2 text-xs font-bold uppercase tracking-[0.14em] text-pink-700">
              About PregEnat
            </span>
            <h1 className="mt-6 font-serif text-4xl leading-tight text-[#4e0829] sm:text-5xl md:text-6xl">
              Care and guidance for every new beginning
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              PregEnat is here to support families with helpful information
              throughout pregnancy and the early years of caring for a child.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <AboutInfoCard
              title="Pregnancy support"
              description="Explore practical guidance for each stage of pregnancy, from understanding your changing body to finding useful nutrition and wellness information."
            />
            <AboutInfoCard
              title="Child care guidance"
              description="Find approachable information for your baby's early care, development, and everyday needs as you grow into parenthood together."
            />
          </div>

          <aside className="mx-auto mt-10 max-w-3xl rounded-2xl border border-sky-100 bg-white/70 px-6 py-5 text-center">
            <p className="font-semibold text-[#4e0829]">Developed by Paul</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              contact paulosgirmachew28@gmail.com for more informations
            </p>
          </aside>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default About;
