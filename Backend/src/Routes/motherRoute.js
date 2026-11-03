import express from "express";
import { postMother } from "../Controllers/MotherController.js";
import { authMiddleware } from "../Middleware/authMiddleware.js";
const router = express.Router();

router.use(authMiddleware);
router.post("/mother-journey", postMother);

export default router;
