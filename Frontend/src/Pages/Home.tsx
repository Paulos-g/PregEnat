import HeroDescription from "../Components/Herotext";
import Nav from "../Components/Nav";
import Title from "../Components/Title";
import Card from "../Components/Card";
import { cardFeaturesData } from "../Data/CardDescription";
import Cta from "../Components/Cta";
import Footer from "../Components/Footer";

const cardColors = [
  "border-pink-200 bg-pink-50 text-pink-600",
  "border-sky-200 bg-sky-50 text-sky-600",
  "border-rose-200 bg-rose-50 text-rose-500",
  "border-violet-200 bg-violet-50 text-violet-600",
];

function Home() {
  return (
    <>
      <main
        className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_12%_18%,rgb(255_211_232_/_72%),transparent_38%),radial-gradient(circle_at_88%_26%,rgb(190_232_255_/_72%),transparent_42%),linear-gradient(135deg,rgb(255_239_247),rgb(241_246_255)_55%,rgb(255_255_255))]"
        id="home"
      >
        <Nav />
        <HeroDescription />
      </main>
      <Title
        sText="Everything you need"
        Btext="Care that grows with you"
        description="PregEnat walks beside you from the first week of pregnancy through your baby's first birthday - and every tender moment in between."
      />
      <section className="mx-auto grid w-full max-w-[1540px] grid-cols-1 gap-6 px-6 pb-24 min-[760px]:grid-cols-2 min-[1200px]:grid-cols-4">
        {cardFeaturesData.map((card, index) => (
          <Card {...card} colorClass={cardColors[index]} key={card.title} />
        ))}
      </section>
      <Cta />
      <Footer />
    </>
  );
}

export default Home;
