import bodyChangesData from "../Data/bodyChangesData.js";
import Mother from "../Model/Mother-journey.js";
import User from "../Model/User.js";
import {
  calculateCurrentMotherGestationalAge,
  getCurrentMotherNutrition,
} from "../Service/nutritionService.js";

export const getMother = async (req, res) => {
  try {
    const mother = await Mother.findOne({ user: req.user.id }).populate(
      "user",
      "firstname",
    );
    if (!mother) {
      return res.status(404).json({ message: "Mother profile not found." });
    }

    const { pregnancyWeek, daysIntoWeek } =
      calculateCurrentMotherGestationalAge(
        mother.calculationMethod,
        mother.originalDate,
      );

    return res.status(200).json({
      name: mother.user.firstname,
      pregnancyWeek,
      daysIntoWeek,
      dueDate: mother.estimatedDueDate,
    });
  } catch (error) {
    console.error("Error getting mother's profile:", error);
    return res.status(500).json({
      message: "Failed to get mother's profile.",
    });
  }
};

export const getMotherNutrition = async (req, res) => {
  try {
    const nutrition = await getCurrentMotherNutrition(req.user.id);
    if (!nutrition) {
      return res.status(404).json({ message: "Mother profile not found." });
    }

    return res.status(200).json(nutrition);
  } catch (error) {
    console.error("Error getting mother's weekly nutrition:", error);
    return res.status(500).json({
      message: "Failed to get mother's weekly nutrition.",
    });
  }
};

export const getMotherBodyChanges = async (req, res) => {
  try {
    const requestedWeek = req.query.week;
    if (typeof requestedWeek !== "string" || !/^\d+$/.test(requestedWeek)) {
      return res.status(400).json({
        message: "A valid pregnancy week is required.",
      });
    }

    const pregnancyWeek = Number(requestedWeek);
    if (pregnancyWeek < 1 || pregnancyWeek > 40) {
      return res.status(400).json({
        message: "Pregnancy week must be between 1 and 40.",
      });
    }

    const stage = bodyChangesData.find(
      (item) =>
        pregnancyWeek >= item.startWeek && pregnancyWeek <= item.endWeek,
    );
    if (!stage) {
      return res.status(404).json({
        message: "Body-change information is not available for this week.",
      });
    }

    return res.status(200).json({
      pregnancyWeek,
      stage,
    });
  } catch (error) {
    console.error("Error getting mother's body changes:", error);
    return res.status(500).json({
      message: "Failed to get mother's body changes.",
    });
  }
};

export const postMother = async (req, res) => {
  try {
    const { calculationMethod, originalDate, estimatedDueDate } = req.body;

    if (
      !["LMP", "CONCEPTION"].includes(calculationMethod) ||
      !estimatedDueDate ||
      !originalDate
    ) {
      return res.status(400).json({
        message:
          "A calculation method, source date, and due date are required.",
      });
    }

    const dates = [originalDate, estimatedDueDate].map(
      (date) => new Date(date),
    );
    if (dates.some((date) => Number.isNaN(date.getTime()))) {
      return res.status(400).json({
        message: "Please provide valid pregnancy dates.",
      });
    }

    const registeredUser = await User.findById(req.user.id);
    if (!registeredUser) {
      return res.status(404).json({ message: "Registered user not found." });
    }

    const mother = await Mother.findOneAndUpdate(
      { user: registeredUser._id },
      {
        $set: {
          user: registeredUser._id,
          calculationMethod,
          originalDate: dates[0],
          estimatedDueDate: dates[1],
        },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    );
    registeredUser.onboardingCompleted = true;
    await registeredUser.save();
    return res.status(201).json({
      message: "Mother profile saved successfully.",
      mother: {
        id: mother._id,
        user: mother.user,
      },
    });
  } catch (error) {
    console.error("error at mother controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
