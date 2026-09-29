import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import BabyCareIntro from "../Components/Baby-care-intro";
import BabyCareInput from "../Components/Baby-care-input";

function BabyCare() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <BabyCareIntro />
        <BabyCareInput />
      </main>
      <Footer />
    </div>
  );
}

export default BabyCare;
