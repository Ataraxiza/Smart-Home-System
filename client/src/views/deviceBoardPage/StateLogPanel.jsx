import React, { useState, useEffect } from "react";
import LogPanel from "../components/LogPanel";
import { getDeviceLogsByIdHandler } from "../../controllers/pages/DeviceBoardController";

const StateLogPanel = ({ deviceId, logChanged }) => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch logs from server
    const fetchLogs = async () => {
        try {
            setLoading(true);
            const data = await getDeviceLogsByIdHandler(deviceId);
            setLogs(data || []);
        } catch (err) {
            console.error("❌ Error fetching device logs:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLogs();
    }, [deviceId, logChanged]);

    const getStatusColor = (value) => {
        if (value > 0) return "#10B981"; // Green = active
        if (value === 0) return "#F59E0B"; // Orange = off
        return "#6B7280"; // default
    };

    const units = {
        value: "",
    };

    return (
        <div className="mt-2">
            <h4 className="font-medium mb-2">Device Logs</h4>
            <LogPanel
                logs={logs}
                filterType="device"
                getStatusColor={getStatusColor}
                getLabel={(status) => status || "Không có dữ liệu"}
                units={units}
                loading={loading}
            />
        </div>
    );
};

export default StateLogPanel;
