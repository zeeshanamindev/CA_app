import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true, default: "" },
    meetingMode: {
      type: String,
      enum: ["Google Meet", "Phone call"],
      required: true,
    },
    role: {
      type: String,
      enum: [
        "Business owner",
        "Startup founder",
        "NRI",
        "Salaried Individual",
        "Other",
      ],
      default: "Business owner",
    },
    helpWith: { type: String, trim: true, default: "" },
    deadlineDate: { type: String, trim: true, default: "" },
    date: { type: String, required: true }, // YYYY-MM-DD (IST)
    timeSlot: { type: String, required: true }, // e.g. "9:30 am"
    durationMinutes: { type: Number, default: 15 },
    timezone: { type: String, default: "Asia/Kolkata" },
    status: {
      type: String,
      enum: ["booked", "completed", "cancelled"],
      default: "booked",
    },
  },
  { timestamps: true }
);

appointmentSchema.index(
  { date: 1, timeSlot: 1 },
  { unique: true, partialFilterExpression: { status: "booked" } }
);

export default mongoose.model("Appointment", appointmentSchema);