import express from "express";
import { PostBabyCare } from "../Controllers/Babycare.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.post("/child/journey", authMiddleware, PostBabyCare);
export default router;
