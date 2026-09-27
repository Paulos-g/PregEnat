import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import NutritionIntroSection from "../Components/Nutrition-intro-section";

function Nutrition() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />
      <main className="pt-[90px]">
        <NutritionIntroSection />
      </main>
      <Footer />
    </div>
  );
}

export default Nutrition;
