const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    about: { type: String, default: "" },
    price: { type: Number, default: 0 },
    availability: { type: String, enum: ["available", "unavailable"], default: "available" },
    available: { type: Boolean, default: true },
    instructions: [{ type: String }],
    slots: [{ type: String }], // stored as formatted strings: "DD Mon YYYY • HH:MM AM"
    imageUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", serviceSchema);
