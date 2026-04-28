import { useState, useMemo } from "react";
import { Fan, Sun, Thermometer, Lightbulb } from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                          🔹 STATUS DISPLAY UTILS                          */
/* --------------------------------------------------------------------------*/
export const deviceStatusCategories = [
    { key: "all", label: "Tất cả" },
    { key: "active", label: "Đang hoạt động" },
    { key: "off", label: "Đang tắt" },
    { key: "disconnected", label: "Không kết nối" },
];

export const deviceStatusColors = {
    all: "bg-blue-500 hover:bg-blue-600 text-white",
    active: "bg-green-500 hover:bg-green-600 text-white",
    off: "bg-red-500 hover:bg-red-600 text-white",
    disconnected: "bg-gray-500 hover:bg-gray-600 text-white",
};

/* -------------------------------------------------------------------------- */
/*                          🔹 DEVICE TYPE UTILS                             */
/* --------------------------------------------------------------------------*/
export const deviceTypeCategories = [
    { key: "all", label: "Tất cả" },
    { key: "light", label: "Đèn" },
    { key: "fan", label: "Quạt" },
];

export const deviceTypeIcons = {
    all: null,
    light: Lightbulb,
    fan: Fan,
};

/* -------------------------------------------------------------------------- */
/*                            🔹 FILTER HOOK                                 */
/* --------------------------------------------------------------------------*/
export const useDeviceBoardPageFilter = (devices = []) => {
    const [areaFilter, setAreaFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");

    const filteredDevices = useMemo(() => {
        return devices.filter((device) => {
            const deviceAreaId =
                typeof device.areaID === "object"
                    ? device.areaID?._id
                    : device.areaID;
            const areaMatch =
                areaFilter === "all" || deviceAreaId === areaFilter;
            const typeMatch =
                typeFilter === "all" || device.type === typeFilter;
            const statusMatch =
                statusFilter === "all" || device.state === statusFilter;

            return areaMatch && typeMatch && statusMatch;
        });
    }, [devices, areaFilter, typeFilter, statusFilter]);

    return {
        areaFilter, setAreaFilter,
        typeFilter, setTypeFilter,
        statusFilter, setStatusFilter,
        filteredDevices,
    };
};
