import express from "express";
import Applicant from "../models/Applicant.js";

const router = express.Router();

// Receive data from Google Form
router.post("/", async (req, res) => {
    console.log("🔹 Received form submission:", req.body);

    try {
        const applicant = new Applicant(req.body);
        await applicant.save();
        res.status(200).json({ success: true });
    } catch (err) {
        console.error("❌ Error saving to DB:", err.message);
        res.status(500).json({ error: err.message });
    }
});

// Get all applicants
router.get("/", async (req, res) => {
    const data = await Applicant.find();
    res.json(data);
});

// Update selection
router.put("/:id", async (req, res) => {
    const { selected, position } = req.body;
    await Applicant.findByIdAndUpdate(req.params.id, { selected, position });
    res.json({ success: true });
});

export default router;
