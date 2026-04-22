import express from "express";
import Complaint from "../models/Complaint.js";   // FIXED PATH !!!
import auth from "../middleware/auth.js";

const router = express.Router();

/* CREATE complaint */
router.post("/", auth, async (req, res) => {
    try {
        const complaint = new Complaint(req.body);
        await complaint.save();
        res.json({ success: true, complaint });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error });
    }
});

/* GET all complaints */
router.get("/", auth, async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ supports: -1, submittedAt: -1 });
        res.json({ success: true, complaints });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error });
    }
});

/* UPVOTE complaint */
router.put("/:id/support", auth, async (req, res) => {
    try {
        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { $inc: { supports: 1 } }, // increase by 1
            { new: true }
        );

        res.json({ success: true, complaint });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error });
    }
});

/* DELETE complaint (Resolved) */
router.delete("/:id", auth, async (req, res) => {
    try {
        await Complaint.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: "Complaint resolved and deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, error });
    }
});

export default router;
