const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");
const User = require("../models/User");

// GET /api/appointments - List appointments
router.get("/", async (req, res) => {
  try {
    const { search, limit = 200 } = req.query;
    let query = {};

    if (search) {
      query = {
        $or: [
          { patientName: { $regex: search, $options: "i" } },
          { doctorName: { $regex: search, $options: "i" } },
          { speciality: { $regex: search, $options: "i" } },
          { mobile: { $regex: search, $options: "i" } },
        ],
      };
    }

    const appointments = await Appointment.find(query)
      .populate("doctorId", "name specialization")
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    res.json({ success: true, appointments });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/appointments/paitents/count - Patient count
router.get("/paitents/count", async (req, res) => {
  try {
    const count = await User.countDocuments({ role: "patient" });
    res.json({ success: true, count });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/appointments - Book appointment
router.post("/", async (req, res) => {
  try {
    const { patientName, age, gender, mobile, doctorId, doctorName, speciality, date, time, fee } = req.body;

    if (!patientName || !date || !time) {
      return res.status(400).json({ success: false, message: "patientName, date and time are required" });
    }

    const appointment = new Appointment({
      patientName,
      age: age || "",
      gender: gender || "",
      mobile: mobile || "",
      doctorId: doctorId || null,
      doctorName: doctorName || "",
      speciality: speciality || "General",
      date,
      time,
      fee: Number(fee) || 0,
    });

    await appointment.save();
    res.status(201).json({ success: true, data: appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/appointments/:id/cancel - Cancel appointment
router.post("/:id/cancel", async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }

    appointment.status = "Canceled";
    await appointment.save();
    res.json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/appointments/:id - Update appointment
router.put("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, appointment });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/appointments/:id
router.delete("/:id", async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: "Appointment not found" });
    }
    res.json({ success: true, message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
