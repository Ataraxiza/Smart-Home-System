import React, { useState, useEffect } from "react";
import LogPanel from "../components/LogPanel";
import { getEnvironmentLogsByAreaAndTypeHandler } from "../../controllers/pages/AreaPageController";
import { statusCategories } from "../../controllers/businessUtils/AreaPageBusiness";

const EnvironmentLogPanel = ({ areaId, logChanged }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [filterType, setFilterType] = useState("temp");

    // Fetch Logs based on areaId and filterType
    const fetchLogs = async () => {
        try {
            setLoading(true);
            const data = await getEnvironmentLogsByAreaAndTypeHandler(areaId, filterType);
            setLogs(data || []); // Set empty array if no data
        } catch (err) {
            console.error("❌ Error fetching logs:", err);
        } finally {
            setLoading(false);
        }
    };

    // Get Status Color
    const getStatusColor = (status) => {
        switch (status) {
            case "normal":
                return "#10B981"; // Green
            case "low":
                return "#A78BFA"; // Purple
            case "unsupervised":
                return "#6B7280"; // Gray
            case "warning":
                return "#F59E0B"; // Orange
            case "critical":
                return "#EF4444"; // Red
            default:
                return "#6B7280"; // Default Gray
        }
    };

    // Get Status Label
    const getLabel = (status) => {
        const statusLabel = statusCategories.find((item) => item.key === status);
        return statusLabel ? statusLabel.label : "Không được giám sát";
    };

    const units = {
        temp: "°C",
        light: "%",
    };

    useEffect(() => {
        fetchLogs();
    }, [areaId, filterType, logChanged]);

    return (
        <div>
            {/* Filter Buttons */}
            <div className="flex flex-row gap-2 mb-0 items-center">
                <button
                    onClick={() => setFilterType("temp")}
                    className={`w-22 px-3 py-1 text-sm rounded transition ${filterType === "temp"
                        ? "bg-red-500 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                        }`}
                >
                    Nhiệt độ
                </button>
                <button
                    onClick={() => setFilterType("light")}
                    className={`w-22 px-3 py-1 text-sm rounded transition ${filterType === "light"
                        ? "bg-yellow-500 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-100"
                        }`}
                >
                    Ánh sáng
                </button>
            </div>

            {/* Reuse LogPanel */}
            <LogPanel
                logs={logs}
                filterType={filterType}
                getStatusColor={getStatusColor}
                getLabel={getLabel}
                units={units}
            />
        </div>
    );
};

export default EnvironmentLogPanel;
