import express from "express";
import { postMother } from "../Controllers/MotherController";

const router = express.Router();

router.post("/mother-journey", postMother);

export default router;
