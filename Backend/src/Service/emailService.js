//services/emailService.js

//Responsible for email delivery.
/*
What should the email service handle?

Its responsibilities include:

Preparing the email content.
Formatting the message in HTML or plain text.
Sending the email through the chosen provider.
Reporting whether the provider accepted the request.
Passing errors back to the calling code when sending fails.*/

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
