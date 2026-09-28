import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import NutritionIntroSection from "../Components/Nutrition-intro-section";
import NutritionCardSection from "../Components/Nutrition-card";
import PregnancyFoods from "../Components/Pregnancy-foods";
import AvoidingFoods from "../Components/Avoiding-foods";
import CarouselCard from "../Components/Carousel-card";
import Supplements from "../Components/Supplements";
import Head from "../Components/HeadText";

function Nutrition() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <NutritionIntroSection />
        <NutritionCardSection />
        <PregnancyFoods />
        <CarouselCard />
        <AvoidingFoods />
        <Supplements /> <br /> <br />
        <Head
          sText="BABY CARE NUTRITION"
          head={
            <>
              Feeding Your <span className="text-blue-400">Baby</span>
            </>
          }
          description="From first milk feeds to self-feeding family meals — a complete stage-by-stage guide to nourishing your baby from birth to 12 months.
"
        />
        <CarouselCard />
        <Head
          sText="Supplement Guide"
          head={
            <>
              Baby Care <span className="text-blue-400">Supplements</span>
            </>
          }
          description="Babies need specific vitamins and supplements that aren't always present in sufficient amounts from food alone. Always consult your paediatrician before starting any supplement.
"
        />
      </main>
      <Footer />
    </div>
  );
}

export default Nutrition;
