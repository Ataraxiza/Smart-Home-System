import axiosClient from "../api/axiosClient";
/* -------------------------------------------------------------------------- */
/*                            AREA CRUD HANDLERS                              */
/* -------------------------------------------------------------------------- */
// Fetch all areas
export const getAreasHandler = async (setAreasList) => {
    try {
        const res = await axiosClient.get("/api/areas");
        setAreasList(res.data);
    } catch (err) {
        console.error("Error fetching areas:", err);
    }
};

// Create a new area
export const createAreaHandler = async (name, tempLimits, lightLimits) => {
    try {
        const res = await axiosClient.post("/api/areas", {
            areaName: name,
            temperatureLimits: tempLimits,
            lightLimits: lightLimits,
        });
        return res.data;
    } catch (err) {
        console.error("Error creating area:", err);
        throw err;
    }
};

// Update an existing area
export const updateAreaHandler = async (areaId, name, tempLimits, lightLimits) => {
    try {
        const res = await axiosClient.put(`/api/areas/${areaId}`, {
            areaName: name,
            temperatureLimits: tempLimits,
            lightLimits: lightLimits,
        });

        return res.data;
    } catch (err) {
        console.error("Error updating area:", err);
        throw err;
    }
};


// Fetch a single area by areaID
export const getAreaByIdHandler = async (areaId) => {
    try {
        const res = await axiosClient.get(`/api/areas/${areaId}`);
        return res.data;
    } catch (err) {
        console.error("Error fetching area:", err);
        throw err;
    }
};

// Delete an area
export const deleteAreaHandler = async (areaId) => {
    try {
        await axiosClient.delete(`/api/areas/${areaId}`);
        return true;
    } catch (err) {
        console.error("Error deleting area:", err);
        throw err;
    }
};

/* -------------------------------------------------------------------------- */
/*                             IOT CRUD HANDLERS                              */
/* -------------------------------------------------------------------------- */

// Create a new sensor
export const createSensorHandler = async (sensorData) => {
    try {
        const res = await axiosClient.post("/api/iot/sensors", sensorData);
        return res.data;
    } catch (err) {
        console.error("Error creating sensor:", err);
        throw err;
    }
};

// Create a new Led
export const createLedHandler = async (ledData) => {
    try {
        const res = await axiosClient.post("/api/iot/leds", ledData);
        return res.data;
    } catch (err) {
        console.error("Error creating LED:", err);
        throw err;
    }
};

// Update an sensor
export const updateSensorHandler = async (id, payload) => {
    try {
        const res = await axiosClient.put(`/api/iot/sensors/${id}`, payload);
        return res.data;
    } catch (err) {
        console.error("Error updating sensor:", err);
        throw err;
    }
};

// Delete a sensor
export const deleteSensorHandler = async (id) => {
    try {
        const res = await axiosClient.delete(`/api/iot/sensors/${id}`);
        return res.data;
    } catch (err) {
        console.error("Error deleting sensor:", err);
        throw err;
    }
};

// Update a Led
export const updateLedHandler = async (id, payload) => {
    try {
        const res = await axiosClient.put(`/api/iot/leds/${id}`, payload);
        return res.data;
    } catch (err) {
        console.error("Error updating LED:", err);
        throw err;
    }
};

// Delete a Led
export const deleteLedHandler = async (id) => {
    try {
        const res = await axiosClient.delete(`/api/iot/leds/${id}`);
        return res.data;
    } catch (err) {
        console.error("Error deleting LED:", err);
        throw err;
    }
};

// Fetch a sensor and a Led by areaID and sensor type
export const fetchIoTsByAreaHandler = async (areaId, type) => {
    try {
        // 1️⃣ Get sensors
        const sensorRes = await axiosClient.get(`/api/iot/sensors/${areaId}`, {
            params: { type },
        });

        // Normalize to array
        const sensors = Array.isArray(sensorRes.data)
            ? sensorRes.data
            : sensorRes.data
                ? [sensorRes.data]
                : [];

        // 2️⃣ Get LEDs by sensorID (OPTIONAL)
        let leds = [];

        if (sensors.length > 0) {
            const ledRequests = sensors.map((s) =>
                axiosClient
                    .get(`/api/iot/leds/${s._id}`)
                    .catch(() => null) // 👈 prevent failure
            );

            const ledResponses = await Promise.all(ledRequests);
            leds = ledResponses
                .map((res) => res?.data)
                .filter(Boolean);
        }

        return { sensors, leds };
    } catch (err) {
        console.error("Error fetching IoTs by area and type:", err);
        return { sensors: [], leds: [] }; // 👈 never throw
    }
};


/* -------------------------------------------------------------------------- */
/*                         ENVIRONMENT LOG CRUD HANDLERS                      */
/* -------------------------------------------------------------------------- */

// Create an environment log
export const saveEnvironmentLogHandler = async (logData) => {
    try {
        const res = await axiosClient.post("/api/environment/logs", logData);
        return res.data;
    } catch (err) {
        console.error("Error creating environment log:", err);
        throw err;
    }
};

// Get logs by areaID and type
export const getEnvironmentLogsByAreaAndTypeHandler = async (areaID, type) => {
    try {
        const res = await axiosClient.get(`/api/environment/logs/area/${areaID}/type/${type}`);
        return res.data;
    } catch (err) {
        console.error("Error fetching logs by area and type:", err);
        throw err;
    }
};

// Delete all logs by areaID
export const deleteEnvironmentLogsByAreaHandler = async (areaID) => {
    try {
        const res = await axiosClient.delete(`/api/environment/logs/area/${areaID}`);
        return res.data;
    } catch (err) {
        console.error("Error deleting logs by area:", err);
        throw err;
    }
};
