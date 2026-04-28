const ConfigForm = ({ title, onClose, onSave, onDelete, isSaveDisabled, isDeleteDisabled, children }) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-96 space-y-4">
                <h3 className="text-lg font-semibold">{title}</h3>

                <div className="space-y-4">{children}</div>

                <div className="flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                    >
                        Hủy
                    </button>

                    {onDelete && (
                        <button
                            onClick={onDelete}
                            disabled={isDeleteDisabled}
                            className={`px-4 py-2 rounded text-white ${isDeleteDisabled
                                ? "bg-red-300 cursor-not-allowed"
                                : "bg-red-600 hover:bg-red-700"}`
                            }
                        >
                            Xoá
                        </button>
                    )}


                    <button
                        onClick={onSave}
                        disabled={isSaveDisabled}
                        className={`px-4 py-2 rounded text-white ${isSaveDisabled
                            ? "bg-blue-300 cursor-not-allowed"
                            : "bg-blue-600 hover:bg-blue-700"}`
                        }
                    >
                        Lưu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfigForm;