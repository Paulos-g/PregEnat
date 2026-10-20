import express from "express";
import {
  PostBabyCare,
  recordChildGrowth,
} from "../Controllers/Babycare.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.post("/child/journey", authMiddleware, PostBabyCare);
router.post("/child/growth", authMiddleware, recordChildGrowth);
export default router;
