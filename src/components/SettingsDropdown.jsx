import React, { useState, useRef, useEffect } from "react";
import { Settings, Moon, Sun, Globe, ChevronDown } from "lucide-react";

function SettingsDropdown({
    isDarkMode,
    setIsDarkMode,
    language,
    setLanguage,
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        function handleClickOutside(event) {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const toggleDarkMode = () => {
        setIsDarkMode(!isDarkMode);
        setIsOpen(false);
    };

    const changeLanguage = (lang) => {
        setLanguage(lang);
        setIsOpen(false);
    };

    const languages = [
        { code: "en", name: "English" },
        { code: "vi", name: "Tiếng Việt" },
        { code: "ja", name: "日本語" },
        { code: "ko", name: "한국어" },
    ];

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors duration-200"
            >
                <div className="flex items-center gap-3">
                    <Settings className="w-4 h-4" />
                    <span className="text-sm font-medium">Cài đặt</span>
                </div>
                <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                />
            </button>

            {isOpen && (
                <div className="absolute left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-50 overflow-hidden">
                    {/* Dark Mode Toggle */}
                    <button
                        onClick={toggleDarkMode}
                        className="w-full flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                    >
                        <div className="flex items-center gap-2">
                            {isDarkMode ? (
                                <Moon className="w-4 h-4 text-indigo-600" />
                            ) : (
                                <Sun className="w-4 h-4 text-yellow-500" />
                            )}
                        </div>
                        <div className="flex-1 text-left">
                            <p className="text-sm font-medium">Dark Mode</p>
                            <p className="text-xs text-gray-500">
                                {isDarkMode ? "On" : "Off"}
                            </p>
                        </div>
                    </button>

                    {/* Language Switcher */}
                    <div className="border-t border-gray-100">
                        <div className="px-4 py-2">
                            <div className="flex items-center gap-2 mb-2">
                                <Globe className="w-4 h-4 text-gray-600" />
                                <p className="text-xs font-semibold text-gray-600 uppercase tracking-wide">
                                    Ngôn ngữ
                                </p>
                            </div>
                            <div className="space-y-1">
                                {languages.map((lang) => (
                                    <button
                                        key={lang.code}
                                        onClick={() =>
                                            changeLanguage(lang.code)
                                        }
                                        className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors duration-200 cursor-pointer ${
                                            language === lang.code
                                                ? "bg-indigo-50 text-indigo-700 font-medium"
                                                : "text-gray-700 hover:bg-gray-50"
                                        }`}
                                    >
                                        {lang.name}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default SettingsDropdown;
