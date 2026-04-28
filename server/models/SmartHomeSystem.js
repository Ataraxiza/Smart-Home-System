import mongoose from "mongoose";

const shsSchema = new mongoose.Schema({
    devicesNum: { type: Number, default: 0 },
    areasNum: { type: Number, default: 0 },
    usersNum: { type: Number, default: 1 },
});

const SmartHomeSystem = mongoose.model("SmartHomeSystem", shsSchema);

export default SmartHomeSystem;