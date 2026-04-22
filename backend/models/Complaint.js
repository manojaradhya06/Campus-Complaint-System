import mongoose from "mongoose";

const complaintSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    studentId: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    anonymous: {
        type: Boolean,
        default: false
    },
    supports: {
        type: Number,
        default: 0
    },
    status: {
        type: String,
        default: "Pending"
    },
    priority: {
        type: String,
        default: "Medium"
    },
    submittedAt: {
        type: Date,
        default: Date.now
    }
});

export default mongoose.model("Complaint", complaintSchema);