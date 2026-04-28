import { useEffect } from "react";
import {
    getDevicesHandler,
    getDeviceByIdHandler,
} from "../pages/DeviceBoardController";
import { connectToAioFeed } from "../api/mqttBroker";

// DeviceBoardPage: Fetch all the devices on mount
export const useFetchDeviceList = (setDevicesList) => {
    useEffect(() => {
        getDevicesHandler((devices) => {
            const enriched = devices.map((d) => ({
                ...d,
                state: "disconnected",
                value: null,
            }));
            setDevicesList(enriched);
        });
    }, []);
};

// DeviceConfigForm: Fetch device data by ID
export const useFetchDeviceData = (
    applianceId,
    {
        setDeviceName,
        setRoom,
        setDeviceType,
    }
) => {
    useEffect(() => {
        if (!applianceId) return;

        const fetchDeviceData = async () => {
            try {
                const data = await getDeviceByIdHandler(applianceId);

                setDeviceName(data.iotName || "");

                setRoom(
                    typeof data.areaID === "object"
                        ? data.areaID?._id
                        : data.areaID || ""
                );

                // read-only
                setDeviceType(data.type || "");
            } catch (err) {
                console.error("💥 Error in fetchDeviceData:", err);
                alert("Không thể tải dữ liệu thiết bị.");
            }
        };

        fetchDeviceData();
    }, [applianceId]);
};


/* -------------------------------------------------------------------------- */
/*                 Subscribe to device status from confirmAPIURL              */
/* -------------------------------------------------------------------------- */
export const useSubscribeDevice = (devicesList, setDevicesList) => {
    useEffect(() => {
        if (!devicesList.length) return;

        let isCancelled = false;

        (async () => {
            for (const device of devicesList) {
                try {
                    const confirmFeed = device.confirmAPIURL;

                    if (confirmFeed) {
                        connectToAioFeed(confirmFeed, (msg) => {
                            if (isCancelled) return;

                            const value = parseFloat(msg);

                            setDevicesList((prev) =>
                                prev.map((d) =>
                                    d._id === device._id
                                        ? {
                                            ...d,
                                            value: isNaN(value) ? null : value,
                                            state: isNaN(value)
                                                ? "disconnected"
                                                : value > 0
                                                    ? "active"
                                                    : "off"
                                        }
                                        : d
                                )
                            );
                        });
                    }
                } catch (err) {
                    console.error("❌ Error subscribing to device confirm feed:", device._id, err);
                }
            }
        })();

        return () => {
            // Prevent state updates on unmounted component
            isCancelled = true;
        };
    }, [devicesList]);
};
