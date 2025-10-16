import express from "express";
import multer from "multer";
import Tesseract from "tesseract.js";
import { analyzeReceiptText } from "../utils/gemini.js";
import fs from "fs";

const router = express.Router();

// Temporary upload destination
const upload = multer({ dest: "uploads/" });

// Route: POST /api/receipt/upload
router.post("/upload", upload.single("receipt"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Step 1: OCR extract text
    const imagePath = req.file.path;
    const { data: { text } } = await Tesseract.recognize(imagePath, "eng");

    // Step 2: Pass to Gemini for structured extraction
    const structured = await analyzeReceiptText(text);

    // Delete file after processing
    fs.unlinkSync(imagePath);

    res.json({
      success: true,
      ocrText: text,
      structured,
    });
  } catch (error) {
    console.error("OCR/AI error:", error);
    res.status(500).json({ error: "Failed to process receipt" });
  }
});

export default router;
