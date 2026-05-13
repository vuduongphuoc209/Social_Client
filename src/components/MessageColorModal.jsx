import React from "react";

const colors = [
    "#20b93a",
    "#FF6B6B",
    "#4ECDC4",
    "#FFE66D",
    "#95E1D3",
    "#C7CEEA",
    "#FF9999",
    "#FFCC99",
    "#99CCFF",
    "#FF99CC",
];

function MessageColorModal({ show, onClose, messageColor, setMessageColor }) {
    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-in fade-in zoom-in duration-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-5">
                    Chọn màu tin nhắn
                </h3>

                <div className="grid grid-cols-5 gap-3 mb-6">
                    {colors.map((color) => (
                        <button
                            key={color}
                            onClick={() => {
                                setMessageColor(color);
                                onClose();
                            }}
                            className="
                                w-12 h-12 rounded-2xl
                                transition-all duration-200
                                active:scale-90
                                shadow-sm hover:shadow-md
                                border-4
                            "
                            style={{
                                backgroundColor: color,
                                borderColor:
                                    messageColor === color
                                        ? "#111827"
                                        : "transparent",
                            }}
                        />
                    ))}
                </div>
                <button
                    onClick={onClose}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-all active:scale-95"
                >
                    OK
                </button>
            </div>
        </div>
    );
}

export default MessageColorModal;
