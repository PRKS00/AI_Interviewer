import express from "express";

import {
  startInterview,
  evaluateAnswer,
} from "../controllers/interviewController.js";

const router = express.Router();

// START INTERVIEW
router.post("/start", startInterview);

// EVALUATE ANSWER
router.post("/evaluate", evaluateAnswer);

export default router;
