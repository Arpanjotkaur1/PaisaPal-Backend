import express from "express";
const router = express.Router();

router.post("/advice", (req, res) => {
  res.json({ response: "🤖 AI endpoint reachable (demo) — Gemini will be added later." });
});

export default router;

