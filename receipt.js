// routes/receipt.js
import express from "express";
const router = express.Router();

// demo upload endpoint (we'll add multer+OCR later)
router.post("/upload", (req, res) => {
  res.json({ ok: true, message: "Receipt endpoint reachable (demo)." });
});

export default router;
