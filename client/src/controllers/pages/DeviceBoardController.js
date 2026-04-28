import axiosClient from "../api/axiosClient";
/* -------------------------------------------------------------------------- */
/*                           APPLIANCE CRUD HANDLERS                          */
/* -------------------------------------------------------------------------- */

// Fetch all devices
export const getDevicesHandler = async (setDevicesList) => {
    try {
        const res = await axiosClient.get("/api/iot/appliances");
        setDevicesList(res.data);
    } catch (err) {
        console.error("Error fetching devices:", err);
    }
};

// Fetch devices by Area ID
export const getDevicesByAreaIdHandler = async (areaId, setDevicesList) => {
    try {
        const res = await axiosClient.get(`/api/iot/appliances/area/${areaId}`);
        setDevicesList(res.data);
    } catch (err) {
        console.error("Error fetching devices by area:", err);
        throw err;
    }
};

// Fetch device by ID
export const getDeviceByIdHandler = async (applianceId) => {
    try {
        const res = await axiosClient.get(`/api/iot/appliances/${applianceId}`);
        return res.data;
    } catch (err) {
        console.error("Error fetching device by ID:", err);
        throw err;
    }
};

// Create a new device
export const createDeviceHandler = async (iotName, type, systemID, areaID) => {
    try {
        const res = await axiosClient.post("/api/iot/appliances", {
            iotName,
            type,
            systemID,
            areaID,
        });
        return res.data.appliance;
    } catch (err) {
        console.error("Error creating device:", err);
        throw err;
    }
};

// Update an existing device
export const updateDeviceHandler = async (applianceId, updates) => {
    try {
        const res = await axiosClient.put(`/api/iot/appliances/${applianceId}`, updates);
        return res.data.appliance;
    } catch (err) {
        console.error("Error updating device:", err);
        throw err;
    }
};

// Delete a device
export const deleteDeviceHandler = async (applianceId) => {
    try {
        await axiosClient.delete(`/api/iot/appliances/${applianceId}`);
        return true;
    } catch (err) {
        console.error("Error deleting device:", err);
        throw err;
    }
};
