const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema(
  {
    patientName: { type: String, required: true },
    age: { type: String, default: "" },
    gender: { type: String, default: "" },
    mobile: { type: String, default: "" },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor" },
    doctorName: { type: String, default: "" },
    speciality: { type: String, default: "General" },
    date: { type: String, required: true },   // "YYYY-MM-DD"
    time: { type: String, required: true },    // "HH:MM AM/PM"
    fee: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["Pending", "Completed", "Canceled"],
      default: "Pending",
    },
    payment: {
      status: { type: String, default: "Pending" },
      amount: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Appointment", appointmentSchema);
