import cron from "node-cron";
import { getNutritionPlan } from "../Service/nutritionService.js";

export const Scheduler = () => {
  cron.schedule(
    "0 8 * * 1",
    async () => {
      console.log("Running weekly nutrition job...");

      await getNutritionPlan();
    },
    {
      timezone: "Africa/Addis_Ababa", //explicitly configuring time zone for Ethiopia
    },
  );
};
