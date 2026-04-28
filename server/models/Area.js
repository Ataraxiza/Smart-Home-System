import mongoose from "mongoose";
import EnvironmentLog from "./EnvironmentLog.js";
import Sensor from "./Sensor.js";
import LED from "./Led.js";
import TempLimit from "./TempLimit.js";
import LightLimit from "./LightLimit.js";

const areaSchema = new mongoose.Schema({
    areaName: { type: String, required: true, trim: true },
    appliancesNum: { type: Number, default: 0 },
    systemID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SmartHomeSystem",
        required: false
    }
});

/* -------------------------------------------------------------------------- */
/*                            DELETE MIDDLEWARE                               */
/* --------------------------------------------------------------------------*/
areaSchema.pre("findOneAndDelete", async function (next) {
    try {
        const area = await this.model.findOne(this.getQuery());
        if (!area) return next();

        const areaId = area._id;

        // 1️⃣ Delete environment logs
        await EnvironmentLog.deleteMany({ areaID: areaId });

        // 2️⃣ Find sensors in this area
        const sensors = await Sensor.find({ areaID: areaId }).select("_id");
        const sensorIds = sensors.map(s => s._id);

        // 3️⃣ Delete LEDs related to sensors
        if (sensorIds.length > 0) {
            await LED.deleteMany({ sensorID: { $in: sensorIds } });
        }

        // 4️⃣ Delete sensors
        await Sensor.deleteMany({ areaID: areaId });

        // 5️⃣ Delete limits
        await TempLimit.deleteMany({ areaID: areaId });
        await LightLimit.deleteMany({ areaID: areaId });

        next();
    } catch (err) {
        next(err);
    }
});

const Area = mongoose.model("Area", areaSchema);
export default Area;
