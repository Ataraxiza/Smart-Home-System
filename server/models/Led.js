import mongoose from "mongoose";

const ledSchema = new mongoose.Schema({
    iotName: { type: String, required: true, trim: true },
    type: { type: String, enum: ["LED"], default: "LED", required: true },
    apiURL: { type: String },
    systemID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SmartHomeSystem",
        required: false
    },
    sensorID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sensor",
        required: true
    }
});

const LED = mongoose.model("LED", ledSchema);

export default LED;
