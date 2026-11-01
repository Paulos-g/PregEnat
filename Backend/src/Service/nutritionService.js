//services/nutritionService.js

//Responsible for selecting the correct nutrition plan.

//Receive the baby's information. ✅
//Calculate the baby's age in completed calendar months. ✅
//Determine the appropriate age group.
//Determine which weekly plan should be sent.
//Search foodAndNutrition for that plan.
//Return the matching nutrition information.

import foodAndNutrition from "../Data/foodAndNutrition.js";
import User from "../Model/User.js";
import BabyCare from "../Model/Babycare-Model.js";

export const childDOb = async (userID) => {
  try {
    const childInfo = await BabyCare.findOne({ user: userID }).populate(
      "user",
      "email",
    );
    if (!childInfo) {
      return null;
    }
    const childMonth = childInfo.month;

    console.log("child Month", childMonth);
    return childMonth;
  } catch (error) {
    console.error("Error at fetching Child data", error);
  }
};

export const children = async () => {
  const child = await BabyCare.find();

  const childrenInfo = [];

  for (const c of child) {
    const userId = c.user;

    const childMonth = await childDOb(userId);

    childrenInfo.push({
      userId,
      childMonth,
    });
  }

  return childrenInfo;
};

function getAgeInMonths(childMonth) {
  const birth = new Date(childMonth);
  const currentDate = new Date();

  let months =
    (currentDate.getFullYear() - birth.getFullYear()) * 12 +
    (currentDate.getMonth() - birth.getMonth());

  if (currentDate.getDate() < birth.getDate()) {
    months--;
  }

  return Math.max(0, months);
}

export const calculateChildrenAge = async () => {
  const childrenInfo = await children();

  const childrenAges = [];

  for (const child of childrenInfo) {
    const ageInMonths = getAgeInMonths(child.childMonth);

    childrenAges.push({
      ageInMonths,
    });
  }
  console.log("Baby's age:", childrenAges);
  return childrenAges;
};

export const getNutritionPlan = async () => {
  const ageInMonth = await calculateChildrenAge();

  const result = foodAndNutrition.filter((baby) => {
    let castedMonth = parseInt(baby.month, 10);

    for (const child of ageInMonth) {
      return ageInMonth.some((child) => castedMonth === child.ageInMonths);
    }

    return result;
  });

  console.log(result);
};
