import { useState } from "react";
import DeviceCard from "./DeviceCard";
import StatusBar from "../components/StatusBar";
import FilterDropdown from "../components/FilterDropdown";
import DeviceConfigForm from "./DeviceConfigForm";
import DeviceCreateForm from "./DeviceCreateForm";
import {
    useDeviceBoardPageFilter,
    deviceTypeCategories,
    deviceStatusCategories,
} from "../../controllers/businessUtils/DeviceBoardBusiness";

const DeviceBoardPage = ({ areasList, currentMinutes, currentTime, setAreasList, devicesList, setDevicesList }) => {

    const [creatingDevice, setCreatingDevice] = useState(false);
    const [editingDevice, setEditingDevice] = useState(null);

    const {
        areaFilter,
        setAreaFilter,
        typeFilter,
        setTypeFilter,
        statusFilter,
        setStatusFilter,
        filteredDevices,
    } = useDeviceBoardPageFilter(devicesList);

    // Get area options from areasList
    const allAreaOptions = [
        { key: "all", label: "Tất cả" },
        ...areasList.map((a) => ({
            key: a._id,
            label: a.areaName,
        })),
    ];

    const singleAreaOptions = areasList.map((a) => {
        return {
            key: a._id,
            label: a.areaName,
        };
    });

    return (
        <div className="relative">
            {editingDevice && (
                <div className="fixed inset-0 bg-black bg-opacity-20 backdrop-blur-sm z-40"></div>
            )}

            <div className="p-6 space-y-6 relative z-10">

                {/* ---------------- Count ---------------- */}
                <div className="text-sm text-gray-500 mb-1">
                    Tổng cộng {filteredDevices.length} thiết bị
                </div>

                {/* ---------------- Filters + Create button ---------------- */}
                <div className="flex flex-wrap justify-between items-center gap-y-4">
                    <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                        <div className="flex items-center gap-[4px]">
                            <span className="text-gray-700 text-sm font-medium min-w-[70px]">
                                Phòng:
                            </span>
                            <FilterDropdown
                                value={areaFilter}
                                onSelect={setAreaFilter}
                                options={allAreaOptions}
                            />
                        </div>

                        <div className="flex items-center gap-[4px]">
                            <span className="text-gray-700 text-sm font-medium min-w-[100px]">
                                Loại thiết bị:
                            </span>
                            <FilterDropdown
                                value={typeFilter}
                                onSelect={setTypeFilter}
                                options={deviceTypeCategories}
                            />
                        </div>
                    </div>

                    <button
                        onClick={() => setCreatingDevice(true)} // Open the create form
                        className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 shadow-sm"
                    >
                        Thêm thiết bị
                    </button>
                </div>

                {/* ---------------- DeviceCreateForm ---------------- */}
                {creatingDevice && (
                    <DeviceCreateForm
                        onClickingButton={() => setCreatingDevice(false)} // Close the form
                        isSaveDisabled={false}
                        areaOptions={singleAreaOptions}
                        setAreasList={setAreasList}
                        setDevicesList={setDevicesList}
                    />
                )}

                {/* ---------------- Status bar ---------------- */}
                <StatusBar
                    currentStatus={statusFilter}
                    setCurrentStatus={setStatusFilter}
                    categories={deviceStatusCategories}
                />

                {/* ---------------- Device Cards ---------------- */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative">
                    {filteredDevices.map((device) => {
                        return (
                            <DeviceCard
                                key={device._id}
                                {...device}
                                state={device.state || "disconnected"}
                                onConfig={() => setEditingDevice(device._id)}
                                setDevicesList={setDevicesList}
                            />
                        );
                    })}
                </div>

            </div>

            {/* ---------------- DeviceConfigForm ---------------- */}
            {editingDevice && (
                <DeviceConfigForm
                    onClickingButton={() => setEditingDevice(null)}
                    deviceId={editingDevice}
                    isSaveDisabled={false}
                    isDeleteDisabled={false}
                    areaOptions={singleAreaOptions}
                    setAreasList={setAreasList}
                    setDevicesList={setDevicesList}
                />
            )}

        </div>
    );
};

export default DeviceBoardPage;
