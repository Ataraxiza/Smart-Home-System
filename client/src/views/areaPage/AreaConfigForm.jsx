import { useState } from "react";
import ConfigForm from "../components/ConfigForm";

import {
    hasInvalidRange,
    useAreaLimitsController,
    validateAreaForm,
} from "../../controllers/businessUtils/AreaPageBusiness";

import { useFetchAreaData, } from "../../controllers/businessUtils/AreaPageHooks";

import {
    getAreasHandler,
    updateAreaHandler,
    deleteAreaHandler,
} from "../../controllers/pages/AreaPageController";

const AreaConfigForm = ({ areaId, onClickingButton, setAreasList }) => {
    const [name, setName] = useState("");
    const [appliancesNum, setAppliancesNum] = useState(0);

    const {
        tempLimits,
        lightLimits,
        tempDupFlags,
        lightDupFlags,
        handleAddLimit,
        handleRemoveLimit,
        handleLimitChange,
        setTempLimits,
        setLightLimits,
    } = useAreaLimitsController();

    // Fetch area data on mount
    useFetchAreaData(areaId, {
        setName,
        setAppliancesNum,
        setTempLimits,
        setLightLimits,
    });

    const isSaveDisabled = validateAreaForm(name, tempLimits, lightLimits);

    const isDeleteDisabled = appliancesNum > 0;

    const handleSaveArea = async () => {
        try {
            await updateAreaHandler(areaId, name, tempLimits, lightLimits);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch (err) {
            console.error("Error saving area:", err);
            alert("Không thể lưu cấu hình phòng, vui lòng thử lại.");
        }
    };

    const handleDeleteArea = async () => {
        if (isDeleteDisabled) return;
        if (!window.confirm("Bạn có chắc muốn xóa phòng này?")) return;
        try {
            await deleteAreaHandler(areaId);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch {
            alert("Không thể xóa phòng, vui lòng thử lại.");
        }
    };

    const renderLimits = (type, limits, dupFlags = []) => {
        if (!limits || !limits.length) {
            limits = [
                type === "light"
                    ? { upperValue: "", lowerValue: "", time: "" }
                    : { value: "", time: "" },
            ];
        }

        return limits.map((item, index) => {
            const hasInvalidLightRange = type === "light" &&
                hasInvalidRange(item.lowerValue, item.upperValue);

            return (
                <div key={index} className="mb-3">
                    <div className="flex items-center gap-1">
                        {type === "light" ? (
                            <>
                                <input
                                    type="number"
                                    placeholder="Giới hạn dưới"
                                    value={item.lowerValue || ""}
                                    onChange={(e) =>
                                        handleLimitChange(type, index, "lowerValue", e.target.value)
                                    }
                                    className="border px-2 py-1 rounded border-gray-300 w-16"
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    placeholder="Giới hạn trên"
                                    value={item.upperValue || ""}
                                    onChange={(e) =>
                                        handleLimitChange(type, index, "upperValue", e.target.value)
                                    }
                                    className={`border px-2 py-1 rounded w-16 ${hasInvalidLightRange
                                        ? "border-red-500"
                                        : "border-gray-300"
                                        }`}
                                />
                            </>
                        ) : (
                            <input
                                type="number"
                                placeholder="Giới hạn nhiệt độ"
                                value={item.value || ""}
                                onChange={(e) =>
                                    handleLimitChange(type, index, "value", e.target.value)
                                }
                                className="border px-2 py-1 rounded border-gray-300 w-32"
                            />
                        )}

                        <span className="px-1">-</span>

                        <input
                            type="time"
                            value={item.time || ""}
                            onChange={(e) =>
                                handleLimitChange(type, index, "time", e.target.value)
                            }
                            className={`border px-2 py-1 rounded ${dupFlags[index]
                                ? "border-red-500"
                                : "border-gray-300"
                                }`}
                        />

                        <button
                            type="button"
                            onClick={() => handleAddLimit(type)}
                            className="ml-2 text-green-500 font-bold"
                        >
                            +
                        </button>

                        <button
                            type="button"
                            onClick={() => handleRemoveLimit(type, index)}
                            className="ml-2 text-red-500 font-bold"
                            disabled={limits.length === 0}
                        >
                            ×
                        </button>
                    </div>

                    {dupFlags[index] && (
                        <p className="text-xs text-red-500 mt-1">
                            Trùng thời gian với giới hạn khác
                        </p>
                    )}
                    {hasInvalidLightRange && (
                        <p className="text-xs text-red-500 mt-1">
                            Giới hạn trên phải lớn hơn giới hạn dưới trên 10%
                        </p>
                    )}
                </div>
            );
        });
    };

    return (
        <ConfigForm
            title="Cấu hình phòng"
            onClose={onClickingButton}
            onSave={handleSaveArea}
            onDelete={handleDeleteArea}
            isSaveDisabled={isSaveDisabled}
            isDeleteDisabled={isDeleteDisabled}
        >
            <div className="flex flex-col">
                <label className="text-sm font-medium">Tên phòng</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border border-gray-300 px-2 py-1 rounded"
                />
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-medium">Số thiết bị</label>
                <input
                    type="number"
                    value={appliancesNum}
                    readOnly
                    className="border border-gray-300 px-2 py-1 rounded bg-gray-100 text-gray-600"
                />
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-medium">Giới hạn nhiệt độ</label>
                {renderLimits("temp", tempLimits, tempDupFlags)}
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-medium">Giới hạn ánh sáng</label>
                {renderLimits("light", lightLimits, lightDupFlags)}
            </div>
        </ConfigForm>
    );
};

export default AreaConfigForm;
