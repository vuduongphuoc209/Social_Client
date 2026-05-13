import React from "react";

const BackgroundColorModal = ({
    show,
    onClose,
    backgroundColor,
    setBackgroundColor,
}) => {
    const colors = [
        "#ffffff", // White (default)
        "#1e1e1e", // black
        "#ffe6e6", // Light Red
        "#e6f3ff", // Light Blue
        "#e6ffe6", // Light Green
        "#fff9e6", // Light Yellow
        "#f0e6ff", // Light Purple
        "#ffe6f0", // Light Pink
        "#e6ffff", // Light Cyan
        "#fff0e6", // Light Orange
    ];

    if (!show) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 max-w-sm w-full mx-4 shadow-2xl animate-in fade-in zoom-in duration-200">
                <h3 className="text-lg font-semibold text-slate-800 mb-5">
                    Chọn màu nền chat
                </h3>

                <div className="grid grid-cols-5 gap-3 mb-6">
                    {colors.map((color) => (
                        <button
                            key={color}
                            onClick={() => {
                                setBackgroundColor(color);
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
                                    backgroundColor === color
                                        ? "#111827"
                                        : "transparent",
                                boxShadow:
                                    color === "#ffffff"
                                        ? "inset 0 0 0 1px #ddd, 0 1px 3px rgba(0,0,0,0.1)"
                                        : "0 1px 3px rgba(0,0,0,0.1)",
                            }}
                        />
                    ))}
                </div>
                <button
                    onClick={onClose}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 rounded-lg transition-all active:scale-95"
                >
                    Xác nhận
                </button>
            </div>
        </div>
    );
};

export default BackgroundColorModal;
