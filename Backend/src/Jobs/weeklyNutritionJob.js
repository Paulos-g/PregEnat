import cron from "node-cron";
import {
  getNutritionPlan,
  sendWeeklyMotherNutritionEmails,
} from "../Service/nutritionService.js";

export const Scheduler = () => {
  cron.schedule(
    "0 9 * * 1",
    async () => {
      console.log("Running weekly nutrition job...");

      try {
        await Promise.all([
          getNutritionPlan(),
          sendWeeklyMotherNutritionEmails(),
        ]);
      } catch (error) {
        console.error("Weekly nutrition job failed:", error);
      }
    },
    {
      timezone: "Africa/Addis_Ababa", //explicitly configuring time zone for Ethiopia
    },
  );
};
