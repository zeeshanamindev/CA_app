import { Router } from "express";
import Inquiry from "../models/Inquiry.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();

// Public: Contact Us form submission
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, phone, service, topic, message } = req.body;
    if (![firstName, email, message].every((value) => typeof value === "string" && value.trim())) {
      return res
        .status(400)
        .json({ message: "firstName, email, and message are required" });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({ message: "Enter a valid email address" });
    }

    const inquiry = await Inquiry.create({
      firstName: firstName.trim(),
      lastName: typeof lastName === "string" ? lastName.trim() : "",
      email: email.trim(),
      phone: typeof phone === "string" ? phone.trim() : "",
      service: typeof service === "string" ? service.trim() : (typeof topic === "string" ? topic.trim() : "General Inquiry"),
      message: message.trim(),
    });

    res.status(201).json({ id: inquiry._id, message: "Inquiry submitted" });
  } catch (err) {
    console.error("Failed to save inquiry:", err.message);
    res.status(500).json({ message: "Failed to save inquiry" });
  }
});

// Admin: Fetch all inquiries
router.get("/", requireAdminKey, async (req, res) => {
  try {
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch inquiries" });
  }
});

// Admin: Update status
router.patch("/:id/status", requireAdminKey, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Inquiry.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Invalid update" });
  }
});

// Admin: Delete inquiry
router.delete("/:id", requireAdminKey, async (req, res) => {
  try {
    const deleted = await Inquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

export default router;
