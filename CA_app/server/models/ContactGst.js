// server/models/ContactGst.js
import mongoose from "mongoose";

const contactGstSchema = new mongoose.Schema(
  {
    referenceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    whatsapp: {
      type: String,
      required: [true, "WhatsApp number is required"],
      trim: true,
    },
    businessType: {
      type: String,
      required: true,
      default: "Small Business (SME)",
    },
    service: {
      type: String,
      required: true,
      default: "GST Return Filing",
    },
    calculation: {
      fromCalculator: { type: Boolean, default: false },
      amount: { type: Number, default: 0 },
      gstRate: { type: Number, default: 0 },
      mode: { type: String, enum: ["exclusive", "inclusive", ""], default: "" },
      gross: { type: Number, default: 0 },
    },
    status: {
      type: String,
      enum: ["New", "Contacted", "Closed"],
      default: "New",
    },
  },
  {
    timestamps: true,
    collection: "contact_gst",
  }
);

const ContactGst = mongoose.model("ContactGst", contactGstSchema);
export default ContactGst;