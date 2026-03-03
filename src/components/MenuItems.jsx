import React from "react";
import { menuItemsData } from "../assets/assets";
import { NavLink } from "react-router-dom";

const MenuItems = ({ setSidebarOpen }) => {
    return (
        <nav className="space-y-1">
            {menuItemsData.map(({ to, label, Icon }) => (
                <NavLink
                    key={to}
                    to={to}
                    end={to === "/"}
                    onClick={() => setSidebarOpen(false)}
                    className={({ isActive }) =>
                        `group relative flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                            isActive
                                ? "bg-gradient-to-r from-blue-50 to-cyan-50 text-green-700 shadow-sm border border-blue-100"
                                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                        }`
                    }
                >
                    <Icon className={`w-5 h-5 transition-colors duration-200 ${
                        ({ isActive }) => isActive ? "text-green-600" : "text-gray-500 group-hover:text-gray-700"
                    }`} />
                    <span className="font-medium">{label}</span>
                    
                    {/* Active indicator */}
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-blue-600 rounded-r-full opacity-0 group-hover:opacity-30 transition-opacity duration-200" />
                    
                    {/* Hover effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/0 to-cyan-500/0 group-hover:from-blue-500/5 group-hover:to-cyan-500/5 transition-all duration-300" />
                </NavLink>
            ))}
        </nav>
    );
};

export default MenuItems;