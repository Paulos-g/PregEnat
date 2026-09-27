import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Home from "./Pages/Home.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pregnancy from "./Pages/Pregnancy.tsx";
import Nutrition from "./Pages/Nutrition.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pregnancy" element={<Pregnancy />} />
        <Route path="/nutrition" element={<Nutrition />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
