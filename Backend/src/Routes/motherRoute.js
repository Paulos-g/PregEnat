import express from "express";
import {
  getMotherBodyChanges,
  getMother,
  getMotherNutrition,
  postMother,
} from "../Controllers/MotherController.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.use(authMiddleware);
router.get("/mother", getMother);
router.get("/mother/body-changes", getMotherBodyChanges);
router.post("/mother-journey", postMother);
router.get("/mother/nutrition", getMotherNutrition);

export default router;
