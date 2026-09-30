import Nav from "../Components/Nav";
import ResourceIntroSection from "../Components/Resource-intro-section";
import EmergencyPhoneCard from "../Components/Emergency-phone-card";
import WhatToDo from "../Components/What-to-do";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Footer from "../Components/Footer";
function Resource() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);
  return (
    <>
      {" "}
      <div className="mb-[80px]">
        {" "}
        <Nav />
      </div>
      <ResourceIntroSection />
      <EmergencyPhoneCard />
      <WhatToDo />
      <div data-aos="fade-up">
        <Footer />
      </div>
    </>
  );
}
export default Resource;
