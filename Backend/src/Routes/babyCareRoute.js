import express from "express";
import {
  PostBabyCare,
  getChildNutrition,
  recordChildGrowth,
} from "../Controllers/Babycare.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.post("/child/journey", authMiddleware, PostBabyCare);
router.post("/child/growth", authMiddleware, recordChildGrowth);
router.get("/child/nutrition", authMiddleware, getChildNutrition);
export default router;
