import express from "express";
import {
  getMotherNutrition,
  postMother,
} from "../Controllers/MotherController.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.use(authMiddleware);
router.post("/mother-journey", postMother);
router.get("/mother/nutrition", getMotherNutrition);

export default router;
