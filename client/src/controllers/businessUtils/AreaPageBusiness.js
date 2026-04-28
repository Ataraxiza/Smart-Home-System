import { useState, useMemo } from "react";

/* -------------------------------------------------------------------------- */
/*                          🔹 AREA STATUS DISPLAY UTILS                     */
/* ------------------------------------------------------------------------- */
export const statusCategories = [
    { key: "all", label: "Tất cả" },
    { key: "low", label: "Thấp" },
    { key: "normal", label: "Phù hợp" },
    { key: "unsupervised", label: "Không được giám sát" },
    { key: "warning", label: "Sắp chạm ngưỡng cảnh báo" },
    { key: "critical", label: "Vượt ngưỡng cảnh báo" },
];

export const statusColors = {
    all: "bg-blue-100 text-gray-800",
    low: "bg-purple-100 text-green-700",
    normal: "bg-green-100 text-green-700",
    unsupervised: "bg-gray-100 text-gray-700",
    warning: "bg-orange-100 text-yellow-700",
    critical: "bg-red-100 text-red-700",
};

/* -------------------------------------------------------------------------- */
/*                            🔹 AREA CARD LIMITS UTILS                      */
/* ------------------------------------------------------------------------- */

const getDuplicateFlags = (arr) => {
    const seen = new Set();
    return arr.map(({ time }) => {
        if (!time) return false;
        if (seen.has(time)) return true;
        seen.add(time);
        return false;
    });
};

export const hasInvalidRange = (lower, upper) => {
    return lower !== "" &&
        upper !== "" &&
        lower !== null &&
        upper !== null &&
        Number(upper) - 10 <= Number(lower);
};

const addLimit = (limits, type) => [
    ...limits,
    type === "light"
        ? { upperValue: "", lowerValue: "", time: "" }
        : { value: "", time: "" },
];

const removeLimit = (limits, i) => limits.filter((_, idx) => idx !== i);

const updateLimit = (limits, i, field, val) => {
    const newLimits = [...limits];
    newLimits[i] = { ...newLimits[i], [field]: val };
    return newLimits;
};

export const useAreaLimitsController = (
    initialTemp = [{ value: "", time: "" }],
    initialLight = [{ upperValue: "", lowerValue: "", time: "" }]
) => {
    const [limits, setLimits] = useState({
        temp: initialTemp,
        light: initialLight,
    });

    const tempDupFlags = getDuplicateFlags(limits.temp);
    const lightDupFlags = getDuplicateFlags(limits.light);

    const update = (type, updater) =>
        setLimits((prev) => ({ ...prev, [type]: updater(prev[type]) }));

    const handleAddLimit = (type) =>
        update(type, (arr) => addLimit(arr, type));

    const handleRemoveLimit = (type, i) =>
        update(type, (arr) => removeLimit(arr, i));

    const handleLimitChange = (type, i, field, val) =>
        update(type, (arr) => updateLimit(arr, i, field, val));

    const setTempLimits = (newLimits) =>
        setLimits((prev) => ({ ...prev, temp: newLimits }));

    const setLightLimits = (newLimits) =>
        setLimits((prev) => ({ ...prev, light: newLimits }));

    return {
        tempLimits: limits.temp, setTempLimits,
        lightLimits: limits.light, setLightLimits,
        tempDupFlags,
        lightDupFlags,
        handleAddLimit,
        handleRemoveLimit,
        handleLimitChange,
    };
};

export const validateAreaForm = (name, tempLimits, lightLimits) => {
    const normalize = (v) => (v === null || v === undefined ? "" : v);

    const tempDupFlags = getDuplicateFlags(tempLimits);
    const lightDupFlags = getDuplicateFlags(lightLimits);

    const isDuplicatingLimits =
        tempDupFlags.includes(true) ||
        lightDupFlags.includes(true);

    const isInvalidTemp = tempLimits.some((t) => {
        const value = normalize(t.value);
        const time = normalize(t.time);
        return (value && !time) || (!value && time);
    });

    const isInvalidLight = lightLimits.some((l) => {
        const lower = normalize(l.lowerValue);
        const upper = normalize(l.upperValue);
        const time = normalize(l.time);

        const hasAnyBound = lower !== "" || upper !== "";
        const hasTime = time !== "";

        const missingTime = hasAnyBound && !hasTime;
        const missingBounds = hasTime && !hasAnyBound;

        return missingTime || missingBounds || hasInvalidRange(lower, upper);
    });


    return (
        isDuplicatingLimits ||
        isInvalidTemp ||
        isInvalidLight ||
        !name.trim()
    );
};


/* -------------------------------------------------------------------------- */
/*                          🔹 AREA ACTIVE LIMIT LOGIC                       */
/* ------------------------------------------------------------------------- */

// 🌡️ AreaPage & AreaCard: Temperature active limit logic
export const getTempActiveLimit = (limits, currentMinutes) => {
    if (!limits || !Array.isArray(limits) || limits.length === 0) return null;

    const validLimits = limits.filter(l => l && l.value);
    if (validLimits.length === 0) return null;

    if (validLimits.length === 1) return validLimits[0];

    const sorted = [...validLimits].sort((a, b) => {
        const [ah, am] = a.time.split(":").map(Number);
        const [bh, bm] = b.time.split(":").map(Number);
        return (ah * 60 + am) - (bh * 60 + bm);
    });

    for (let i = 0; i < sorted.length; i++) {
        const [h, m] = sorted[i].time.split(":").map(Number);
        const start = h * 60 + m;

        const next = sorted[(i + 1) % sorted.length];
        const [nh, nm] = next.time.split(":").map(Number);
        const nextStart = nh * 60 + nm;

        const isInRange =
            (start <= currentMinutes && currentMinutes < nextStart) ||
            (i === sorted.length - 1 && (currentMinutes >= start || currentMinutes < nextStart));

        if (isInRange) return sorted[i];
    }

    return sorted[0];
};

// 💡 AreaPage & AreaCard: Light active limit logic
export const getLightActiveLimit = (limits, currentMinutes) => {
    if (!limits || limits.length === 0) return null;

    const validLimits = limits.filter(l => l && (l.upperValue || l.lowerValue));
    if (validLimits.length === 0) return null;

    if (validLimits.length === 1) return validLimits[0];

    const sorted = [...validLimits].sort((a, b) => {
        const [ah, am] = a.time.split(":").map(Number);
        const [bh, bm] = b.time.split(":").map(Number);
        return ah * 60 + am - (bh * 60 + bm);
    });

    for (let i = 0; i < sorted.length; i++) {
        const [h, m] = sorted[i].time.split(":").map(Number);
        const start = h * 60 + m;

        const next = sorted[(i + 1) % sorted.length];
        const [nh, nm] = next.time.split(":").map(Number);
        const nextStart = nh * 60 + nm;

        if (
            (start <= currentMinutes && currentMinutes < nextStart) ||
            (i === sorted.length - 1 && (currentMinutes >= start || currentMinutes < nextStart))
        ) {
            return sorted[i];
        }
    }

    return sorted[0];
};

/* -------------------------------------------------------------------------- */
/*                           🔹 AREA STATUS LOGIC                            */
/* ------------------------------------------------------------------------- */

// 🌡️ AreaPage & AreaCard: Temperature status logic
export const getTemperatureStatus = (temperature, activeLimit) => {
    if (!temperature) return "unsupervised";
    if (!activeLimit) return "normal";

    const threshold = Number(activeLimit.value);
    if (temperature >= threshold) return "critical";
    if (temperature >= threshold - 2) return "warning";
    return "normal";
}

// 💡 AreaPage & AreaCard: Light status logic
export const getLightStatus = (intensity, activeLimit) => {
    if (!intensity) return "unsupervised";
    if (!activeLimit) return "normal";

    const upper = activeLimit.upperValue ? Number(activeLimit.upperValue) : null;
    const lower = activeLimit.lowerValue ? Number(activeLimit.lowerValue) : null;

    if (upper == null && lower == null) return "normal";
    if (upper == null) {
        if (intensity <= lower) return "low";
        return "normal";
    }
    if (lower == null) {
        if (intensity >= upper) return "critical";
        if (intensity >= upper - 10) return "warning";
        return "normal";
    }

    if (intensity >= upper) return "critical";
    if (intensity >= upper - 10) return "warning";
    if (intensity > lower && intensity < upper - 10) return "normal";
    if (intensity <= lower) return "low";
    return "normal";
}