import express from "express";
import connectDB from "./Config/db.js";
import "dotenv/config";
import { setServers } from "node:dns/promises";
import authRoute from "./Routes/authRoute.js";
import cookieParser from "cookie-parser";
import passport from "passport";
try {
  setServers(["1.1.1.1", "8.8.8.8"]); // used because the DNS resolver of windows is unable to resolve the mongodb domain.
} catch (err) {
  console.warn("DNS setServers warning:", err.message);
}

// dotenv.config(); // to make the env key work here

const app = express();

app.use(express.json());

app.use(cookieParser());

app.use(passport.initialize());

const port = 5000;

connectDB();

app.get("/", (req, res) => {
  res.send(`Hello from backend ${port}`);
});

app.use("/api/auth", authRoute);
app.use("/api/auth", authRoute);
app.use("/api/auth", authRoute);

app.listen(port, () => console.log(`serve started on port ${port}`));
