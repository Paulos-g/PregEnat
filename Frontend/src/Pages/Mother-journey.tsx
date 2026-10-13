import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Nav from "../Components/Nav";
import DateCalc from "../Components/DateCalc";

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
      <div className="pt-50" data-aos="fade-up">
        <DateCalc />
      </div>
    </>
  );
}
export default Mother;
