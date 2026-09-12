import React from "react";
import { NavLink } from "react-router-dom";
import { menuItemsData } from "../assets/assets";
import { useSelector } from "react-redux";
import { CirclePlus } from "lucide-react";

const BottomNavigation = () => {
  const { unreadCount } = useSelector((state) => state.messages);
  const { pendingConnectionsCount } = useSelector((state) => state.connections);

  // Calculate total unread messages
  const totalUnread = Object.values(unreadCount).reduce((sum, count) => sum + count, 0);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-200 sm:hidden z-50">
      <div className="flex items-center justify-around h-16 px-2">
        {menuItemsData.map(({ to, Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 ${
                isActive ? "text-[#4CD964]" : "text-gray-500 hover:text-gray-700"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative">
                  <Icon className="w-6 h-6" />
                  {/* Unread badge for Messages */}
                  {to === "/messages" && totalUnread > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                      {totalUnread > 9 ? "9+" : totalUnread}
                    </span>
                  )}
                  {/* Pending connections badge for Friends */}
                  {to === "/connections" && pendingConnectionsCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center border-2 border-white">
                      {pendingConnectionsCount > 9 ? "9+" : pendingConnectionsCount}
                    </span>
                  )}
                </div>
                {/* Active indicator dot */}
                <div
                  className={`w-1 h-1 rounded-full transition-all duration-200 ${
                    isActive ? "bg-[#4CD964]" : "bg-transparent"
                  }`}
                />
              </>
            )}
          </NavLink>
        ))}

        {/* Create Post Button */}
        <NavLink
          to="/create-post"
          className="relative flex flex-col items-center justify-center gap-1 py-2 px-3 rounded-xl transition-all duration-200"
        >
          <div className="relative bg-linear-to-r from-[#34C759] to-[#30D158] p-2 rounded-full shadow-lg">
            <CirclePlus className="w-6 h-6 text-white" />
          </div>
          <div className="w-1 h-1 rounded-full bg-transparent" />
        </NavLink>
      </div>
    </div>
  );
};

export default BottomNavigation;
