import express from "express";
import {
    createSensor,
    updateSensor,
    deleteSensor,
    getSensorByAreaAndType,
} from "../controllers/SensorController.js";
import {
    createLed,
    updateLed,
    deleteLed,
    getLedBySensorId,
} from "../controllers/LedController.js";
import {
    createAppliance,
    getAllAppliances,
    getAppliancesByAreaId,
    getApplianceById,
    updateAppliance,
    deleteAppliance,
} from "../controllers/ApplianceController.js";

const IoTRouter = express.Router();

/* --------------------------- 🔹 SENSOR ROUTES --------------------------- */
IoTRouter.post("/sensors", createSensor);
IoTRouter.get("/sensors/:areaID", getSensorByAreaAndType);
IoTRouter.put("/sensors/:id", updateSensor);
IoTRouter.delete("/sensors/:id", deleteSensor);

/* ----------------------------- 🔹 LED ROUTES ---------------------------- */
IoTRouter.post("/leds", createLed);
IoTRouter.get("/leds/:sensorID", getLedBySensorId);
IoTRouter.put("/leds/:id", updateLed);
IoTRouter.delete("/leds/:id", deleteLed);

/* ---------------------------- 🔹 APPLIANCE ROUTES ----------------------- */
IoTRouter.post("/appliances", createAppliance);
IoTRouter.get("/appliances", getAllAppliances);
IoTRouter.get("/appliances/area/:areaID", getAppliancesByAreaId);
IoTRouter.get("/appliances/:id", getApplianceById);
IoTRouter.put("/appliances/:id", updateAppliance);
IoTRouter.delete("/appliances/:id", deleteAppliance);

export default IoTRouter;
