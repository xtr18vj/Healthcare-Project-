const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialization: { type: String, default: "" },
    experience: { type: String, default: "" },
    qualifications: { type: String, default: "" },
    location: { type: String, default: "" },
    about: { type: String, default: "" },
    fee: { type: Number, default: 0 },
    success: { type: String, default: "" },
    patients: { type: String, default: "" },
    rating: { type: Number, default: 0, min: 1, max: 5 },
    availability: { type: String, enum: ["Available", "Unavailable"], default: "Available" },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // schedule: { "YYYY-MM-DD": ["HH:MM AM", ...], ... }
    schedule: { type: mongoose.Schema.Types.Mixed, default: {} },
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Doctor", doctorSchema);
