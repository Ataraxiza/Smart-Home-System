import { Home, DoorClosed, Cable } from "lucide-react";

const Sidebar = ({ setPage }) => {
    const menu = [
        { icon: <DoorClosed size={20} />, label: "Phòng", page: "AreaPage" },
        { icon: <Cable size={20} />, label: "Bảng thiết bị", page: "DeviceBoardPage" },
    ];

    return (
        <aside className="w-64 h-screen bg-gray-900 text-gray-100 flex flex-col">
            <div className="p-6 text-2xl font-bold border-b border-gray-800">
                SmartHome
            </div>
            <nav className="flex-1 p-4 space-y-2">
                {menu.map((item, i) => (
                    <button
                        key={i}
                        onClick={() => setPage(item.page)}
                        className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-800 rounded-lg transition"
                    >
                        <span className="mr-3">{item.icon}</span>
                        {item.label}
                    </button>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;
