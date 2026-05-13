import React, { useState, useEffect } from "react";
import { assets } from "../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import MenuItems from "./MenuItems";
import { CirclePlus, LogOut, HelpCircle } from "lucide-react";
import { UserButton, useClerk } from "@clerk/clerk-react";
import { useSelector } from "react-redux";
import SettingsDropdown from "./SettingsDropdown";

function Sidebar({ sidebarOpen, setSidebarOpen }) {
    const navigate = useNavigate();
    const user = useSelector((state) => state.user.value);
    const { signOut } = useClerk();

    // State for settings and support
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [language, setLanguage] = useState("en");

    // Apply dark mode to document
    useEffect(() => {
        if (isDarkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    }, [isDarkMode]);

    return (
        <div
            className={`
                fixed sm:static
                top-14 sm:top-0
                left-0
                h-[calc(100%-56px)] sm:h-full
                w-60
                bg-gradient-to-b from-white to-gray-50/50
                border-r border-gray-200/60
                flex flex-col
                transform transition-transform duration-300 ease-in-out
                z-50
                shadow-xl sm:shadow-md
                ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
                sm:translate-x-0
            `}
        >
            {/* Logo Section */}
            <div className="p-6 pb-2">
                <div className="hidden sm:block">
                    <img
                        src={assets.logo}
                        alt="logo"
                        className="w-28 cursor-pointer hover:opacity-80 transition-opacity duration-200"
                        onClick={() => navigate("/")}
                    />
                </div>
            </div>

            {/* Navigation Menu */}
            <div className="flex-1 px-4 py-2">
                <MenuItems setSidebarOpen={setSidebarOpen} />

                {/* Create Post Button */}
                <Link
                    to="/create-post"
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center justify-center gap-2.5 py-3 mt-4 mx-4 rounded-xl bg-gradient-to-r from-green-600 via-emerald-500 to-lime-500 text-white font-medium shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
                >
                    <CirclePlus className="w-5 h-5" />
                    Tạo bài viết
                </Link>

                {/* Additional Options */}
                <div className="mt-6 space-y-1 px-4">
                    <SettingsDropdown
                        isDarkMode={isDarkMode}
                        setIsDarkMode={setIsDarkMode}
                        language={language}
                        setLanguage={setLanguage}
                    />
                    <Link
                        to="/support"
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                    >
                        <HelpCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">
                            Trợ giúp & Hỗ trợ
                        </span>
                    </Link>
                </div>
            </div>

            {/* User Profile Section */}
            <div className="p-4 border-t border-gray-200 bg-white/60 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                        <div className="relative">
                            <UserButton />
                        </div>
                        <div className="min-w-0 flex-1">
                            <h1 className="text-sm font-semibold text-gray-900 truncate">
                                {user.full_name}
                            </h1>
                            <p className="text-xs text-gray-500 truncate">
                                @{user.username}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={signOut}
                        className="ml-2 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        title="Sign out"
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Sidebar;
