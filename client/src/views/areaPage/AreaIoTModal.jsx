import { useEffect, useState } from "react";
import {
    createSensorHandler,
    updateSensorHandler,
    deleteSensorHandler,
    createLedHandler,
    updateLedHandler,
    deleteLedHandler,
    fetchIoTsByAreaHandler,
    getAreasHandler,
} from "../../controllers/pages/AreaPageController";
import IoTModal from "../components/IoTModal";

const AreaIoTModal = ({
    inputType,
    onClose,
    areaId,
    name,
    setAreasList,
}) => {
    const [sensorApi, setSensorApi] = useState("");
    const [ledApi, setLedApi] = useState("");
    const [loading, setLoading] = useState(false);
    const [sensorId, setSensorId] = useState(null);
    const [ledId, setLedId] = useState(null);

    const validationError =
        !sensorApi.trim() && ledApi.trim()
            ? "API cảm biến không được để trống"
            : "";

    useEffect(() => {
        setLoading(true);

        (async () => {
            try {
                const sensorType =
                    inputType === "temperature"
                        ? "tempSensor"
                        : "lightSensor";

                const { sensors, leds } =
                    await fetchIoTsByAreaHandler(areaId, sensorType);

                const sensor = sensors[0] || null;
                const led = leds[0] || null;

                setSensorApi(sensor?.apiURL || "");
                setLedApi(led?.apiURL || "");
                setSensorId(sensor?._id || null);
                setLedId(led?._id || null);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        })();
    }, [areaId, inputType]);

    const handleSave = async () => {
        try {
            const sensorEmpty = !sensorApi.trim();
            const ledEmpty = !ledApi.trim();
            let newSensorId = sensorId;

            // CREATE SENSOR
            if (!sensorId && !sensorEmpty) {
                const created = await createSensorHandler({
                    apiURL: sensorApi,
                    areaID: areaId,
                    type:
                        inputType === "temperature"
                            ? "tempSensor"
                            : "lightSensor",
                    iotName: `${inputType}-${name}`,
                });
                newSensorId = created._id;
            }

            // UPDATE SENSOR
            if (sensorId && !sensorEmpty) {
                await updateSensorHandler(sensorId, { apiURL: sensorApi });
            }

            // DELETE SENSOR
            if (sensorId && sensorEmpty) {
                await deleteSensorHandler(sensorId);
                newSensorId = null;
            }

            // CREATE LED
            if (!ledId && !ledEmpty && newSensorId) {
                await createLedHandler({
                    apiURL: ledApi,
                    sensorID: newSensorId,
                    iotName: `LED-${name}`,
                });
            }

            // UPDATE LED
            if (ledId && !ledEmpty) {
                await updateLedHandler(ledId, { apiURL: ledApi });
            }

            // DELETE LED
            if (ledId && ledEmpty) {
                await deleteLedHandler(ledId);
            }

            await getAreasHandler(setAreasList);
            onClose();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <IoTModal
            title={`Nhập API cảm biến ${inputType === "temperature" ? "nhiệt độ" : "ánh sáng"
                }`}
            loading={loading}
            primaryLabel="API cảm biến"
            secondaryLabel="API đèn LED hiển thị"
            primaryApi={sensorApi}
            secondaryApi={ledApi}
            setPrimaryApi={setSensorApi}
            setSecondaryApi={setLedApi}
            validationError={validationError}
            onSave={handleSave}
            onClose={onClose}
        />
    );
};

export default AreaIoTModal;
