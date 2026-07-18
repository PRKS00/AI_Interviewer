import express from "express";

import cors from "cors";

import dotenv from "dotenv";

import interviewRoutes from "./routes/interviewRoutes.js";

dotenv.config();

const app = express();

// MIDDLEWARE

app.use(cors());

app.use(express.json());

// ROUTES

app.use("/api/interview", interviewRoutes);

// TEST ROUTE

app.get("/", (req, res) => {
  res.send("API Running");
});

// SERVER

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
