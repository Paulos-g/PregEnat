//jobs/weeklyNutritionJob.js

//Responsible for the automatic weekly process.

import cron from "node-cron";

export const Scheduler = () => {
  cron.schedule("* * * * *", () => {
    console.log("running a task every minute");
  });
};
