import { useState } from "react";
import { DoorClosed, PlugZap, Radar } from "lucide-react";

const DashboardPage = () => {

    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: "area",
            roomName: "Phòng khách",
            status: "warning",
            message: "vượt ngưỡng nhiệt độ",
            timestamp: "10:23 AM",
        },
        {
            id: 2,
            type: "area",
            roomName: "Phòng ngủ",
            status: "disconnected",
            message: "mất kết nối",
            timestamp: "10:25 AM",
        },
        {
            id: 3,
            type: "device",
            deviceName: "Light 1",
            roomName: "Bếp",
            status: "on",
            message: "đã được bật",
            timestamp: "10:30 AM",
        },
        {
            id: 4,
            type: "device",
            deviceName: "Light 2",
            roomName: "Phòng ngủ",
            status: "off",
            message: "đã được tắt",
            timestamp: "10:32 AM",
        },
    ]);

    const getDeviceColor = (notif) => {
        if (notif.status === "on") return "bg-green-100";
        if (notif.status === "off") return "bg-red-100";
        if (notif.status === "disconnected") return "bg-gray-200";
        return "bg-white";
    };

    const getAreaColors = (notif) => {
        if (notif.status === "warning")
            return "bg-gradient-to-r from-yellow-100 via-yellow-50 to-yellow-100 border-orange-500";
        if (notif.status === "disconnected") return "bg-gray-200 border-gray-400";
        return "bg-white border-gray-200";
    };

    return (
        <div className="p-6 space-y-6">
            <h2 className="text-xl font-bold text-blue-600 mb-4 font-sans tracking-wide">
                Tổng quan hệ thống
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow flex flex-col items-center">
                    <DoorClosed size={36} className="text-blue-500 mb-2" />
                    <p className="text-gray-500 text-sm">Phòng</p>
                    <p className="text-2xl font-semibold">{2}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow flex flex-col items-center">
                    <PlugZap size={36} className="text-green-500 mb-2" />
                    <p className="text-gray-500 text-sm">Thiết bị điện</p>
                    <p className="text-2xl font-semibold">{`0`}</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow flex flex-col items-center">
                    <Radar size={36} className="text-red-500 mb-2" />
                    <p className="text-gray-500 text-sm">Cảm biến</p>
                    <p className="text-2xl font-semibold">{4}</p>
                </div>
            </div>

            <h2 className="text-xl font-bold text-purple-600 mt-8 mb-4 font-sans tracking-wide">
                Thông báo
            </h2>
            <div className="space-y-4">
                {notifications.map((notif) => {
                    const isArea = notif.type === "area";
                    const baseClasses = `p-4 rounded-lg relative shadow-lg ${isArea ? "border-2" : ""}`;
                    const colorClasses = isArea ? getAreaColors(notif) : getDeviceColor(notif);

                    return (
                        <div key={notif.id} className={`${baseClasses} ${colorClasses}`}>
                            {isArea &&
                                (notif.status === "warning" || notif.status === "disconnected") && (
                                    <div
                                        className={`absolute -inset-1 rounded-lg border-2 ${notif.status === "warning" ? "border-orange-500" : "border-gray-400"
                                            } opacity-50 pointer-events-none`}
                                    ></div>
                                )}

                            <p className="text-gray-800 relative z-10">
                                {isArea ? (
                                    <>
                                        Phòng <span className="font-semibold">{notif.roomName}</span> {notif.message}
                                    </>
                                ) : (
                                    <>
                                        Thiết bị <span className="font-semibold">{notif.deviceName}</span> ở phòng{" "}
                                        <span className="font-semibold">{notif.roomName}</span> {notif.message}
                                    </>
                                )}
                            </p>
                            <p className="text-gray-400 text-xs mt-1 relative z-10">{notif.timestamp}</p>

                            <div className="flex justify-end mt-2">
                                <button
                                    onClick={() => { console.log("Opened Noti"); }}
                                    className="text-sm px-3 py-1.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-all"
                                >
                                    Xem chi tiết
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default DashboardPage;
