import express from "express";
import connectDB from "./Config/db.js";
import "dotenv/config";
import { setServers } from "node:dns/promises";
import authRoute from "./Routes/authRoute.js";
import cookieParser from "cookie-parser";
import passport from "passport";
import cors from "cors";
import babyCareRoute from "./Routes/babyCareRoute.js";
import motherRoute from "./Routes/motherRoute.js";
import { Scheduler } from "./Jobs/weeklyNutritionJob.js";
import { testEmailConnection } from "./Service/emailService.js";
try {
  setServers(["1.1.1.1", "8.8.8.8"]); // used because the DNS resolver of windows is unable to resolve the mongodb domain.
} catch (err) {
  console.warn("DNS setServers warning:", err.message);
}

// dotenv.config(); // to make the env key work here
const app = express();

const allowedOrigins = ["http://localhost:5173", "https://pregenat.vercel.app"];

app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
); // cors: because browser block request from another port by default and cors allows this port(domain).

app.use(express.json());

app.use(cookieParser());

app.use(passport.initialize());

const port = 5000;

connectDB();

app.get("/", (req, res) => {
  res.send(`Hello from backend ${port}`);
});

//auth routes
app.use("/api/auth", authRoute);

//babycare route
app.use("/api/journey", babyCareRoute);

//Mother route
app.use("/api/journey", motherRoute);
// getNutritionPlan();
Scheduler();
testEmailConnection();
app.listen(port, () => console.log(`server started on port ${port}`));
