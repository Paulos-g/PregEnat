//services/nutritionService.js

//Responsible for selecting the correct nutrition plan.

//Receive the baby's information. ✅
//Calculate the baby's age in completed calendar months. ✅
//Determine the appropriate age group.
//Determine which weekly plan should be sent.
//Search foodAndNutrition for that plan.
//Return the matching nutrition information.

import foodAndNutrition, { disclaimer } from "../Data/foodAndNutrition.js";
import { getNutritionForWeek } from "../Data/motherNutritionWeekly.js";
import BabyCare from "../Model/Babycare-Model.js";
import Mother from "../Model/Mother-journey.js";
import {
  sendEmail,
  sendMotherNutritionEmail,
} from "./emailService.js";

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

const getMonthAnniversary = (birthDate, monthsAfterBirth) => {
  const monthIndex = birthDate.getMonth() + monthsAfterBirth;
  const year = birthDate.getFullYear() + Math.floor(monthIndex / 12);
  const month = monthIndex % 12;
  const day = Math.min(
    birthDate.getDate(),
    new Date(year, month + 1, 0).getDate(),
  );

  return new Date(year, month, day);
};

const parseBirthDate = (value) => {
  const datePart = value.slice(0, 10);
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(datePart);
  if (!match) {
    return new Date(Number.NaN);
  }

  const [, year, month, day] = match.map(Number);
  const birthDate = new Date(year, month - 1, day);
  if (
    birthDate.getFullYear() !== year ||
    birthDate.getMonth() !== month - 1 ||
    birthDate.getDate() !== day
  ) {
    return new Date(Number.NaN);
  }

  return birthDate;
};

export const getCurrentWeeklyNutritionPlan = async (userId) => {
  const child = await BabyCare.findOne({ user: userId });
  if (!child) {
    return null;
  }

  const birthDate = parseBirthDate(child.month);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (Number.isNaN(birthDate.getTime()) || birthDate > today) {
    throw new Error("The child's date of birth is invalid.");
  }

  let ageInMonths =
    (today.getFullYear() - birthDate.getFullYear()) * 12 +
    today.getMonth() -
    birthDate.getMonth();

  if (today < getMonthAnniversary(birthDate, ageInMonths)) {
    ageInMonths--;
  }

  const currentMonthStart = getMonthAnniversary(birthDate, ageInMonths);
  const daysIntoMonth = Math.floor(
    (today.getTime() - currentMonthStart.getTime()) / (24 * 60 * 60 * 1000),
  );
  const weekNumber = Math.min(Math.floor(daysIntoMonth / 7) + 1, 4);
  const nutritionMonth = ageInMonths + 1;
  const plan = foodAndNutrition.find(
    (item) =>
      Number.parseInt(item.month, 10) === nutritionMonth &&
      Number.parseInt(item.week.replace("Week ", ""), 10) === weekNumber,
  );

  return {
    babyName: child.name,
    ageInMonths,
    month: nutritionMonth,
    week: weekNumber,
    plan: plan ?? null,
    disclaimer,
  };
};

export const calculateCurrentMotherGestationalAge = (
  calculationMethod,
  originalDate,
) => {
  const startDate = new Date(originalDate);
  if (
    Number.isNaN(startDate.getTime()) ||
    !["LMP", "CONCEPTION"].includes(calculationMethod)
  ) {
    throw new Error("The mother's pregnancy dates are invalid.");
  }

  const pregnancyStartDate = new Date(startDate);
  if (calculationMethod === "CONCEPTION") {
    pregnancyStartDate.setUTCDate(pregnancyStartDate.getUTCDate() - 14);
  }

  const today = new Date();
  const todayUtc = Date.UTC(
    today.getUTCFullYear(),
    today.getUTCMonth(),
    today.getUTCDate(),
  );
  const pregnancyStartUtc = Date.UTC(
    pregnancyStartDate.getUTCFullYear(),
    pregnancyStartDate.getUTCMonth(),
    pregnancyStartDate.getUTCDate(),
  );
  const elapsedDays = Math.max(
    0,
    Math.floor((todayUtc - pregnancyStartUtc) / (24 * 60 * 60 * 1000)),
  );
  return {
    pregnancyWeek: Math.min(Math.floor(elapsedDays / 7) + 1, 40),
    daysIntoWeek: elapsedDays % 7,
  };
};

export const calculateCurrentMotherWeek = (calculationMethod, originalDate) => {
  return calculateCurrentMotherGestationalAge(
    calculationMethod,
    originalDate,
  ).pregnancyWeek;
};

export const getCurrentMotherNutrition = async (userId) => {
  const mother = await Mother.findOne({ user: userId }).select(
    "calculationMethod originalDate",
  );
  if (!mother) {
    return null;
  }

  const motherWeek = calculateCurrentMotherWeek(
    mother.calculationMethod,
    mother.originalDate,
  );

  return {
    motherWeek,
    weeklyGuide: getNutritionForWeek(motherWeek),
  };
};

export const sendWeeklyMotherNutritionEmails = async () => {
  const mothers = await Mother.find().populate("user", "firstname email");

  for (const mother of mothers) {
    const recipient = mother.user;
    if (!recipient?.email) {
      console.warn(`No email address found for mother profile ${mother._id}.`);
      continue;
    }

    try {
      const pregnancyWeek = calculateCurrentMotherWeek(
        mother.calculationMethod,
        mother.originalDate,
      );
      const guide = getNutritionForWeek(pregnancyWeek);
      if (!guide) {
        console.warn(
          `No nutrition guide found for pregnancy week ${pregnancyWeek}.`,
        );
        continue;
      }

      await sendMotherNutritionEmail({
        to: recipient.email,
        motherName: recipient.firstname,
        guide,
      });
      console.log(
        `Weekly pregnancy nutrition email sent to ${recipient.email}.`,
      );
    } catch (error) {
      console.error(
        `Failed to send weekly pregnancy nutrition email to ${recipient.email}:`,
        error,
      );
    }
  }
};
