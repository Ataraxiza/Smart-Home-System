import { useState } from "react";
import ConfigForm from "../components/ConfigForm";
import { useFetchDeviceData } from "../../controllers/businessUtils/DeviceBoardHooks";
import {
    getDevicesHandler,
    deleteDeviceHandler,
    updateDeviceHandler
} from "../../controllers/pages/DeviceBoardController";
import {
    getAreasHandler
} from "../../controllers/pages/AreaPageController";

const DeviceConfigForm = ({
    deviceId,
    onClickingButton,
    isSaveDisabled,
    isDeleteDisabled,
    areaOptions,
    setAreasList,
    setDevicesList
}) => {
    const [deviceName, setDeviceName] = useState("");
    const [room, setRoom] = useState("");
    const [deviceType, setDeviceType] = useState("");

    const handleSaveDevice = async () => {
        try {
            await updateDeviceHandler(deviceId, {
                iotName: deviceName,
                areaID: room,
            });

            await getDevicesHandler(setDevicesList);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch (err) {
            console.error("Error saving device:", err);
            alert("Không thể lưu cấu hình thiết bị, vui lòng thử lại.");
        }
    };

    const handleDeleteDevice = async () => {
        if (isDeleteDisabled) return;
        if (!window.confirm("Bạn có chắc muốn xóa thiết bị này?")) return;

        try {
            await deleteDeviceHandler(deviceId);
            await getDevicesHandler(setDevicesList);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch {
            alert("Không thể xóa thiết bị, vui lòng thử lại.");
        }
    };

    useFetchDeviceData(deviceId, {
        setDeviceName,
        setRoom,
        setDeviceType
    });

    return (
        <ConfigForm
            title="Cấu hình thiết bị"
            onClose={onClickingButton}
            onSave={handleSaveDevice}
            onDelete={handleDeleteDevice}
            isSaveDisabled={isSaveDisabled || !deviceName || !room}
            isDeleteDisabled={isDeleteDisabled}
        >
            <div className="space-y-2">
                {/* Device name */}
                <div>
                    <label className="block text-sm font-medium">Tên thiết bị</label>
                    <input
                        type="text"
                        value={deviceName}
                        onChange={(e) => setDeviceName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border rounded border-gray-300 focus:ring-1 focus:ring-blue-500"
                    />
                </div>

                {/* Device type (read-only) */}
                <div>
                    <label className="block text-sm font-medium">Loại</label>
                    <input
                        type="text"
                        value={deviceType === "light" ? "Đèn" : "Quạt"}
                        disabled
                        className="mt-1 block w-full px-3 py-2 border rounded
                                   border-gray-300 bg-gray-100 text-gray-600
                                   cursor-not-allowed"
                    />
                </div>

                {/* Area dropdown */}
                <div>
                    <label className="block text-sm font-medium">Phòng hiện tại</label>
                    <select
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border rounded border-gray-300 focus:ring-1 focus:ring-blue-500"
                    >
                        {areaOptions.map(area => (
                            <option key={area.key} value={area.key}>
                                {area.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
        </ConfigForm>
    );
};

export default DeviceConfigForm;
