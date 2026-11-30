import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home from "./Pages/Home.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pregnancy from "./Pages/Pregnancy.tsx";
import Nutrition from "./Pages/Nutrition.tsx";
import BabyCare from "./Pages/Baby-care.tsx";
import Resource from "./Pages/Resources.tsx";
import SignIn from "./Pages/Sign-in.tsx";
import Register from "./Pages/Register.tsx";
import Journey from "./Pages/Journey.tsx";
import ChildJourney from "./Pages/Child-Journey.tsx";
import Mother from "./Pages/Mother-journey.tsx";
import BabyDashboard from "./Dashboard/Baby/Baby-page.tsx";
import BabyNutritionPage from "./Dashboard/Baby/NutritionPage.tsx";
import PregnancyStagePage from "./Dashboard/Mother/Pregnancy-stage.tsx";
import MotherResourcesPage from "./Dashboard/Mother/MotherResourcesPage.tsx";
import About from "./Pages/About.tsx";
import MotherPage from "./Dashboard/Mother/Mother-page.tsx";
import MotherNutritionPage from "./Dashboard/Mother/MotherNutritionPage.tsx";
import ScrollToTopButton from "./Components/ScrollToTopButton.tsx";

if (window.localStorage.getItem("pregenat-theme") === "dark") {
  document.documentElement.classList.add("dark");
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pregnancy" element={<Pregnancy />} />
        <Route path="/nutrition" element={<Nutrition />} />
        <Route path="/baby-care" element={<BabyCare />} />
        <Route path="/resource" element={<Resource />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/register" element={<Register />} />
        <Route path="/journey" element={<Journey />} />
        <Route path="/child-journey" element={<ChildJourney />} />
        <Route path="/mother-journey" element={<Mother />} />
        <Route path="/mother" element={<MotherPage />} />
        <Route path="/pregnancy-stage" element={<PregnancyStagePage />} />
        <Route path="/mother-nutrition" element={<MotherNutritionPage />} />
        <Route path="/mother-resources" element={<MotherResourcesPage />} />
        <Route path="/baby-dashboard" element={<BabyDashboard />} />
        <Route path="/baby-nutrition" element={<BabyNutritionPage />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <ScrollToTopButton />
    </BrowserRouter>
  </StrictMode>,
);
