import mongoose from "mongoose";
import Area from "./Area.js";

const applianceSchema = new mongoose.Schema({
    iotName: { type: String, required: true, trim: true },
    type: {
        type: String,
        enum: ["light", "fan"],
        required: true
    },
    apiURL: { type: String },
    confirmAPIURL: { type: String },
    systemID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SmartHomeSystem",
        required: false
    },
    areaID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Area",
        required: true
    },
    scheduleID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Schedule"
    },
    dailySchedule: { type: Boolean, default: false }
});

/* -------------------------------------------------------------------------- */
/*                           CREATE MIDDLEWARE                                */
/* -------------------------------------------------------------------------- */
applianceSchema.pre("save", async function (next) {
    if (!this.isNew) return next();

    const area = await Area.findById(this.areaID);
    if (!area) return next(new Error("Area not found"));

    area.appliancesNum += 1;
    await area.save();

    next();
});

/* -------------------------------------------------------------------------- */
/*                         UPDATE MIDDLEWARE                                  */
/* -------------------------------------------------------------------------- */
applianceSchema.pre("findOneAndUpdate", async function (next) {
    const update = this.getUpdate();
    if (!update?.areaID && !update?.$set?.areaID) return next();

    const newAreaId = update.areaID || update.$set.areaID;

    const oldAppliance = await this.model.findOne(this.getQuery());
    if (!oldAppliance) return next();

    // Same area → nothing to change
    if (oldAppliance.areaID.toString() === newAreaId.toString()) {
        return next();
    }

    const oldArea = await Area.findById(oldAppliance.areaID);
    const newArea = await Area.findById(newAreaId);

    if (oldArea) {
        oldArea.appliancesNum -= 1;
        await oldArea.save();
    }

    if (newArea) {
        newArea.appliancesNum += 1;
        await newArea.save();
    }

    next();
});

/* -------------------------------------------------------------------------- */
/*                          DELETE MIDDLEWARE                                 */
/* -------------------------------------------------------------------------- */
applianceSchema.pre("findOneAndDelete", async function (next) {
    const appliance = await this.model.findOne(this.getQuery());
    if (!appliance) return next();

    const area = await Area.findById(appliance.areaID);
    if (area) {
        area.appliancesNum -= 1;
        await area.save();
    }

    next();
});

const Appliance = mongoose.model("Appliance", applianceSchema);
export default Appliance;
