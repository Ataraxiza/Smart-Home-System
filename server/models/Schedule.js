import mongoose from "mongoose";

const scheduleSchema = new mongoose.Schema({
    scheduleName: { type: String, required: true, trim: true },
    instruction: { type: String, required: true },
    condition: { type: String },
    time: { type: String }
});

const Schedule = mongoose.model("Schedule", scheduleSchema);

export default Schedule;
