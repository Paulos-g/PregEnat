import BabyCare from "../Model/Babycare-Model.js";
import User from "../Model/User.js";
import { getCurrentWeeklyNutritionPlan } from "../Service/nutritionService.js";

export const PostBabyCare = async (req, res) => {
  try {
    const { name, sex, month, weight, height } = req.body;
    const newUser = new BabyCare({
      user: req.user.id,
      name,
      sex,
      month,
      weight,
      height,
      growthRecords: [{ weight, height }],
    });
    await newUser.save();
    await User.findByIdAndUpdate(req.user.id, {
      onboardingCompleted: true,
    });

    return res
      .status(201)
      .json({ message: "Baby profile saved successfully", baby: newUser });
  } catch (error) {
    console.error("error at baby care controller", error);
    return res
      .status(500)
      .json({ error: error.message || "Failed to save baby care profile" });
  }
};

export const getChildNutrition = async (req, res) => {
  try {
    const nutrition = await getCurrentWeeklyNutritionPlan(req.user.id);
    if (!nutrition) {
      return res.status(404).json({
        message: "Child information not found",
      });
    }

    return res.status(200).json(nutrition);
  } catch (error) {
    console.error("Error getting child's weekly nutrition:", error);
    return res.status(500).json({
      message: "Failed to get child's weekly nutrition",
    });
  }
};

export const recordChildGrowth = async (req, res) => {
  try {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (
      !Number.isFinite(weight) ||
      weight <= 0 ||
      !Number.isFinite(height) ||
      height <= 0
    ) {
      return res.status(400).json({
        message: "Weight and height must be positive numbers",
      });
    }

    const child = await BabyCare.findOne({ user: req.user.id });
    if (!child) {
      return res.status(404).json({
        message: "Child information not found",
      });
    }

    child.weight = weight;
    child.height = height;
    child.growthRecords.push({ weight, height });
    await child.save();

    return res.status(201).json({
      message: "Growth record saved successfully",
      weight: child.weight,
      height: child.height,
      growthRecords: child.growthRecords,
    });
  } catch (error) {
    console.error("Error recording child growth:", error);
    return res.status(500).json({
      message: "Failed to save growth record",
    });
  }
};
