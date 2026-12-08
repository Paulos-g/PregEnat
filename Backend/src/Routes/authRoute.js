import express from "express";
import {
  register,
  googleCallback,
  getMe,
  logout,
  LogIn,
  getChild,
  saveJourney,
  googleLogin,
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
    failureRedirect: "https://pregenat.vercel.app/login",
  }),

  googleCallback,
);

router.get("/me", authMiddleware, getMe);
router.post("/logout", logout);
router.get("/child", authMiddleware, getChild);

router.post("/Login", LogIn);
router.post("/Login/google", googleLogin);
router.patch("/journey", authMiddleware, saveJourney);

export default router;
