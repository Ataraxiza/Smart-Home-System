import mongoose from "mongoose";

const environmentLogSchema = new mongoose.Schema({
    timestamp: { type: Date, default: Date.now },
    value: { type: Number, required: true },
    type: {
        type: String,
        enum: ["light", "temp"],
        required: true
    },
    status: {
        type: String,
        enum: ["low", "normal", "warning", "critical"],
        default: "normal"
    },
    areaID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Area",
        required: true
    }
});

const EnvironmentLog = mongoose.model("EnvironmentLog", environmentLogSchema);

export default EnvironmentLog;
