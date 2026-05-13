import mongoose from "mongoose";

const applicantSchema = new mongoose.Schema({
    name: String,
    email: String,
    branch: String,
    year: String,
    skills: String,
    reason: String,
    selected: { type: Boolean, default: false },
    position: { type: String, default: "" }
});

export default mongoose.model("Applicant", applicantSchema);
