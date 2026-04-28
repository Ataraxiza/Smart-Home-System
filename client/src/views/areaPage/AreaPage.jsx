import { useState, useEffect } from "react";
import { Thermometer, Sun } from "lucide-react";

import AreaCard from "./AreaCard";
import AreaCreateForm from "./AreaCreateForm";
import AreaConfigForm from "./AreaConfigForm";
import FilterDropdown from "../components/FilterDropdown";
import EnvironmentLogPanel from "./EnvironmentLogPanel";

import {
    statusCategories,
    getTempActiveLimit,
    getLightActiveLimit,
    getTemperatureStatus,
    getLightStatus,
} from "../../controllers/businessUtils/AreaPageBusiness";

import { useAreaPageFilter } from "../../controllers/businessUtils/AreaPageHooks";

import { saveEnvironmentLogHandler } from "../../controllers/pages/AreaPageController";

/* -------------------------------------------------------------------------- */
/*                🔹 Sub-component: Handles saving environment logs           */
/* -------------------------------------------------------------------------- */

const AreaWithLogging = ({ area, currentMinutes, setAreasList, setEditingArea, currentTime }) => {
    const tempActiveLimit = getTempActiveLimit(area.temperatureLimits || [], currentMinutes);
    const lightActiveLimit = getLightActiveLimit(area.lightLimits || [], currentMinutes);
    const [logChanged, setLogChanged] = useState(false);

    /* ------------------------ 🌡️ Save temperature log ------------------------ */
    useEffect(() => {
        if (area.temperature == null) return;

        saveEnvironmentLogHandler({
            value: area.temperature,
            type: "temp",
            status: getTemperatureStatus(area.temperature, tempActiveLimit),
            areaID: area._id,
        })
            .then(() => {
                setLogChanged((prev) => !prev);
            })
            .catch((err) => console.error("❌ Failed to save temp log:", err));
    }, [area.temperature]);

    /* --------------------------- 💡 Save light log --------------------------- */
    useEffect(() => {
        if (area.lightIntensity == null) return;

        saveEnvironmentLogHandler({
            value: area.lightIntensity,
            type: "light",
            status: getLightStatus(area.lightIntensity, lightActiveLimit),
            areaID: area._id,
        })
            .then(() => {
                setLogChanged((prev) => !prev);
            })
            .catch((err) => console.error("❌ Failed to save light log:", err));
    }, [area.lightIntensity]);

    return (
        <div className="flex flex-col md:flex-row gap-4 h-60">
            <div className="flex-shrink-0">
                <AreaCard
                    areaId={area._id}
                    name={area.areaName}
                    appliancesNum={area.appliancesNum}
                    temperature={area.temperature ?? null}
                    tempActiveLimit={tempActiveLimit ?? null}
                    temperatureStatus={getTemperatureStatus(area.temperature ?? null, tempActiveLimit)}
                    lightIntensity={area.lightIntensity ?? null}
                    lightActiveLimit={lightActiveLimit ?? null}
                    lightStatus={getLightStatus(area.lightIntensity ?? null, lightActiveLimit)}
                    onConfig={() => setEditingArea(area._id)}
                    currentTime={currentTime}
                    temperatureLimits={area.temperatureLimits}
                    lightLimits={area.lightLimits}
                    tempLedFeed={area.tempLedFeed}
                    lightLedFeed={area.lightLedFeed}
                    setAreasList={setAreasList}
                />
            </div>

            <div className="flex-1">
                <EnvironmentLogPanel
                    areaId={area._id}
                    areaName={area.areaName}
                    logChanged={logChanged}
                />
            </div>
        </div>
    );
};

/* -------------------------------------------------------------------------- */
/*                               🔹 Area Page                                 */
/* -------------------------------------------------------------------------- */

const AreaPage = ({ areasList, setAreasList, currentMinutes, currentTime }) => {
    const [creatingArea, setCreatingArea] = useState(false);
    const [editingArea, setEditingArea] = useState(null);

    const {
        nameFilter, setNameFilter,
        tempFilter, setTempFilter,
        lightFilter, setLightFilter,
        filteredAreas,
    } = useAreaPageFilter(areasList);

    return (
        <div className="p-6 space-y-6">
            <div className="text-sm text-gray-500 mb-1">
                Tổng cộng {filteredAreas.length} phòng
            </div>

            <div className="flex flex-wrap justify-between items-center gap-y-4">
                <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                    <input
                        type="text"
                        placeholder="Tìm theo tên phòng..."
                        value={nameFilter}
                        onChange={(e) => setNameFilter(e.target.value)}
                        className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />

                    <FilterDropdown
                        icon={<Thermometer size={20} />}
                        value={tempFilter}
                        onSelect={setTempFilter}
                        options={statusCategories.filter(option => option.key !== "low")}
                    />

                    <FilterDropdown
                        icon={<Sun size={20} />}
                        value={lightFilter}
                        onSelect={setLightFilter}
                        options={statusCategories}
                    />
                </div>

                <button
                    onClick={() => setCreatingArea(true)}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
                >
                    Tạo phòng
                </button>
            </div>

            {creatingArea && (
                <AreaCreateForm
                    onClickingButton={() => setCreatingArea(false)}
                    setAreasList={setAreasList}
                />
            )}

            <div className="flex flex-col gap-6 mt-4">
                {filteredAreas.map((area) => (
                    <AreaWithLogging
                        key={area._id}
                        area={area}
                        currentMinutes={currentMinutes}
                        setAreasList={setAreasList}
                        setEditingArea={setEditingArea}
                        currentTime={currentTime}
                    />
                ))}
            </div>

            {editingArea && (
                <AreaConfigForm
                    areaId={editingArea}
                    onClickingButton={() => setEditingArea(null)}
                    setAreasList={setAreasList}
                />
            )}
        </div>
    );
};

export default AreaPage;
