import BabyCare from "../Model/Babycare-Model.js";
export const PostBabyCare = async (req, res) => {
  try {
    const { name, sex, month, weight, height } = req.body;
    const newUser = new BabyCare({
      name,
      sex,
      month,
      weight,
      height,
    });
    await newUser.save();
  } catch (error) {
    console.error("error at baby care controller", error);
  }
};
