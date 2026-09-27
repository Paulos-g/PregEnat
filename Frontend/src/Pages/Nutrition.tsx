import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import NutritionIntroSection from "../Components/Nutrition-intro-section";
import NutritionCardSection from "../Components/Nutrition-card";

function Nutrition() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <NutritionIntroSection />
        <NutritionCardSection />
      </main>
      <Footer />
    </div>
  );
}

export default Nutrition;
