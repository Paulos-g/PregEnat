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
};

// export const children = async () => {
//   const babies = await BabyCare.find().populate("user", "email");

//   return babies.map((baby) => ({
//     userId: baby.user?._id,
//     email: baby.user?.email,
//     babyName: baby.name,
//     childMonth: baby.month,
//   }));
// };

function getAgeInMonths(childMonth) {
  const birth = new Date(childMonth);
  if (Number.isNaN(birth.getTime())) {
    throw new Error(`Invalid birth date: ${childMonth}`);
  }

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
  const childrenInfo = await childDOb();

  const childrenAges = childrenInfo.map((child) => ({
    ...child,
    ageInMonths: getAgeInMonths(child.childMonth),
  }));
  console.log("Baby's age:", childrenAges);
  return childrenAges;
};

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });

const formatNutritionPlan = (babyName, plans) => `
  <h2>Weekly nutrition plan for ${escapeHtml(babyName)}</h2>
  ${plans
    .map(
      (plan) => `
        <h3>${escapeHtml(plan.title)}</h3>
        <p><strong>Meals:</strong> ${plan.meals.map(escapeHtml).join(", ")}</p>
        <p><strong>Meal times:</strong> ${plan.mealTimes.map(escapeHtml).join(", ")}</p>
        <p><strong>Ingredients:</strong> ${plan.ingredients.map(escapeHtml).join(", ")}</p>
        <p><strong>Preparation:</strong> ${escapeHtml(plan.preparation)}</p>
        <p><strong>Nutrition:</strong> ${plan.nutrition.map(escapeHtml).join(", ")}</p>
        <p><strong>Supplement guidance:</strong> ${escapeHtml(plan.supplementGuidance)}</p>
        <p><strong>Safety notes:</strong></p>
        <ul>${plan.safetyNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("")}</ul>
      `,
    )
    .join("")}
  <p><em>${escapeHtml(disclaimer)}</em></p>
`;

export const getNutritionPlan = async () => {
  const childrenAges = await calculateChildrenAge();

  for (const child of childrenAges) {
    if (!child.email) {
      console.warn(`No email address found for baby ${child.babyName}.`);
      continue;
    }

    const plans = foodAndNutrition.filter(
      (plan) => Number.parseInt(plan.month, 10) === child.ageInMonths,
    );
    if (plans.length === 0) {
      console.warn(`No nutrition plan found for ${child.ageInMonths} months.`);
      continue;
    }

    await sendEmail({
      to: child.email,
      subject: `PregEnat nutrition plan for ${child.babyName}`,
      html: formatNutritionPlan(child.babyName, plans),
    });
  }
};
