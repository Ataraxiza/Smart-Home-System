import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import AreaRouter from "./router/AreaRouter.js";
import IoTRouter from "./router/IoTRouter.js";
import EnvironmentLogRouter from "./router/EnvironmentLogRouter.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT;
const MONGO_URI = process.env.MONGO_URI;

mongoose
    .connect(MONGO_URI)
    .then(() => console.log("✅ MongoDB connected"))
    .catch((err) => console.error("❌ MongoDB connection error:", err));

app.use("/api/areas", AreaRouter);
app.use("/api/iot", IoTRouter);
app.use("/api/environment", EnvironmentLogRouter);
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
