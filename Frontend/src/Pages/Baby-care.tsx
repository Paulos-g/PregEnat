import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import BabyCareIntro from "../Components/Baby-care-intro";
import BabyCareInput from "../Components/Baby-care-input";
import Head from "../Components/HeadText";
import BabyCareCarousel from "../Components/Baby-carousel";

function BabyCare() {
  return (
    <>
      <div className="min-h-screen bg-white">
        <Nav />
        <main className="pt-[90px]">
          <BabyCareIntro />
          <BabyCareInput />
          <Head
            sText="Milestone Tracker"
            head={
              <>
                Baby <span className="text-blue-400">Development</span>
                Guide
              </>
            }
            description="Explore what to expect at each stage — from newborn to toddler. Select your baby's age to see personalised milestones."
          />{" "}
          <br />
          <BabyCareCarousel />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default BabyCare;
