import LED from "../models/Led.js";

/* -------------------------------------------------------------------------- */
/*                              🔹 CREATE LED                                 */
/* -------------------------------------------------------------------------- */
export const createLed = async (req, res) => {
    try {
        const { iotName, type, apiURL, confirmAPIURL, sensorID } = req.body;

        if (!iotName || !sensorID) {
            return res.status(400).json({ message: "iotName and sensorID are required" });
        }

        const newLed = new LED({
            iotName,
            type: type || "LED",
            apiURL,
            confirmAPIURL,
            sensorID,
        });

        await newLed.save();
        res.status(201).json(newLed);
    } catch (err) {
        console.error("❌ Error creating LED:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                              🔹 GET LED BY SENSOR ID                       */
/* -------------------------------------------------------------------------- */
export const getLedBySensorId = async (req, res) => {
    try {
        const { sensorID } = req.params;

        const led = await LED.findOne({ sensorID }).populate("sensorID", "iotName type");

        if (!led) {
            return res.status(404).json({ message: "LED not found for this sensor" });
        }

        res.status(200).json(led);
    } catch (err) {
        console.error("❌ Error fetching LED by sensorID:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 UPDATE LED                               */
/* -------------------------------------------------------------------------- */
export const updateLed = async (req, res) => {
    try {
        const { id } = req.params;
        const { iotName, apiURL, confirmAPIURL, sensorID } = req.body;

        const updated = await LED.findByIdAndUpdate(
            id,
            { iotName, apiURL, confirmAPIURL, sensorID },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "LED not found" });
        }

        res.status(200).json(updated);
    } catch (err) {
        console.error("❌ Error updating LED:", err);
        res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                                🔹 DELETE LED                               */
/* -------------------------------------------------------------------------- */
export const deleteLed = async (req, res) => {
    try {
        const { id } = req.params;

        const deleted = await LED.findByIdAndDelete(id);
        if (!deleted) {
            return res.status(404).json({ message: "LED not found" });
        }

        res.status(200).json({ message: "LED deleted successfully" });
    } catch (err) {
        console.error("❌ Error deleting LED:", err);
        res.status(500).json({ message: "Server error" });
    }
};
