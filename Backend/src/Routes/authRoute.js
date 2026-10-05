import express from "express";
import {
  register,
  googleCallback,
  getMe,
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
  }),
  googleCallback,
);
router.get("/me", authMiddleware, getMe);
export default router;
