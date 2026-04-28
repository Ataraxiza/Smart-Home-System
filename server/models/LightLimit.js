import mongoose from "mongoose";

const lightLimitSchema = new mongoose.Schema(
    {
        upperValue: { type: Number, },
        lowerValue: { type: Number, },
        time: { type: String, },
        areaID: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Area",
            required: true,
        },
    },
    { timestamps: true }
);

const LightLimit = mongoose.model("LightLimit", lightLimitSchema);

export default LightLimit;