import { useState, useEffect } from "react";
import { Thermometer, Sun, History } from "lucide-react";

import AreaIoTModal from "./AreaIoTModal";

import {
    statusCategories,
    statusColors,
} from "../../controllers/businessUtils/AreaPageBusiness";

import {
    usePublishTempLED,
    usePublishLightLED,
} from "../../controllers/businessUtils/AreaPageHooks";

const getLabel = (arr, key) =>
    arr.find((i) => i.key === key)?.label || "Không được giám sát";

const AreaCard = ({
    areaId,
    name,
    appliancesNum,
    temperature,
    lightIntensity,
    onConfig,
    currentTime,
    temperatureStatus,
    tempActiveLimit,
    lightActiveLimit,
    lightStatus,
    temperatureLimits,
    lightLimits,
    tempLedFeed,
    lightLedFeed,
    setAreasList,
}) => {

    const [showModal, setShowModal] = useState(false);
    const [inputType, setInputType] = useState("");

    // Auto-publish LED update for temperature
    usePublishTempLED(tempLedFeed, temperatureStatus);

    // Auto-publish LED update for light
    usePublishLightLED(lightLedFeed, lightStatus);

    // Open temp/light IoT modal
    const handleBadgeClick = (type) => {
        setInputType(type);
        setShowModal(true);
    };

    const renderActiveTemperatureLimit = (activeLimit) => {
        if (!activeLimit) return "Không có";
        return `${activeLimit.value}°C`;
    };

    const renderActiveLightLimit = (activeLimit) => {
        if (!activeLimit) return "Không có";
        return `${activeLimit.lowerValue ?? "N/A"} – ${activeLimit.upperValue ?? "N/A"}%`;
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 flex flex-col justify-between hover:shadow-md transition-all relative min-h-[180px] w-[280px]"> {/* Adjusted width here */}
            <div className="flex justify-between items-start mb-3">
                <h2 className="text-lg font-semibold text-gray-800">{name}</h2>

                <div className="flex flex-col gap-2 items-end">
                    {/* Temperature */}
                    <div
                        className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full 
                            ${statusColors[temperatureStatus]}
                            cursor-pointer hover:opacity-90`}
                        onClick={() => handleBadgeClick("temperature")}
                    >
                        <Thermometer size={16} />
                        <span>{getLabel(statusCategories, temperatureStatus)}</span>
                    </div>

                    {/* Light */}
                    <div
                        className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full 
                            ${statusColors[lightStatus]}
                            cursor-pointer hover:opacity-90`}
                        onClick={() => handleBadgeClick("light")}
                    >
                        <Sun size={16} />
                        <span>{getLabel(statusCategories, lightStatus)}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col text-sm text-gray-500">
                <p>Số thiết bị: <span className="font-medium">{appliancesNum}</span></p>
                <p>Nhiệt độ: <span className="font-medium">{temperature ?? "N/A"}°C</span></p>
                <p>Cường độ ánh sáng: <span className="font-medium">{lightIntensity ?? "N/A"}%</span></p>

                <p>Giới hạn nhiệt độ hiện tại: <span className="font-medium">{renderActiveTemperatureLimit(tempActiveLimit)}</span></p>
                <p>Giới hạn ánh sáng hiện tại: <span className="font-medium">{renderActiveLightLimit(lightActiveLimit)}</span></p>

                {onConfig && (
                    <button
                        onClick={onConfig}
                        title="Cấu hình phòng"
                        className="text-2xl font-bold text-gray-700 hover:text-gray-900 self-end mt-2"
                    >
                        …
                    </button>
                )}
            </div>

            {
                showModal && (<AreaIoTModal
                    inputType={inputType}
                    onClose={() => setShowModal(false)}
                    areaId={areaId}
                    name={name}
                    setAreasList={setAreasList}
                />)
            }
        </div>
    );
};

export default AreaCard;
