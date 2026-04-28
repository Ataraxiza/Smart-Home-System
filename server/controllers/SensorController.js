import Sensor from "../models/Sensor.js";
import EnvironmentLog from "../models/EnvironmentLog.js";

/* -------------------------------------------------------------------------- */
/*                                🔹 CREATE SENSOR                            */
/* -------------------------------------------------------------------------- */
export const createSensor = async (req, res) => {
    try {
        const { iotName, type, apiURL, areaID } = req.body;

        if (!iotName || !type || !areaID) {
            return res.status(400).json({ message: "iotName, type, and areaID are required" });
        }

        const newSensor = new Sensor({
            iotName,
            type,
            apiURL,
            areaID,
        });

        await newSensor.save();
        res.status(201).json(newSensor);
    } catch (err) {
        console.error("❌ Error creating sensor:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                      🔹 GET SENSOR BY AREA ID + TYPE                       */
/* -------------------------------------------------------------------------- */
export const getSensorByAreaAndType = async (req, res) => {
    try {
        const { areaID } = req.params;
        const { type } = req.query;

        const sensor = await Sensor.findOne({ areaID, type }).populate("areaID", "areaName");

        if (!sensor) {
            return res.status(404).json({ message: "Sensor not found for this area and type" });
        }

        res.status(200).json(sensor);
    } catch (err) {
        console.error("❌ Error fetching sensor by areaID and type:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 UPDATE SENSOR                            */
/* -------------------------------------------------------------------------- */
export const updateSensor = async (req, res) => {
    try {
        const { id } = req.params;
        const { iotName, type, apiURL, areaID } = req.body;

        const updated = await Sensor.findByIdAndUpdate(
            id,
            { iotName, type, apiURL, areaID },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Sensor not found" });
        }

        res.status(200).json(updated);
    } catch (err) {
        console.error("❌ Error updating sensor:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 DELETE SENSOR                            */
/* -------------------------------------------------------------------------- */
export const deleteSensor = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await Sensor.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "Sensor not found" });
        }

        res.status(200).json({ message: "Sensor deleted successfully" });
    } catch (err) {
        console.error("❌ Error deleting sensor:", err);
        res.status(500).json({ message: "Server error" });
    }
};