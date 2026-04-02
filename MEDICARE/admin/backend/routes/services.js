const express = require("express");
const router = express.Router();
const Service = require("../models/Service");
const upload = require("../middleware/upload");

// GET /api/services - List services
router.get("/", async (req, res) => {
  try {
    const services = await Service.find().sort({ createdAt: -1 });
    res.json({ success: true, data: services });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/services/:id - Get single service
router.get("/:id", async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/services - Create service
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, about, price, availability, instructions, slots } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Service name is required" });
    }

    let parsedInstructions = [];
    if (instructions) {
      try {
        parsedInstructions = typeof instructions === "string" ? JSON.parse(instructions) : instructions;
      } catch (e) {
        parsedInstructions = [];
      }
    }

    let parsedSlots = [];
    if (slots) {
      try {
        parsedSlots = typeof slots === "string" ? JSON.parse(slots) : slots;
      } catch (e) {
        parsedSlots = [];
      }
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : "";

    const service = new Service({
      name,
      about: about || "",
      price: Number(price) || 0,
      availability: availability || "available",
      available: availability === "available",
      instructions: parsedInstructions,
      slots: parsedSlots,
      imageUrl,
    });

    await service.save();
    res.status(201).json({ success: true, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// PUT /api/services/:id - Update service
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const updates = { ...req.body };

    if (req.file) {
      updates.imageUrl = `/uploads/${req.file.filename}`;
    }

    if (updates.instructions) {
      try {
        updates.instructions = typeof updates.instructions === "string"
          ? JSON.parse(updates.instructions)
          : updates.instructions;
      } catch (e) {}
    }

    if (updates.slots) {
      try {
        updates.slots = typeof updates.slots === "string"
          ? JSON.parse(updates.slots)
          : updates.slots;
      } catch (e) {}
    }

    if (updates.availability !== undefined) {
      updates.available = updates.availability === "available";
    }

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/services/:id
router.delete("/:id", async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found" });
    }
    res.json({ success: true, message: "Service deleted", data: service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
