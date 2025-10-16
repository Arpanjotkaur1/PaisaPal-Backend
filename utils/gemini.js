// utils/gemini.js
import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function analyzeReceiptText(text) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `
  You are a financial assistant. Extract structured data from this receipt text:
  "${text}"
  
  Respond ONLY in JSON format:
  {
    "amount": number,
    "category": string,
    "note": string,
    "date": string
  }`;

  const result = await model.generateContent(prompt);
  const response = await result.response.text();

  try {
    return JSON.parse(response);
  } catch (err) {
    return { error: "Invalid JSON from AI", raw: response };
  }
}
