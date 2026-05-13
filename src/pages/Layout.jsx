import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Loading from "../components/Loading";
import { useSelector } from "react-redux";
import { assets } from "../assets/assets";

const Layout = () => {
    const { value: user, status } = useSelector((state) => state.user);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    if (status === "loading") return <Loading />;
    if (!user)
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f6f7f8] text-slate-700">
                Không thể tải thông tin người dùng. Vui lòng thử lại.
            </div>
        );

    return (
        <div className="flex h-screen overflow-hidden bg-[#f6f7f8]">
            {/* ===== MOBILE HEADER ===== */}
            <div
                className="sm:hidden fixed top-0 left-0 right-0 h-16 
                 bg-white/80 backdrop-blur-xl 
                 border-b border-slate-200
                 flex items-center justify-between 
                 px-4 z-50"
            >
                <img src={assets.logo} alt="logo" className="w-20 opacity-90" />

                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-2 rounded-full hover:bg-slate-100 transition"
                >
                    {sidebarOpen ? (
                        <X className="w-6 h-6 text-slate-700" />
                    ) : (
                        <Menu className="w-6 h-6 text-slate-700" />
                    )}
                </button>
            </div>

            {/* ===== OVERLAY ===== */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/40 backdrop-blur-sm 
                   z-40 sm:hidden transition-opacity"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* ===== SIDEBAR ===== */}
            <Sidebar
                sidebarOpen={sidebarOpen}
                setSidebarOpen={setSidebarOpen}
            />

            {/* ===== MAIN CONTENT ===== */}
            <div
                className="flex-1 overflow-y-auto 
                 pt-16 sm:pt-0 
                 bg-[#f6f7f8]"
            >
                <div className="min-h-full ">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default Layout;
