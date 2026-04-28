import express from "express";
import {
    getAreas,
    getAreaById,
    createArea,
    updateArea,
    deleteArea,
} from "../controllers/AreaController.js";

const AreaRouter = express.Router();

AreaRouter.get("/", getAreas);
AreaRouter.post("/", createArea);
AreaRouter.get("/:id", getAreaById);
AreaRouter.put("/:id", updateArea);
AreaRouter.delete("/:id", deleteArea);

export default AreaRouter;
