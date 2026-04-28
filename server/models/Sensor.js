import mongoose from "mongoose";

const sensorSchema = new mongoose.Schema({
    iotName: { type: String, required: true, trim: true },
    type: {
        type: String,
        enum: ["lightSensor", "tempSensor"],
        required: true
    },
    apiURL: { type: String },
    systemID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SmartHomeSystem",
        required: false
    },
    areaID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Area", required: true
    }
});

const Sensor = mongoose.model("Sensor", sensorSchema);

export default Sensor;
