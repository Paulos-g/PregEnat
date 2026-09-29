import Nav from "../Components/Nav";
import HeadText from "../Components/HeadText";
import DateCalc from "../Components/DateCalc";
import PregnancyTips from "../Components/PregnancyTips";
import Reminder from "../Components/Reminder";
import Accordion from "../Components/Accordion";
import Emergency from "../Components/Emergency";
import Footer from "../Components/Footer";

function Pregnancy() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px] pb-16">
        {" "}
        <br /> <br />
        <HeadText
          sText="PREGNANCY JOURNEY"
          head="Your Pregnancy Guide & Tracker"
          description="Calculate your due date, discover trimester nutrition, and access essential care information — all in one place."
        />{" "}
        <br /> <br />
        <HeadText
          sText="Plan Ahead"
          head="Due Date Calculator"
          description="Estimate your baby's due date and track how far along you are on your journey."
        />
        <DateCalc />
        <PregnancyTips />
        <Reminder />
        <Accordion />
        <Emergency />
      </main>
      <Footer />
    </div>
  );
}

export default Pregnancy;
