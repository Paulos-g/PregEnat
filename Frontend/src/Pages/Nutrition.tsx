import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import NutritionIntroSection from "../Components/Nutrition-intro-section";
import NutritionCardSection from "../Components/Nutrition-card";
import PregnancyFoods from "../Components/Pregnancy-foods";
import AvoidingFoods from "../Components/Avoiding-foods";
import CarouselCard from "../Components/Carousel-card";
import Supplements from "../Components/Supplements";
import Head from "../Components/HeadText";
import { babySupplementData } from "../Data/BabySupplementData";
import BabySupplement from "../Components/Baby-supplement";
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";
function Nutrition() {
  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <div data-aos="fade-up">
          {" "}
          <NutritionIntroSection />
        </div>
        <NutritionCardSection />
        <PregnancyFoods />
        <AvoidingFoods />
        <Supplements /> <br /> <br />
        <div data-aos="fade-up">
          <Head
            sText="BABY CARE NUTRITION"
            head={
              <>
                Feeding Your <span className="text-blue-400">Baby</span>
              </>
            }
            description="From first milk feeds to self-feeding family meals — a complete stage-by-stage guide to nourishing your baby from birth to 12 months."
          />
        </div>
        <CarouselCard />
        <div data-aos="fade-up">
          {" "}
          <Head
            sText="Supplement Guide"
            head={
              <>
                Baby Care <span className="text-blue-400">Supplements</span>
              </>
            }
            description="Babies need specific vitamins and supplements that aren't always present in sufficient amounts from food alone. Always consult your paediatrician before starting any supplement."
          />
        </div>
        <section className="mx-auto w-full max-w-7xl px-6 pb-24 min-[1100px]:px-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {babySupplementData.map((supplement, idx) => (
              <div data-aos="fade-up" data-aos-delay={idx * 100}>
                {" "}
                <BabySupplement key={supplement.title} {...supplement} />
              </div>
            ))}
          </div>
        </section>
      </main>
      <div data-aos="fade-up">
        <Footer />
      </div>
    </div>
  );
}

export default Nutrition;
