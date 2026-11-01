import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Nav from "../Components/Nav";
import DateCalc from "../Components/DateCalc";
import Head from "../Components/HeadText";

function Mother() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  return (
    <>
      <Nav />
      <div className="pt-40" data-aos="fade-up">
        <Head
          sText="YOUR JOURNEY STARTS HERE"
          head="Let's Make Your Pregnancy Journey Healthier"
          description="Share a few details about your pregnancy so we can personalize your weekly baby updates, nutrition guidance, and care reminders for you and your little one."
        />{" "}
        <br /> <br />
        <DateCalc enableSave />
      </div>
    </>
  );
}
export default Mother;
