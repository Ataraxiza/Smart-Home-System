import express from "express";
import {
    saveEnvironmentLog,
    getEnvironmentLogsByAreaAndType,
    deleteEnvironmentLogsByArea
} from "../controllers/EnvironmentLogController.js";

const EnvironmentLog = express.Router();

EnvironmentLog.post("/logs", saveEnvironmentLog);
EnvironmentLog.get("/logs/area/:areaID/type/:type", getEnvironmentLogsByAreaAndType);
EnvironmentLog.delete("/logs/area/:areaID", deleteEnvironmentLogsByArea);

export default EnvironmentLog;