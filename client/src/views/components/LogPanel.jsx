import React from "react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
} from "recharts";

const LogPanel = ({ logs, filterType, getStatusColor, getLabel, units }) => {
    // Filter logs based on the selected filter type
    const filteredLogs = logs.filter((log) => {
        const logType = log.type.trim().toLowerCase();
        const filter = filterType.trim().toLowerCase();
        return logType === filter;
    });

    const formatDate = (timestamp) => {
        const d = new Date(timestamp);
        return d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    };

    const graphData = filteredLogs
        .map((log) => ({
            time: formatDate(log.timestamp),
            value: log.value,
            status: log.status,
            type: log.type,
        }))
        .reverse();

    // Custom Dot for LineChart
    const CustomDot = ({ cx, cy, payload }) => {
        const statusColor = getStatusColor(payload.status);
        return (
            <circle
                cx={cx}
                cy={cy}
                r={4}
                fill={statusColor}
            />
        );
    };

    // Custom Tooltip Component
    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const data = payload[0].payload;
            return (
                <div className="bg-gray-800 text-white text-xs px-2 py-1 rounded shadow-lg">
                    <p className="font-semibold">{data.time}</p>
                    <p>
                        Giá trị: <span className="font-semibold">{data.value}</span>
                        {units[data.type] || ""}
                    </p>
                    <p>
                        Trạng thái:{" "}
                        <span className="font-semibold">
                            {getLabel(data.status)}
                        </span>
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-gray-50 border-t border-gray-200 p-1 flex flex-row gap-4">
            {/* GRAPH */}
            <div className="flex-1 h-[210px] bg-white border rounded pt-2 pb-2 px-0">
                <ResponsiveContainer width="700" height="210">
                    <LineChart data={graphData} margin={{ top: 5, right: 20, bottom: 0, left: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="time" tick={false} />
                        <YAxis />
                        <Tooltip content={<CustomTooltip />} cursor={false} />
                        <Line
                            type="monotone"
                            dataKey="value"
                            stroke={filterType === "temp" ? "#EF4444" : "#FACC15"}
                            strokeWidth={3}
                            dot={<CustomDot />}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>

            {/* LOGS SECTION */}
            <div className="flex-1 overflow-y-auto max-h-[400px]">
                {/* Log List */}
                {filteredLogs.length === 0 && (
                    <p className="text-gray-500 text-center">Không có dữ liệu</p>
                )}

                {filteredLogs.length > 0 && (
                    <div className="space-y-2 max-h-[200px] overflow-y-auto">
                        {filteredLogs.map((log, index) => {
                            return (
                                <div
                                    key={index}
                                    className={`p-1 border rounded ${log.type === "temp"
                                        ? "bg-red-50 border-red-200"
                                        : "bg-yellow-50 border-yellow-200"
                                        }`}
                                >
                                    <div className="flex justify-between items-start">
                                        <div className="flex flex-col">
                                            <p className="font-medium text-gray-800">
                                                {log.type === "temp" ? "Nhiệt độ" : "Ánh sáng"}
                                            </p>
                                            <div className="flex items-center space-x-2">
                                                <p className="text-sm text-gray-600">
                                                    <span className="font-semibold">{log.value}</span>
                                                    {units[log.type] || ""}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    <span
                                                        className="font-semibold whitespace-nowrap"
                                                        style={{ color: getStatusColor(log.status) }}
                                                    >
                                                        {getLabel(log.status)}
                                                    </span>
                                                </p>

                                            </div>
                                        </div>
                                        <p className="text-xs text-gray-500 text-right">
                                            {new Date(log.timestamp).toLocaleString("vi-VN")}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

            </div>
        </div>
    );
};

export default LogPanel;
