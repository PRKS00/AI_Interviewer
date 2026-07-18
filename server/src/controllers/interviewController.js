import { askGemini } from "../services/geminiService.js";

import { getSystemPrompt } from "../prompts/systemPrompt.js";

import { parseAIResponse } from "../utils/jsonParser.js";

// ---------------- START INTERVIEW ----------------
export const startInterview = async (req, res) => {
  try {
    const { subject, topics, difficulty } = req.body;

    const systemPrompt = getSystemPrompt(subject, topics, difficulty);

    const prompt = `
Start the technical interview.

Ask ONE technical interview question ONLY from:

Subject:
${subject}

Topics:
${topics}

Difficulty:
${difficulty}

Return JSON format:

{
  "question": "string"
}
`;

    const response = await askGemini(prompt, systemPrompt);

    const parsed = parseAIResponse(response);

    res.json({
      success: true,
      evaluation: parsed,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
// ---------------- EVALUATE ANSWER ----------------

export const evaluateAnswer = async (req, res) => {
  try {
    const { subject, topics, difficulty, question, answer } = req.body;

    const systemPrompt = getSystemPrompt(subject, topics, difficulty);

    const prompt = `
Subject:
${subject}

Topics:
${topics}

Difficulty:
${difficulty}

Interview Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer.

Then ask the NEXT technical question ONLY from the selected topics.

Return ONLY JSON:

{
  "score": number,
  "feedback": "string",
  "timeComplexity": "string",
  "spaceComplexity": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "nextQuestion": "string"
}
`;

    const response = await askGemini(prompt, systemPrompt);

    const parsed = parseAIResponse(response);

    res.json({
      success: true,
      evaluation: parsed,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
