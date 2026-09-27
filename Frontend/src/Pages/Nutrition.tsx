import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import NutritionIntroSection from "../Components/Nutrition-intro-section";
import NutritionCardSection from "../Components/Nutrition-card";
import PregnancyFoods from "../Components/Pregnancy-foods";
import AvoidingFoods from "../Components/Avoiding-foods";
import Supplements from "../Components/Supplements";

function Nutrition() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <NutritionIntroSection />
        <NutritionCardSection />
        <PregnancyFoods />
        <AvoidingFoods />
        <Supplements />
      </main>
      <Footer />
    </div>
  );
}

export default Nutrition;
