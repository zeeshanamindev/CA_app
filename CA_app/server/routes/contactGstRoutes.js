// server/routes/contactGstRoutes.js
import express from "express";
import ContactGst from "../models/ContactGst.js";

const router = express.Router();

// POST: /api/contact-gst (Form data save karne ke liye)
router.post("/", async (req, res) => {
  try {
    const { fullName, whatsapp, businessType, service, calculation } = req.body;

    if (!fullName || !whatsapp) {
      return res.status(400).json({
        success: false,
        message: "Full Name and WhatsApp number are required.",
      });
    }

    const referenceId = `VR-${Math.floor(100000 + Math.random() * 900000)}`;

    const newEntry = new ContactGst({
      referenceId,
      fullName,
      whatsapp,
      businessType,
      service,
      calculation: calculation || { fromCalculator: false },
    });

    const savedData = await newEntry.save();

    return res.status(201).json({
      success: true,
      message: "GST consultation request saved successfully.",
      referenceId: savedData.referenceId,
      data: savedData,
    });
  } catch (error) {
    console.error("Error saving contact_gst:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while saving request.",
      error: error.message,
    });
  }
});

// GET: /api/contact-gst (Admin panel mein list dekhne ke liye)
router.get("/", async (req, res) => {
  try {
    const list = await ContactGst.find().sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: list.length,
      data: list,
    });
  } catch (error) {
    console.error("Error fetching contact_gst:", error);
    return res.status(500).json({
      success: false,
      message: "Server error while fetching records.",
    });
  }
});

// PATCH: /api/contact-gst/:id/status (Status update karne ke liye)
router.patch("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await ContactGst.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!updated) {
      return res.status(404).json({ success: false, message: "Record not found." });
    }
    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error("Error updating contact_gst status:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE: /api/contact-gst/:id (Record delete karne ke liye)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await ContactGst.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Record not found." });
    }
    return res.status(200).json({ success: true, message: "Record deleted." });
  } catch (error) {
    console.error("Error deleting contact_gst:", error);
    return res.status(500).json({ success: false, message: error.message });
  }
});

export default router;