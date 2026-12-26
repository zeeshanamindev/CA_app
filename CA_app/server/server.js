import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import inquiryRoutes from "./routes/inquiryRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import chatbotRoutes from "./routes/chatbotRoutes.js";
import contactGstRoutes from "./routes/contactGstRoutes.js";
dotenv.config();

const app = express();

// Allow the local Vite app and the deployed frontend. CLIENT_ORIGIN can also
// contain a comma-separated list for preview or custom domains.
const allowedOrigins = [
  "http://localhost:5173",
  "https://ca-app-rouge.vercel.app",
  ...(process.env.CLIENT_ORIGIN || "").split(","),
]
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "x-admin-key"],
    credentials: true,
  })
);

app.use(express.json());
app.use("/api/chat", chatbotRoutes);

// Har request par DB connected hai ya nahi check karein (Vercel serverless ke liye)
app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDB();
    }
    next();
  } catch (err) {
    res.status(500).json({ error: "Database connection failed" });
  }
});

app.get("/api/health", (req, res) => {
  const connected = mongoose.connection.readyState === 1;
  res.status(connected ? 200 : 503).json({
    ok: connected,
    database: connected ? "connected" : "disconnected",
  });
});

app.use("/api/inquiries", inquiryRoutes);
app.use("/api/appointments", appointmentRoutes);

// Vercel invokes the exported Express app as a function. Other hosts (and
// local development) need the server to listen on PORT.
const PORT = process.env.PORT || 5002;
if (!process.env.VERCEL) {
  connectDB()
    .then(() => {
      app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch((err) => {
      console.error("Server startup failed:", err.message);
      process.exit(1);
    });
}
app.use("/api/contact-gst", contactGstRoutes);

export default app;
