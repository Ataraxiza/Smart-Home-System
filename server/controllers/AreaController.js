import Area from "../models/Area.js";
import TempLimit from "../models/TempLimit.js";
import LightLimit from "../models/LightLimit.js";

/* -------------------------------------------------------------------------- */
/*                          🔹 VALIDATION UTILITIES                           */
/* -------------------------------------------------------------------------- */
const filterValidLimits = {
    temp: (limits = []) =>
        limits.filter(
            (l) => l.time && l.value !== null && l.value !== ""
        ),

    light: (limits = []) =>
        limits.filter(
            (l) =>
                l.time &&
                (
                    (l.lowerValue !== null && l.lowerValue !== "") ||
                    (l.upperValue !== null && l.upperValue !== "")
                )
        ),

};

/* -------------------------------------------------------------------------- */
/*                               🔹 CREATE AREA                              */
/* --------------------------------------------------------------------------*/
export const createArea = async (req, res) => {
    try {
        const { areaName, temperatureLimits = [], lightLimits = [] } = req.body;

        if (!areaName?.trim()) {
            return res.status(400).json({ message: "areaName is required" });
        }

        const newArea = new Area({
            areaName: areaName.trim(),
        });
        await newArea.save();

        const validTemp = filterValidLimits.temp(temperatureLimits);
        const validLight = filterValidLimits.light(lightLimits);

        const tempLimitDocs = validTemp.length
            ? await TempLimit.insertMany(
                validTemp.map((limit) => ({
                    ...limit,
                    areaID: newArea._id,
                }))
            )
            : [];

        const lightLimitDocs = validLight.length
            ? await LightLimit.insertMany(
                validLight.map((limit) => ({
                    ...limit,
                    areaID: newArea._id,
                }))
            )
            : [];

        res.status(201).json({
            ...newArea.toObject(),
            temperatureLimits: tempLimitDocs,
            lightLimits: lightLimitDocs,
        });
    } catch (err) {
        console.error("❌ Error creating area:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                               🔹 UPDATE AREA                              */
/* --------------------------------------------------------------------------*/
export const updateArea = async (req, res) => {
    try {
        const { id } = req.params;
        const { areaName, appliancesNum, temperatureLimits = [], lightLimits = [] } =
            req.body;

        const updated = await Area.findByIdAndUpdate(
            id,
            { areaName, appliancesNum },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Area not found" });
        }

        await TempLimit.deleteMany({ areaID: id });
        await LightLimit.deleteMany({ areaID: id });

        const validTemp = filterValidLimits.temp(temperatureLimits);
        const validLight = filterValidLimits.light(lightLimits);

        const tempLimitDocs = validTemp.length
            ? await TempLimit.insertMany(
                validTemp.map((limit) => ({
                    ...limit,
                    areaID: id,
                }))
            )
            : [];

        const lightLimitDocs = validLight.length
            ? await LightLimit.insertMany(
                validLight.map((limit) => ({
                    ...limit,
                    areaID: id,
                }))
            )
            : [];

        res.status(200).json({
            ...updated.toObject(),
            temperatureLimits: tempLimitDocs,
            lightLimits: lightLimitDocs,
        });
    } catch (err) {
        console.error("❌ Error updating area:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 GET AREAS                               */
/* --------------------------------------------------------------------------*/
export const getAreas = async (req, res) => {
    try {
        const areas = await Area.find();

        const results = await Promise.all(
            areas.map(async (area) => {
                const tempLimits = await TempLimit.find({ areaID: area._id });
                const lightLimits = await LightLimit.find({ areaID: area._id });
                return {
                    ...area.toObject(),
                    temperatureLimits: tempLimits,
                    lightLimits: lightLimits,
                };
            })
        );

        res.status(200).json(results);
    } catch (err) {
        console.error("❌ Error fetching areas:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                               🔹 DELETE AREA                              */
/* --------------------------------------------------------------------------*/
export const deleteArea = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Area.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "Area not found" });
        }

        await TempLimit.deleteMany({ areaID: id });
        await LightLimit.deleteMany({ areaID: id });

        res.status(200).json({ message: "Area deleted successfully" });
    } catch (err) {
        console.error("❌ Error deleting area:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 GET AREA BY ID                          */
/* --------------------------------------------------------------------------*/
export const getAreaById = async (req, res) => {
    try {
        const { id } = req.params;
        const area = await Area.findById(id);

        if (!area) {
            return res.status(404).json({ message: "Area not found" });
        }

        const temperatureLimits = await TempLimit.find({ areaID: id });
        const lightLimits = await LightLimit.find({ areaID: id });

        res.status(200).json({
            ...area.toObject(),
            temperatureLimits,
            lightLimits,
        });
    } catch (err) {
        console.error("❌ Error fetching area:", err);
        res.status(500).json({ message: "Server error" });
    }
};