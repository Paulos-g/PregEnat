//jobs/weeklyNutritionJob.js

//Responsible for the automatic weekly process.

import cron from "node-cron";
import { getNutritionPlan } from "../Service/nutritionService.js";
export const Scheduler = () => {
  cron.schedule(" * * * * *", async () => {
    console.log("Running a task every Monday at 8:00 AM");

    await getNutritionPlan();
  });
};
