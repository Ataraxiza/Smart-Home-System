import { deviceStatusColors } from "../../controllers/businessUtils/DeviceBoardBusiness";

const StatusBar = ({ currentStatus, setCurrentStatus, categories }) => {
    return (
        <div className="flex flex-wrap gap-2 mt-4 bg-white p-3 rounded-lg shadow-sm">
            {categories.map((cat) => {
                const isActive = currentStatus === cat.key;

                const activeClass = deviceStatusColors[cat.key] || deviceStatusColors.disconnected;
                const inactiveClass = "bg-gray-100 text-gray-700 hover:bg-gray-200";

                return (
                    <button
                        key={cat.key}
                        onClick={() => setCurrentStatus(cat.key)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive ? activeClass : inactiveClass
                            }`}
                    >
                        {cat.label}
                    </button>
                );
            })}
        </div>
    );
};

export default StatusBar;
