import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Loading from "../components/Loading";
import { useSelector } from "react-redux";
import { assets } from "../assets/assets";

const Layout = () => {
    const user = useSelector((state) => state.user.value);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (!user) return <Loading />;

    return (
        <div className="flex h-screen overflow-hidden relative bg-gray-50">

            {/* ===== Mobile Header ===== */}
            <div className="sm:hidden fixed top-0 left-0 right-0 h-16 
                bg-white/95 backdrop-blur-lg 
                border-b border-gray-200/60
                flex items-center justify-between px-4 z-50 shadow-sm">
                <img src={assets.logo} alt="logo" className="w-20 hover:opacity-80 transition-opacity duration-200" />

                {sidebarOpen ? (
                    <X
                        className="w-6 h-6 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors duration-200"
                        onClick={() => setSidebarOpen(false)}
                    />
                ) : (
                    <Menu
                        className="w-6 h-6 text-gray-700 cursor-pointer hover:text-gray-900 transition-colors duration-200"
                        onClick={() => setSidebarOpen(true)}
                    />
                )}
            </div>

            {/* Overlay */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 sm:hidden transition-opacity duration-300"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {/* Main Content */}
            <div className="flex-1 bg-gradient-to-br from-gray-50 via-white to-gray-50/30 overflow-y-auto pt-16 sm:pt-0">
                <div className="min-h-full">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;