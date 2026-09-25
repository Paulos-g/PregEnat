import Nav from "../Components/Nav";
import HeadText from "../Components/HeadText";
import DateCalc from "../Components/DateCalc";
import PregnancyTips from "../Components/PregnancyTips";
import Reminder from "../Components/Reminder";
import Footer from "../Components/Footer";

function Pregnancy() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px] pb-16">
        <HeadText
          sText="PREGNANCY JOURNEY"
          head="Your Pregnancy Guide & Tracker"
          description="Calculate your due date, discover trimester nutrition, and access essential care information — all in one place."
        />
        <DateCalc />
        <PregnancyTips />
        <Reminder />
      </main>
      <Footer />
    </div>
  );
}

export default Pregnancy;
