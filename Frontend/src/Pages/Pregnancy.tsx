import Nav from "../Components/Nav";
import HeadText from "../Components/HeadText";
import DateCalc from "../Components/DateCalc";
import PregnancyTips from "../Components/PregnancyTips";
import Reminder from "../Components/Reminder";
import Accordion from "../Components/Accordion";
import Emergency from "../Components/Emergency";
import Footer from "../Components/Footer";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

function Pregnancy() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px] pb-16">
        {" "}
        <br /> <br />
        <div data-aos="fade-up">
          <HeadText
            sText="PREGNANCY JOURNEY"
            head="Your Pregnancy Guide & Tracker"
            description="Calculate your due date, discover trimester nutrition, and access essential care information — all in one place."
          />{" "}
        </div>
        <br /> <br />
        <div data-aos="fade-up" data-aos-delay="400">
          <HeadText
            sText="Plan Ahead"
            head="Due Date Calculator"
            description="Estimate your baby's due date and track how far along you are on your journey."
          />
        </div>
        <div data-aos="fade-up" data-aos-delay="800">
          <DateCalc />
        </div>
        <div data-aos="fade-up">
          {" "}
          <PregnancyTips />
        </div>
        <Reminder />
        <Accordion />
        <Emergency />
      </main>
      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
}

export default Pregnancy;
