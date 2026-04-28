import { useState } from "react";
import {
    createDeviceHandler,
    getDevicesHandler
} from "../../controllers/pages/DeviceBoardController";
import {
    getAreasHandler
} from "../../controllers/pages/AreaPageController";
import { deviceTypeCategories } from "../../controllers/businessUtils/DeviceBoardBusiness";

const DeviceCreateForm = ({
    onClickingButton,
    isSaveDisabled,
    areaOptions,
    setAreasList,
    setDevicesList
}) => {
    const [deviceName, setDeviceName] = useState("");
    const [deviceType, setDeviceType] = useState("light");
    const [room, setRoom] = useState(areaOptions?.[0]?.key || "");

    const handleCreateDevice = async () => {
        try {
            await createDeviceHandler(deviceName, deviceType, null, room);
            await getDevicesHandler(setDevicesList);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch (err) {
            console.error("Error creating device:", err);
        }
    };

    return (
        <div className="space-y-4 p-6 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-700">Thêm thiết bị mới</h2>

            <div className="space-y-2">
                <div>
                    <label className="block text-sm font-medium">Tên thiết bị</label>
                    <input
                        type="text"
                        value={deviceName}
                        onChange={(e) => setDeviceName(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border rounded border-gray-300"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium">Loại</label>
                    <select
                        value={deviceType}
                        onChange={(e) => setDeviceType(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border rounded border-gray-300"
                    >
                        {deviceTypeCategories
                            .filter(t => t.key !== "all")
                            .map(t => (
                                <option key={t.key} value={t.key}>
                                    {t.label}
                                </option>
                            ))}
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium">Phòng thêm vào</label>
                    <select
                        value={room}
                        onChange={(e) => setRoom(e.target.value)}
                        className="mt-1 block w-full px-3 py-2 border rounded border-gray-300"
                    >
                        {areaOptions.map(area => (
                            <option key={area.key} value={area.key}>
                                {area.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button
                    onClick={onClickingButton}
                    className="px-4 py-2 text-sm rounded-lg bg-gray-300 text-gray-700"
                >
                    Huỷ
                </button>

                <button
                    onClick={handleCreateDevice}
                    disabled={isSaveDisabled}
                    className="px-4 py-2 text-sm rounded-lg bg-green-600 text-white disabled:bg-gray-400"
                >
                    Lưu
                </button>
            </div>
        </div>
    );
};

export default DeviceCreateForm;
