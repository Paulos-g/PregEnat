import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import User from "../Model/User.js";

export const register = async (req, res) => {
  try {
    const { firstname, email, password } = req.body;

    const existingUser = await User.findOne({ email }); // checks if email already exists in db
    if (existingUser) {
      return res.status(400).json({ message: "Email already used" });
    }
    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = new User({
      firstname,
      email,
      password: hashedPassword,
    });
    await newUser.save();

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        firstname: newUser.firstname,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error(error, "Error at registration");
  }
};
