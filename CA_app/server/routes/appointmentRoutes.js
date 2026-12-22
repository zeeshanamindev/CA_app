import { Router } from "express";
import Appointment from "../models/Appointment.js";
import { requireAdminKey } from "../middleware/adminAuth.js";

const router = Router();

// Public: Fetch already booked slots for a date so UI can disable them
router.get("/booked-slots", async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: "date is required" });

    const booked = await Appointment.find({ date, status: "booked" }).select(
      "timeSlot -_id"
    );
    res.json({ bookedSlots: booked.map((b) => b.timeSlot) });
  } catch (err) {
    res.status(500).json({ message: "Failed to load slots" });
  }
});

// Public: Create appointment
router.post("/", async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      meetingMode,
      role,
      helpWith,
      deadlineDate,
      date,
      timeSlot,
    } = req.body;

    if (!name || !email || !meetingMode || !date || !timeSlot) {
      return res
        .status(400)
        .json({ message: "Name, email, meeting mode, date, and time are required" });
    }

    const exists = await Appointment.findOne({
      date,
      timeSlot,
      status: "booked",
    });
    if (exists) {
      return res
        .status(409)
        .json({ message: "This time slot is already booked. Choose another." });
    }

    const created = await Appointment.create({
      name,
      email,
      phone,
      meetingMode,
      role,
      helpWith,
      deadlineDate,
      date,
      timeSlot,
    });

    res.status(201).json({ appointment: created });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: "Slot just got booked." });
    }
    res.status(500).json({ message: "Failed to schedule appointment" });
  }
});

// Admin: List appointments
router.get("/", requireAdminKey, async (req, res) => {
  try {
    const list = await Appointment.find().sort({ date: 1, createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
});

// Admin: Update status
router.patch("/:id/status", requireAdminKey, async (req, res) => {
  try {
    const updated = await Appointment.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: "Invalid update" });
  }
});

// Admin: Delete appointment
router.delete("/:id", requireAdminKey, async (req, res) => {
  try {
    const deleted = await Appointment.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ message: "Invalid ID" });
  }
});

export default router;