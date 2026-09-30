import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import BabyCareIntro from "../Components/Baby-care-intro";
import BabyCareInput from "../Components/Baby-care-input";
import Head from "../Components/HeadText";
import BabyCareCarousel from "../Components/Baby-carousel";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
function BabyCare() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);
  return (
    <>
      <div className="min-h-screen bg-white">
        <Nav />
        <main className="pt-22.5">
          <div data-aos="fade-up">
            {" "}
            <BabyCareIntro />
          </div>
          <BabyCareInput />
          <div data-aos="fade-up">
            {" "}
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
          </div>

          <br />
          <BabyCareCarousel />
        </main>
        <div data-aos="fade-up">
          <Footer />
        </div>
      </div>
    </>
  );
}

export default BabyCare;
