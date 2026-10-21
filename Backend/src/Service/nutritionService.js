//services/nutritionService.js

//Responsible for selecting the correct nutrition plan.

//Receive the baby's information.
//Calculate the baby's age in completed calendar months.
//Determine the appropriate age group.
//Determine which weekly plan should be sent.
//Search foodAndNutrition for that plan.
//Return the matching nutrition information.

import foodAndNutrition from "../Data/foodAndNutrition.js";
import User from "../Model/User.js";
import BabyCare from "../Model/Babycare-Model.js";

export const childDOb = async (userID) => {
  try {
    const childInfo = await BabyCare.findOne({ user: userID });
    if (!childInfo) {
      return null;
    }
    const childMonth = childInfo.month;
    console.log(childMonth);
  } catch (error) {
    console.error("Error at fetching Child data", error);
  }
};

export const children = async () => {
  const child = await BabyCare.find();

  for (const c of child) {
    const userId = c.user;
    await childDOb(userId);
  }
};
