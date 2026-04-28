import { useState } from "react";

import {
    hasInvalidRange,
    useAreaLimitsController,
    validateAreaForm
} from "../../controllers/businessUtils/AreaPageBusiness";

import {
    getAreasHandler,
    createAreaHandler
} from "../../controllers/pages/AreaPageController";

const AreaCreateForm = ({ onClickingButton, setAreasList }) => {
    const [name, setName] = useState("");
    const {
        tempLimits,
        lightLimits,
        tempDupFlags,
        lightDupFlags,
        handleAddLimit,
        handleRemoveLimit,
        handleLimitChange,
    } = useAreaLimitsController();

    const isCreateDisabled = validateAreaForm(name, tempLimits, lightLimits);

    const handleCreateArea = async () => {
        try {
            await createAreaHandler(name, tempLimits, lightLimits);
            await getAreasHandler(setAreasList);
            onClickingButton();
        } catch (err) {
            alert("Không thể tạo phòng, vui lòng thử lại.");
        }
    };

    const renderLimits = (type, limits, dupFlags = []) =>
        limits.map((item, index) => {
            const hasInvalidLightRange = type === "light" &&
                hasInvalidRange(item.lowerValue, item.upperValue);

            return (
                <div key={index} className="mb-2">
                    <div className="flex items-center gap-2">
                        {type === "light" ? (
                            <>
                                <input
                                    type="number"
                                    placeholder="Giới hạn dưới"
                                    value={item.lowerValue || ""}
                                    onChange={(e) =>
                                        handleLimitChange(type, index, "lowerValue", e.target.value)
                                    }
                                    className="border px-2 py-1 rounded border-gray-300"
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    placeholder="Giới hạn trên"
                                    value={item.upperValue || ""}
                                    onChange={(e) =>
                                        handleLimitChange(type, index, "upperValue", e.target.value)
                                    }
                                    className={`border px-2 py-1 rounded ${hasInvalidLightRange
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
                                className="border px-2 py-1 rounded border-gray-300"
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

                        {index === limits.length - 1 && (
                            <button
                                type="button"
                                onClick={() => handleAddLimit(type)}
                                className="ml-2 text-green-500 font-bold"
                            >
                                +
                            </button>
                        )}
                        {limits.length > 1 && (
                            <button
                                type="button"
                                onClick={() => handleRemoveLimit(type, index)}
                                className="ml-2 text-red-500 font-bold"
                            >
                                ×
                            </button>
                        )}
                    </div>

                    {dupFlags[index] && (
                        <p className="text-red-500 text-xs mt-1">
                            Trùng thời gian với giới hạn khác
                        </p>
                    )}

                    {hasInvalidLightRange && (
                        <p className="text-red-500 text-xs mt-1">
                            Giới hạn trên phải lớn hơn giới hạn dưới trên 10%
                        </p>
                    )}
                </div>
            );
        });

    return (
        <div className="border p-4 rounded-lg bg-white shadow space-y-4">
            <h3 className="font-semibold">Tạo phòng mới</h3>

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
                <label className="text-sm font-medium">Giới hạn nhiệt độ</label>
                {renderLimits("temp", tempLimits, tempDupFlags)}
            </div>

            <div className="flex flex-col">
                <label className="text-sm font-medium">Giới hạn ánh sáng</label>
                {renderLimits("light", lightLimits, lightDupFlags)}
            </div>

            <div className="flex justify-end gap-2">
                <button
                    onClick={onClickingButton}
                    className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                >
                    Hủy
                </button>
                <button
                    onClick={handleCreateArea}
                    disabled={isCreateDisabled}
                    className={`px-4 py-2 rounded text-white ${isCreateDisabled
                        ? "bg-blue-300 cursor-not-allowed"
                        : "bg-blue-600 hover:bg-blue-700"
                        }`}
                >
                    Tạo
                </button>
            </div>
        </div>
    );
};

export default AreaCreateForm;
