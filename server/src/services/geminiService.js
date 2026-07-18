import dotenv from "dotenv";

dotenv.config();

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export const askGemini = async (prompt, systemPrompt) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",

      contents: prompt,

      config: {
        systemInstruction: systemPrompt,
      },
    });

    return response.text;
  } catch (error) {
    console.log(error);

    return `
{
  "question":
  "Tell me about yourself"
}
`;
  }
};
