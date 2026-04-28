import EnvironmentLog from "../models/EnvironmentLog.js";

/* -------------------------------------------------------------------------- */
/*                        🔹 CREATE ENVIRONMENT LOG                           */
/* -------------------------------------------------------------------------- */
export const saveEnvironmentLog = async (req, res) => {
    try {
        const { value, type, areaID, status } = req.body;

        // Validate required fields
        if (typeof value !== "number" || !type || !areaID || !status) {
            return res.status(400).json({
                message: "value (number), type, status, and areaID are required",
            });
        }

        // Validate type enum
        if (!["light", "temp"].includes(type)) {
            return res.status(400).json({
                message: "type must be either 'light' or 'temp'",
            });
        }

        // Validate status enum
        if (!["low", "normal", "warning", "critical"].includes(status)) {
            return res.status(400).json({
                message: "status must be one of: low, normal, warning, critical",
            });
        }

        // Create new environment log
        const newLog = new EnvironmentLog({
            value,
            type,
            areaID,
            status,
            timestamp: new Date(),
        });

        await newLog.save();

        res.status(201).json({
            message: "Environment log created successfully",
            data: newLog,
        });
    } catch (err) {
        console.error("❌ Error creating environment log:", err);
        res.status(500).json({
            message: "Server error while creating environment log",
        });
    }
};

/* -------------------------------------------------------------------------- */
/*             🔹 GET ENVIRONMENT LOGS BY AREA ID AND TYPE                    */
/* -------------------------------------------------------------------------- */
export const getEnvironmentLogsByAreaAndType = async (req, res) => {
    try {
        const { areaID, type } = req.params;

        const logs = await EnvironmentLog.find({ areaID, type })
            .sort({ timestamp: -1 }) // Sort logs by timestamp in descending order
            .limit(100); // Limit results to 100

        if (!logs || logs.length === 0) {
            return res.status(404).json({ message: "No logs found for this area and type" });
        }

        res.status(200).json(logs);

    } catch (err) {
        console.error("❌ Error fetching environment logs:", err);
        res.status(500).json({
            message: "Server error while fetching environment logs",
            error: err.message, // Include error message for debugging
            stack: err.stack,   // Optionally include stack trace for debugging
        });
    }
};


/* -------------------------------------------------------------------------- */
/*                🔹 DELETE ALL ENVIRONMENT LOGS BY AREA ID                   */
/* -------------------------------------------------------------------------- */
export const deleteEnvironmentLogsByArea = async (req, res) => {
    try {
        const { areaID } = req.params;

        const result = await EnvironmentLog.deleteMany({ areaID });

        res.status(200).json({
            message: `Deleted ${result.deletedCount} environment logs for areaID: ${areaID}`,
        });
    } catch (err) {
        console.error("❌ Error deleting environment logs by area:", err);
        res.status(500).json({
            message: "Server error while deleting environment logs",
        });
    }
};
