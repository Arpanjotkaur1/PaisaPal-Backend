// server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import aiRoutes from "./routes/ai.js";
import receiptRoutes from "./routes/receipt.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Basic test route
app.get("/", (req, res) => {
  res.send("✅ Backend server is running successfully!");
});

// API routes
app.use("/api/ai", aiRoutes);
app.use("/api/receipt", receiptRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
