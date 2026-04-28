const FilterDropdown = ({ icon, label, value, onSelect, options }) => {
    return (
        <div className="flex items-center gap-2">
            {icon && <span className="text-gray-600">{icon}</span>}
            <select
                value={value}
                onChange={(e) => onSelect(e.target.value)}
                className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
                {options.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default FilterDropdown;