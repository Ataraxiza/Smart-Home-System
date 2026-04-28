import mongoose from "mongoose";

const tempLimitSchema = new mongoose.Schema(
    {
        value: { type: Number, },
        time: { type: String, },
        areaID: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Area",
            required: true,
        },
    },
);

const TempLimit = mongoose.model("TempLimit", tempLimitSchema);

export default TempLimit;