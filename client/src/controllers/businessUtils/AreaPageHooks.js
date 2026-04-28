import { useState, useMemo, useEffect } from "react";
import {
    getAreasHandler,
    getAreaByIdHandler,
    fetchIoTsByAreaHandler,
} from "../pages/AreaPageController";
import { connectToAioFeed } from "../api/mqttBroker";

// Get time every minute
export const useCurrentTime = (setCurrentTime) => {
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentTime(new Date());
        }, 60 * 1000);

        return () => clearInterval(interval);
    }, []);
}

// AreaPage: Fetch all the areas on mount
export const useFetchAreaList = (setAreasList) => {
    useEffect(() => {
        getAreasHandler(async (areas) => {
            const enriched = areas.map(a => ({
                ...a,
                temperature: null,
                lightIntensity: null,
                temperatureStatus: "unsupervised",
                lightStatus: "unsupervised",
            }));
            setAreasList(enriched);
        });
    }, []);
};

// AreaConFigForm: Fetch area data by ID
export const useFetchAreaData = (areaId, {
    setName,
    setAppliancesNum,
    setTempLimits,
    setLightLimits,
}) => {

    useEffect(() => {
        const fetchAreaData = async () => {
            try {
                const data = await getAreaByIdHandler(areaId);

                setName(data.areaName);
                setAppliancesNum(data.appliancesNum);

                setTempLimits(
                    data.temperatureLimits?.length
                        ? data.temperatureLimits
                        : [{ value: "", time: "" }]
                );

                setLightLimits(
                    data.lightLimits?.length
                        ? data.lightLimits
                        : [{ upperValue: "", lowerValue: "", time: "" }]
                );
            } catch (err) {
                console.error("💥 Error in fetchAreaData:", err);
                alert("Không thể tải dữ liệu phòng.");
            }
        };

        fetchAreaData();
    }, [areaId]);
};

// AreaCard: Subscribe to MQTT feeds for each area's sensors
export const useSubscribeAreaSensors = (
    areasList,
    setAreasList
) => {
    useEffect(() => {
        if (!areasList.length) return;

        let isCancelled = false;

        (async () => {
            for (const area of areasList) {
                try {
                    const tempData = await fetchIoTsByAreaHandler(area._id, "tempSensor");
                    const lightData = await fetchIoTsByAreaHandler(area._id, "lightSensor");

                    const tempFeed = tempData.sensors[0]?.apiURL;
                    const lightFeed = lightData.sensors[0]?.apiURL;
                    const tempLedFeed = tempData.leds[0]?.apiURL;
                    const lightLedFeed = lightData.leds[0]?.apiURL;

                    // 🌡️ Temperature subscription
                    if (tempFeed) {
                        connectToAioFeed(tempFeed, (msg) => {
                            if (isCancelled) return;

                            const value = parseFloat(msg);
                            if (isNaN(value)) return;

                            setAreasList((prev) =>
                                prev.map((a) =>
                                    a._id === area._id
                                        ? { ...a, temperature: value, tempLedFeed }
                                        : a
                                )
                            );
                        });
                    }

                    // 💡 Light subscription
                    if (lightFeed) {
                        connectToAioFeed(lightFeed, (msg) => {
                            if (isCancelled) return;

                            const value = parseFloat(msg);
                            if (isNaN(value)) return;

                            setAreasList((prev) =>
                                prev.map((a) =>
                                    a._id === area._id
                                        ? { ...a, lightIntensity: value, lightLedFeed }
                                        : a
                                )
                            );
                        });
                    }
                } catch (err) {
                    console.error("❌ Error subscribing to IoT feeds for area:", area._id, err);
                }
            }
        })();

        return () => {
            // Prevent state updates on unmounted component
            isCancelled = true;
        };
    }, [areasList]);
};

// AreaCard: Publish temperature LED status to MQTT feed
export const usePublishTempLED = (tempLedFeed, temperatureStatus) => {
    useEffect(() => {
        if (!tempLedFeed || temperatureStatus == null) return;
        // Import publishToAioFeed dynamically to avoid circular deps
        import("../api/mqttBroker").then(({ publishToAioFeed }) => {
            const map = { unsupervised: 0, normal: 1, warning: 2, critical: 3 };
            publishToAioFeed(tempLedFeed, map[temperatureStatus] ?? 0);
        });
    }, [temperatureStatus]);
}

// AreaCard: Publish light LED status to MQTT feed
export const usePublishLightLED = (lightLedFeed, lightStatus) => {
    useEffect(() => {
        if (!lightLedFeed || lightStatus == null) return;
        // Import publishToAioFeed dynamically to avoid circular deps
        import("../api/mqttBroker").then(({ publishToAioFeed }) => {
            const map = { unsupervised: 0, low: 1, normal: 2, warning: 3, critical: 4 };
            publishToAioFeed(lightLedFeed, map[lightStatus] ?? 0);
        });
    }, [lightStatus]);
}

// AreaPage: Display filtered Area hooks
export const useAreaPageFilter = (areas = []) => {
    const [nameFilter, setNameFilter] = useState("");
    const [tempFilter, setTempFilter] = useState("all");
    const [lightFilter, setLightFilter] = useState("all");

    const filteredAreas = useMemo(() => {
        return areas.filter((area) => {
            const tempStatus = area.temperatureStatus || "unsupervised";
            const lightStatus = area.lightStatus || "unsupervised";
            const tempMatch = tempFilter === "all" || tempStatus === tempFilter;
            const lightMatch = lightFilter === "all" || lightStatus === lightFilter;
            const nameMatch = area.areaName?.toLowerCase().includes(nameFilter.toLowerCase());

            return tempMatch && lightMatch && nameMatch;
        });
    }, [areas, nameFilter, tempFilter, lightFilter]);

    return {
        nameFilter, setNameFilter,
        tempFilter, setTempFilter,
        lightFilter, setLightFilter,
        filteredAreas,
    };
};