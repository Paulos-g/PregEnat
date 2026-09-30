import Nav from "../Components/Nav";
import ResourceIntroSection from "../Components/Resource-intro-section";
import EmergencyPhoneCard from "../Components/Emergency-phone-card";
import WhatToDo from "../Components/What-to-do";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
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
    </>
  );
}
export default Resource;
