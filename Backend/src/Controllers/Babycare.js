import BabyCare from "../Model/Babycare-Model.js";
import User from "../Model/User.js";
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
