import { useEffect, useState } from "react";
import IoTModal from "../components/IoTModal";
import {
    getDevicesHandler,
    getDeviceByIdHandler,
    updateDeviceHandler,
} from "../../controllers/pages/DeviceBoardController";

const DeviceIoTModal = ({ deviceId, onClose, setDevicesList, setApiURL: setParentApiURL }) => {
    const [apiURL, setApiURL] = useState("");
    const [confirmApiURL, setConfirmApiURL] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!deviceId) return;

        setLoading(true);
        (async () => {
            try {
                const device = await getDeviceByIdHandler(deviceId);
                setApiURL(device.apiURL || "");
                setConfirmApiURL(device.confirmAPIURL || "");
            } catch (err) {
                console.error("Fetch appliance failed:", err);
            } finally {
                setLoading(false);
            }
        })();
    }, [deviceId]);

    const handleSave = async () => {
        try {
            await updateDeviceHandler(deviceId, {
                apiURL: apiURL || null,
                confirmAPIURL: confirmApiURL || null,
            });

            await getDevicesHandler(setDevicesList);
            setParentApiURL(apiURL);

            onClose();
        } catch (err) {
            console.error("Update appliance failed:", err);
        }
    };

    return (
        <IoTModal
            title="Cấu hình API thiết bị"
            loading={loading}
            primaryLabel="API điều khiển thiết bị"
            secondaryLabel="API xác nhận trạng thái"
            primaryApi={apiURL}
            secondaryApi={confirmApiURL}
            setPrimaryApi={setApiURL}
            setSecondaryApi={setConfirmApiURL}
            onSave={handleSave}
            onClose={onClose}
        />
    );
};

export default DeviceIoTModal;
