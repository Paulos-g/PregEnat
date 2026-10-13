import Mother from "../Model/Mother-journey.js";
import User from "../Model/User.js";
export const postMother = async (req, res) => {
  try {
    const { method, startDate, cycleLength, result } = req.body;

    const mother = await Mother.create({
      user: req.user.id,
      method,
      startDate,
      cycleLength,
    });
    await User.findByIdAndUpdate(req.user.id, {
      onboardingCompleted: true,
    });
    return res
      .status(201)
      .json({ message: "Mother profile saved succesfully!" });
  } catch (error) {
    console.error("error at mother controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
