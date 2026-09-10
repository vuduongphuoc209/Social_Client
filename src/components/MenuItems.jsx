import React from "react";
import { menuItemsData } from "../assets/assets";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

const MenuItems = ({ setSidebarOpen }) => {
  const { unreadCount } = useSelector((state) => state.messages);
  const { pendingConnectionsCount } = useSelector((state) => state.connections);

  // Calculate total unread messages
  const totalUnread = Object.values(unreadCount).reduce((sum, count) => sum + count, 0);

  return (
    <nav className="space-y-1">
      {menuItemsData.map(({ to, label, Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === "/"}
          onClick={() => setSidebarOpen(false)}
          className={({ isActive }) =>
            `group relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
              isActive
                ? "bg-[#4CD964]/10 text-black font-bold shadow-sm"
                : "text-black hover:bg-gray-100 hover:text-black font-medium"
            }`
          }
        >
          <div className="relative">
            <Icon
              className={`w-5 h-5 transition-colors duration-200 ${({ isActive }) =>
                isActive ? "text-black" : "text-gray-600 group-hover:text-black"}`}
            />
            {/* Unread badge for Messages */}
            {to === "/messages" && totalUnread > 0 && (
              <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                {totalUnread > 9 ? "9+" : totalUnread}
              </span>
            )}
            {/* Pending connections badge for Friends */}
            {to === "/connections" && pendingConnectionsCount > 0 && (
              <span className="absolute -top-1 -right-2 bg-orange-500 text-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                {pendingConnectionsCount > 9 ? "9+" : pendingConnectionsCount}
              </span>
            )}
          </div>
          <span className="text-sm">{label}</span>

          {/* Active indicator */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-[#4CD964] rounded-r-full opacity-0 group-hover:opacity-30 transition-opacity duration-200" />
        </NavLink>
      ))}
    </nav>
  );
};

export default MenuItems;
