// routes/ai.js
import express from "express";
const router = express.Router();

// simple test endpoint
router.post("/advice", (req, res) => {
  res.json({ response: "AI endpoint reachable (demo) - replace with real Gemini call later." });
});

export default router;
