import Appliance from "../models/Appliance.js";

/* -------------------------------------------------------------------------- */
/*                               🔹 CREATE APPLIANCE                         */
/* --------------------------------------------------------------------------*/
export const createAppliance = async (req, res) => {
    try {
        const { iotName, type, systemID, areaID } = req.body;

        // Create new appliance
        const newAppliance = new Appliance({
            iotName,
            type,
            systemID,
            areaID
        });

        await newAppliance.save();
        return res.status(201).json({ message: "Appliance created successfully", appliance: newAppliance });
    } catch (error) {
        console.error("Error creating appliance:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                               🔹 GET ALL APPLIANCES                       */
/* --------------------------------------------------------------------------*/
export const getAllAppliances = async (req, res) => {
    try {
        const appliances = await Appliance.find().populate("areaID scheduleID");
        return res.status(200).json(appliances);
    } catch (error) {
        console.error("Error fetching appliances:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                          🔹 GET APPLIANCE BY ID                           */
/* --------------------------------------------------------------------------*/
export const getApplianceById = async (req, res) => {
    const { id } = req.params;

    try {
        const appliance = await Appliance
            .findById(id)
            .populate("areaID scheduleID");

        if (!appliance) {
            return res.status(404).json({ message: "Appliance not found" });
        }

        return res.status(200).json(appliance);
    } catch (error) {
        console.error("Error fetching appliance by ID:", error);

        // Handle invalid ObjectId explicitly
        if (error.name === "CastError") {
            return res.status(400).json({ message: "Invalid appliance ID" });
        }

        return res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                          🔹 GET APPLIANCES BY AREA ID                     */
/* --------------------------------------------------------------------------*/
export const getAppliancesByAreaId = async (req, res) => {
    const { areaId } = req.params;

    try {
        const appliances = await Appliance.find({ areaID: areaId })
            .populate("areaID scheduleID");

        if (!appliances || appliances.length === 0) {
            return res.status(404).json({ message: "No appliances found for this area" });
        }

        return res.status(200).json(appliances);
    } catch (error) {
        console.error("Error fetching appliances by area:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                               🔹 UPDATE APPLIANCE                         */
/* --------------------------------------------------------------------------*/
export const updateAppliance = async (req, res) => {
    const { id } = req.params;

    const {
        iotName,
        type,
        apiURL,
        confirmAPIURL,
        systemID,
        areaID,
        scheduleID,
        dailySchedule
    } = req.body;

    try {
        // Remove undefined fields
        const updates = Object.fromEntries(
            Object.entries({
                iotName,
                type,
                apiURL,
                confirmAPIURL,
                systemID,
                areaID,
                scheduleID,
                dailySchedule
            }).filter(([_, value]) => value !== undefined)
        );

        const appliance = await Appliance.findByIdAndUpdate(
            id,
            { $set: updates },   // explicit partial update
            { new: true, runValidators: true }
        ).populate("areaID scheduleID");

        if (!appliance) {
            return res.status(404).json({ message: "Appliance not found" });
        }

        return res.status(200).json({
            message: "Appliance updated successfully",
            appliance
        });
    } catch (error) {
        console.error("Error updating appliance:", error);
        return res.status(500).json({ message: "Server error" });
    }
};

/* -------------------------------------------------------------------------- */
/*                               🔹 DELETE APPLIANCE                         */
/* --------------------------------------------------------------------------*/
export const deleteAppliance = async (req, res) => {
    const { id } = req.params;
    try {
        const appliance = await Appliance.findByIdAndDelete(id);

        if (!appliance) {
            return res.status(404).json({ message: "Appliance not found" });
        }

        return res.status(200).json({ message: "Appliance deleted successfully" });
    } catch (error) {
        console.error("Error deleting appliance:", error);
        return res.status(500).json({ message: "Server error" });
    }
};