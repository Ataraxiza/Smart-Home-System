import mongoose from "mongoose";

const stateLogSchema = new mongoose.Schema({
    timestamp: { type: Date, default: Date.now },
    value: { type: Number, required: true },
    type: {
        type: String,
        enum: ["light", "fan"],
        required: true
    },
    applianceID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Appliance",
        required: true
    }
});

const StateLog = mongoose.model("StateLog", stateLogSchema);

export default StateLog;
