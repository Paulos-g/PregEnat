import express from "express";
import { PostBabyCare } from "../Controllers/Babycare.js";

const router = express.Router();

router.post("/child/journey", PostBabyCare);
export default router;
