import { useState, useEffect } from "react";
import { Power, CircleArrowOutUpRight, Radio } from "lucide-react";
import DeviceIoTModal from "./DeviceIoTModal";
import {
    deviceStatusCategories,
    deviceStatusColors,
    deviceTypeIcons,
} from "../../controllers/businessUtils/DeviceBoardBusiness";
import { getDeviceByIdHandler } from "../../controllers/pages/DeviceBoardController";
import { publishToAioFeed } from "../../controllers/api/mqttBroker";

const getLabel = (arr, key) => {
    const item = arr.find(i => i.key === key);
    return item ? item.label : "Không kết nối";
};

const DeviceCard = ({
    _id,
    iotName,
    type,
    state,
    value,
    onConfig,
    setDevicesList,
}) => {
    const [isControlOpen, setIsControlOpen] = useState(false);
    const [isIoTOpen, setIsIoTOpen] = useState(false);
    const [change, setChange] = useState(value || 0);
    const [apiURL, setApiURL] = useState("");
    const [isPublishing, setIsPublishing] = useState(false);

    const DeviceIcon = deviceTypeIcons[type];
    const ControlIcon = type === "fan" ? CircleArrowOutUpRight : Power;

    // Fetch device API URLs
    useEffect(() => {
        if (!_id) return;
        (async () => {
            try {
                const device = await getDeviceByIdHandler(_id);
                setApiURL(device.apiURL || "");
            } catch (err) {
                console.error("Failed to fetch device API URLs:", err);
            }
        })();
    }, [_id]);

    const handleSubmit = (val) => {
        if (!apiURL || isPublishing) return;

        setChange(val);
        setIsControlOpen(false);
        setIsPublishing(true);

        try {
            publishToAioFeed(apiURL, val);
            console.log(`Sent value ${val} to feed ${apiURL}`);
        } catch (err) {
            console.error("Failed to publish value to feed:", err);
        }

        // Re-enable button after 2 seconds
        setTimeout(() => setIsPublishing(false), 2000);
    };

    const handleCancel = () => {
        setChange(value);
        setIsControlOpen(false);
    };

    return (
        <div className="bg-white rounded-2xl p-4 shadow hover:shadow-md transition relative">
            {/* Status bar */}
            <div className="h-1 w-full rounded-t bg-gray-200">
                {type === "fan" && value != null && (
                    <div
                        className="h-1 rounded-t bg-green-500 transition-all duration-300"
                        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
                    />
                )}
                {type !== "fan" && (
                    <div
                        className={`h-1 rounded-t ${deviceStatusColors[state] || deviceStatusColors.disconnected}`}
                    />
                )}
            </div>


            {/* Header */}
            <div className="flex justify-between items-center mt-2 mb-3">
                <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                        {DeviceIcon && <DeviceIcon size={24} />}
                    </div>
                    <h3 className="font-medium text-gray-800">{iotName}</h3>
                </div>

                <div className="relative flex flex-col items-center">
                    {/* Control button */}
                    <button
                        onClick={() => setIsControlOpen(true)}
                        disabled={!apiURL || isPublishing}
                        className={`p-2 rounded-full transition ${state === "active"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-gray-100 text-gray-600"
                            } ${!apiURL || isPublishing ? "opacity-40 cursor-not-allowed" : "hover:bg-blue-200"}`}
                    >
                        <ControlIcon size={18} />
                    </button>

                    {/* IoT API button */}
                    <button
                        onClick={() => setIsIoTOpen(true)}
                        title="Cấu hình API IoT"
                        className="absolute top-10 p-2 rounded hover:bg-gray-200 text-gray-600"
                    >
                        <Radio size={24} />
                    </button>
                </div>
            </div>

            {/* State */}
            <p className="text-sm text-gray-500 mb-10">
                Trạng thái: {getLabel(deviceStatusCategories, state)}
            </p>

            {/* Device config button */}
            <div className="absolute bottom-2 right-5">
                <button
                    onClick={onConfig}
                    title="Cấu hình thiết bị"
                    className="text-2xl font-bold text-gray-700 hover:text-gray-900"
                >
                    …
                </button>
            </div>

            {/* Control Modal */}
            {isControlOpen && (
                <div className="absolute inset-0 flex justify-center items-center bg-black/50">
                    <div className="bg-white p-6 rounded-xl shadow-lg w-80">
                        <h3 className="text-xl font-semibold mb-4">Điều khiển</h3>
                        {type === "light" ? (
                            <div className="flex flex-col">
                                <button
                                    onClick={() => handleSubmit(1)}
                                    className="p-2 mb-2 text-white bg-green-500 rounded-md"
                                >
                                    Bật đèn
                                </button>
                                <button
                                    onClick={() => handleSubmit(0)}
                                    className="p-2 text-white bg-red-500 rounded-md"
                                >
                                    Tắt đèn
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="p-2 border rounded-md"
                                >
                                    Huỷ
                                </button>
                            </div>
                        ) : (
                            <div className="flex flex-col">
                                <label className="mb-2 text-sm text-gray-600">
                                    Chỉnh tốc độ quạt (0 - 100)
                                </label>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={change}
                                    onChange={(e) => setChange(Number(e.target.value))}
                                    className="p-2 border rounded-md mb-4"
                                />
                                <button
                                    onClick={() => handleSubmit(change)}
                                    className="p-2 text-white bg-blue-500 rounded-md"
                                >
                                    Thay đổi
                                </button>
                                <button
                                    onClick={handleCancel}
                                    className="p-2 border rounded-md"
                                >
                                    Huỷ
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* IoT Modal */}
            {isIoTOpen && (
                <DeviceIoTModal
                    deviceId={_id}
                    setDevicesList={setDevicesList}
                    onClose={() => setIsIoTOpen(false)}
                    setApiURL={setApiURL}
                />
            )}
        </div>
    );
};

export default DeviceCard;
