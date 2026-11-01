//services/nutritionService.js

//Responsible for selecting the correct nutrition plan.

//Receive the baby's information. ✅
//Calculate the baby's age in completed calendar months. ✅
//Determine the appropriate age group.
//Determine which weekly plan should be sent.
//Search foodAndNutrition for that plan.
//Return the matching nutrition information.

import foodAndNutrition, { disclaimer } from "../Data/foodAndNutrition.js";
import BabyCare from "../Model/Babycare-Model.js";
import { sendEmail } from "./emailService.js";

export const childDOb = async (userID) => {
  try {
    const childInfo = await BabyCare.findOne({ user: userID }).populate(
      "user",
      "email",
    );
    if (!childInfo) {
      return null;
    }
    return {
      childMonth: childInfo.month,
      email: childInfo.user?.email,
      babyName: childInfo.name,
    };
  } catch (error) {
    console.error("Error at fetching Child data", error);
  }
};

export const children = async () => {
  const child = await BabyCare.find();

  const childrenInfo = [];

  for (const c of child) {
    const userId = c.user;

    const childInfo = await childDOb(userId);
    if (!childInfo) {
      continue;
    }

    childrenInfo.push({
      userId,
      ...childInfo,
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
      ...child,
      ageInMonths,
    });
  }
  console.log("Baby's age:", childrenAges);
  return childrenAges;
};

const formatNutritionPlan = (babyName, plans) => `
  <h2>Weekly nutrition plan for ${babyName}</h2>
  ${plans
    .map(
      (plan) => `
        <h3>${plan.title}</h3>
        <p><strong>Meals:</strong> ${plan.meals.join(", ")}</p>
        <p><strong>Meal times:</strong> ${plan.mealTimes.join(", ")}</p>
        <p><strong>Ingredients:</strong> ${plan.ingredients.join(", ")}</p>
        <p><strong>Preparation:</strong> ${plan.preparation}</p>
        <p><strong>Nutrition:</strong> ${plan.nutrition.join(", ")}</p>
        <p><strong>Supplement guidance:</strong> ${plan.supplementGuidance}</p>
        <p><strong>Safety notes:</strong></p>
        <ul>${plan.safetyNotes.map((note) => `<li>${note}</li>`).join("")}</ul>
      `,
    )
    .join("")}
  <p><em>${disclaimer}</em></p>
`;

export const getNutritionPlan = async () => {
  const childrenAges = await calculateChildrenAge();

  for (const child of childrenAges) {
    if (!child.email) {
      console.warn(`No email address found for baby ${child.babyName}.`);
      continue;
    }

    const plans = foodAndNutrition.filter(
      (plan) => parseInt(plan.month, 10) === child.ageInMonths,
    );
    if (plans.length === 0) {
      console.warn(`No nutrition plan found for ${child.ageInMonths} months.`);
      continue;
    }

    try {
      await sendEmail({
        to: child.email,
        subject: `PregEnat nutrition plan for ${child.babyName}`,
        html: formatNutritionPlan(child.babyName, plans),
      });
    } catch (error) {
      console.error(`Failed to send nutrition plan to ${child.email}:`, error);
    }
  }
};
