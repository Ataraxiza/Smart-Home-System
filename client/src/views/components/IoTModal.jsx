const IoTModal = ({
    title,
    loading,
    primaryLabel,
    secondaryLabel,
    primaryApi,
    secondaryApi,
    setPrimaryApi,
    setSecondaryApi,
    onClose,
    onSave,
    validationError,
}) => {
    return (
        <div className="absolute inset-0 flex items-center justify-center z-20 bg-black/30 backdrop-blur-sm">
            <div className="bg-white p-4 rounded-xl shadow-2xl flex flex-col gap-2 w-80 border border-gray-200 relative text-sm">
                {loading && (
                    <div className="absolute inset-0 bg-white/70 flex items-center justify-center rounded-xl">
                        Đang tải dữ liệu...
                    </div>
                )}

                <h3 className="font-semibold text-gray-800 text-base">
                    {title}
                </h3>

                {/* PRIMARY API */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">{primaryLabel}</label>
                    <input
                        className="border rounded px-2 py-1"
                        value={primaryApi}
                        onChange={(e) => setPrimaryApi(e.target.value)}
                        disabled={loading}
                    />
                </div>

                {/* SECONDARY API */}
                <div className="flex flex-col gap-1">
                    <label className="text-sm">{secondaryLabel}</label>
                    <input
                        className="border rounded px-2 py-1"
                        value={secondaryApi}
                        onChange={(e) => setSecondaryApi(e.target.value)}
                        disabled={loading}
                    />
                </div>

                {validationError && (
                    <p className="text-xs text-red-500">{validationError}</p>
                )}

                <div className="flex justify-end gap-2 mt-3">
                    <button
                        className="px-3 py-1 bg-gray-300 rounded"
                        onClick={onClose}
                        disabled={loading}
                    >
                        Hủy
                    </button>
                    <button
                        className={`px-3 py-1 rounded text-white ${validationError
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700"
                            }`}
                        onClick={onSave}
                        disabled={loading || !!validationError}
                    >
                        Lưu
                    </button>
                </div>
            </div>
        </div>
    );
};

export default IoTModal;
