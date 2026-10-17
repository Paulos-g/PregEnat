import express from "express";
import {
  register,
  googleCallback,
  getMe,
  LogIn,
  getChild,
  saveJourney,
} from "../Controllers/authController.js";
import passport from "passport";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.post("/register", register);

router.get(
  "/google",
  passport.authenticate("google", {
    scope: [
      "https://www.googleapis.com/auth/userinfo.profile",
      "https://www.googleapis.com/auth/userinfo.email",
    ],
  }),
);
router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: "http://localhost:5173/login",
  }),
  (req, res) => {
    const user = req.user;
    if (!user.onBoarding) {
      return res.redirect("http://localhost:5173/journey");
    }
    res.redirect("http://localhost:5173/dashboard");
  },
  googleCallback,
);
router.get("/me", authMiddleware, getMe);
router.get("/child", authMiddleware, getChild);

router.post("/Login", LogIn);
router.patch("/journey", authMiddleware, saveJourney);

export default router;
