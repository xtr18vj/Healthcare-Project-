const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");
const upload = require("../middleware/upload");

// GET /api/doctors - List all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.json({ success: true, data: doctors });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/doctors/:id - Get single doctor
router.get("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
    res.json({ success: true, data: doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/doctors - Create doctor
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const {
      name,
      specialization,
      experience,
      qualifications,
      location,
      about,
      fee,
      success,
      patients,
      rating,
      availability,
      email,
      password,
      schedule,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: "Name, email and password are required" });
    }

    // Check duplicate email
    const existing = await Doctor.findOne({ email });
    if (existing) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    let parsedSchedule = {};
    if (schedule) {
      try {
        parsedSchedule = typeof schedule === "string" ? JSON.parse(schedule) : schedule;
      } catch (e) {
        parsedSchedule = {};
      }
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const doctor = new Doctor({
      name,
      specialization: specialization || "",
      experience: experience || "",
      qualifications: qualifications || "",
      location: location || "",
      about: about || "",
      fee: Number(fee) || 0,
      success: success || "",
      patients: patients || "",
      rating: Number(rating) || 0,
      availability: availability || "Available",
      email,
      password,
      schedule: parsedSchedule,
      imageUrl,
    });

    await doctor.save();
    res.status(201).json({ success: true, data: doctor });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: "Email already exists" });
    }
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/doctors/:id - Update doctor
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const updates = { ...req.body };
    delete updates.password; // don't update password via this route

    if (req.file) {
      updates.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (updates.schedule) {
      try {
        updates.schedule = typeof updates.schedule === "string" ? JSON.parse(updates.schedule) : updates.schedule;
      } catch (e) {}
    }

    const doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
    res.json({ success: true, data: doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/doctors/:id - Delete doctor
router.delete("/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ success: false, message: "Doctor not found" });
    res.json({ success: true, message: "Doctor deleted", data: doctor });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
