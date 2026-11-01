import Mother from "../Model/Mother-journey.js";
import User from "../Model/User.js";
export const postMother = async (req, res) => {
  try {
    const {
      calculationMethod,
      lastMenstrualPeriod,
      conceptionDate,
      estimatedDueDate,
    } = req.body;

    if (
      !["LMP", "CONCEPTION"].includes(calculationMethod) ||
      !estimatedDueDate ||
      (calculationMethod === "LMP" && !lastMenstrualPeriod) ||
      (calculationMethod === "CONCEPTION" && !conceptionDate)
    ) {
      return res.status(400).json({
        message: "A calculation method, source date, and due date are required.",
      });
    }

    const sourceDate =
      calculationMethod === "LMP" ? lastMenstrualPeriod : conceptionDate;
    const dates = [sourceDate, estimatedDueDate].map((date) => new Date(date));
    if (dates.some((date) => Number.isNaN(date.getTime()))) {
      return res.status(400).json({
        message: "Please provide valid pregnancy dates.",
      });
    }

    await Mother.findOneAndUpdate(
      { user: req.user.id },
      {
        $set: {
          calculationMethod,
          lastMenstrualPeriod:
            calculationMethod === "LMP" ? dates[0] : null,
          conceptionDate:
            calculationMethod === "CONCEPTION" ? dates[0] : null,
          estimatedDueDate: dates[1],
        },
      },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    );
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
