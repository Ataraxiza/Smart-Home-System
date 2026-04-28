import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userName: { type: String, required: true, trim: true },
    password: { type: String, required: true, trim: true },
    role: {
        type: String,
        enum: ["admin", "user"],
        default: "user"
    },
    iotUserName: { type: String, trim: true },
    iotKey: { type: String, trim: true },
    systemID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SmartHomeSystem", required: true
    }
});

const User = mongoose.model("User", userSchema);

export default User;
