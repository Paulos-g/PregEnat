import jwt from "jsonwebtoken";
import bcryptjs from "bcryptjs";
import User from "../Model/User.js";
import dotenv from "dotenv";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import passport from "passport";
import BabyCare from "../Model/Babycare-Model.js";

dotenv.config();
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

    const accesToken = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1d",
      },
    );

    res.cookie("accesToken", accesToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });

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

//Passport js have taken wuklena behalf
// of me to access google

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRETE,
      callbackURL: "http://localhost:5000/api/auth/google/callback",
    },

    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({
            firstname: profile.name.givenName,
            email,
            googleIf: profile.id,
          });
        } else {
        }
        return done(null, user);
      } catch (error) {
        return done(error, null);
      }
    },
  ),
);

export const googleCallback = async (req, res) => {
  try {
    const user = req.user;
    const accesToken = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1d",
      },
    );

    res.cookie("accesToken", accesToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });
    if (!user.onboardingCompleted) {
      return res.redirect("http://localhost:5173/journey");
    }

    if (user.journey === "child") {
      return res.redirect("http://localhost:5173/baby-dash");
    }
    if (user.journey === "mother") {
      return res.redirect("http://localhost:5173/mother-dash");
    }
    return res.redirect("http://localhost:5173/journey");
  } catch (error) {
    console.error("Google callback error:", error);

    return res.status(500).json({
      message: "Google authentication failed",
    });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      user,
    });
  } catch (error) {
    console.error("Error getting current user:", error);

    return res.status(500).json({
      message: "Failed to get user",
    });
  }
};

export const logout = (req, res) => {
  res.clearCookie("accesToken", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return res.status(200).json({ message: "Logged out successfully." });
};

export const getChild = async (req, res) => {
  try {
    const child = await BabyCare.findOne({
      user: req.user.id,
    });

    if (!child) {
      return res.status(404).json({
        message: "Child information not found",
      });
    }

    return res.status(200).json({
      name: child.name,
      sex: child.sex,
      month: child.month,
      weight: child.weight,
      height: child.height,
      growthRecords: child.growthRecords,
    });
  } catch (error) {
    console.error("Error getting child information:", error);

    return res.status(500).json({
      message: "Failed to get child information",
    });
  }
};

export const saveJourney = async (req, res) => {
  try {
    const { journey } = req.body;

    if (!["child", "mother"].includes(journey)) {
      return res.status(400).json({
        message: "Invalid journeyy selection",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { journey },
      { new: true, runValidators: true },
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Journey saved successfully",
      journey: user.journey,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Failed to save journey",
    });
  }
};

export const googleLogin = async (req, res) => {
  try {
    const { email } = req.body;

    const userExist = await User.findOne({ email });
    if (!userExist) {
      return res.status(401).json({ message: "User doesnt exist" });
    }

    const accesToken = jwt.sign(
      {
        id: userExist._id,
        role: userExist.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1d",
      },
    );

    res.cookie("accesToken", accesToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });
    res.status(200).json({ message: "Logged in succesfully" });
  } catch (error) {
    console.error("Error at google login", error);
  }
};

export const LogIn = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userExist = await User.findOne({ email });

    if (!userExist) {
      return res.status(401).json({ message: "Please Create an account" });
    }
    const isMatch = await bcryptjs.compare(password, userExist.password);

    if (!isMatch) {
      return res.status(401).json({ message: "Incorrect creditentials" });
    }

    const accesToken = jwt.sign(
      {
        id: userExist._id,
        role: userExist.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "1d",
      },
    );

    res.cookie("accesToken", accesToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 24 * 60 * 60 * 1000,
    });

    res.status(200).json({ message: "Logged in succesfully" });
  } catch (error) {
    console.error("Error", error);
    res.status(500).json({ message: "Error at loggin controller" });
  }
};
