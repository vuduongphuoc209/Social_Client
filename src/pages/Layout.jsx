import React, { useState, useEffect, useRef } from "react";
import Sidebar from "../components/Sidebar";
import BottomNavigation from "../components/BottomNavigation";
import MobileSettingsModal from "../components/MobileSettingsModal";
import { Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Loading from "../components/Loading";
import { useSelector, useDispatch } from "react-redux";
import { assets } from "../assets/assets";
import { fetchUnreadCount, updateUnreadCount } from "../features/messages/messagesSlice";
import { fetchConnections } from "../features/connections/connectionsSlice";
import toast from "react-hot-toast";

const Layout = () => {
  const { value: user, status } = useSelector((state) => state.user);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const dispatch = useDispatch();
  const processedMessagesRef = useRef(new Set());

  // Fetch unread count on mount and set up SSE for real-time updates
  useEffect(() => {
    if (!user) return;

    // Initial fetch of unread count and connections
    dispatch(fetchUnreadCount());
    dispatch(fetchConnections());

    // Set up SSE connection for real-time unread count updates
    const eventSource = new EventSource(`${import.meta.env.VITE_BASEURL}/api/message/${user._id}`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // Handle new messages to update unread count
      if (!data.type && data._id) {
        // Skip if already processed this message
        if (processedMessagesRef.current.has(data._id)) {
          return;
        }
        processedMessagesRef.current.add(data._id);

        const fromUserId = typeof data.from_user_id === "object" ? data.from_user_id._id : data.from_user_id;

        // Increment unread count if message is for current user
        if (data.to_user_id === user._id) {
          dispatch(updateUnreadCount({ userId: fromUserId, count: 1 }));
        }
      }

      // Handle follow notifications
      if (data.type === "follow" && data.to_user_id === user._id) {
        toast.success(data.notification, {
          icon: "👤",
          duration: 4000,
        });
        dispatch(fetchConnections());
      }

      // Handle connection request notifications
      if (data.type === "connection_request" && data.to_user_id === user._id) {
        toast.success(data.notification, {
          icon: "🤝",
          duration: 4000,
        });
        dispatch(fetchConnections());
      }

      // Handle connection request notifications when we are the sender (request cancelled or status changed)
      if (data.type === "connection_rejected" && data.to_user_id === user._id) {
        dispatch(fetchConnections());
      }

      // Handle connection accepted notifications
      if (data.type === "connection_accepted" && data.to_user_id === user._id) {
        toast.success(data.notification, {
          icon: "✅",
          duration: 4000,
        });
        dispatch(fetchConnections());
      }

      // Handle connection rejected notifications
      if (data.type === "connection_rejected" && data.to_user_id === user._id) {
        toast.error(data.notification, {
          icon: "❌",
          duration: 4000,
        });
        dispatch(fetchConnections());
      }
    };

    eventSource.onerror = (error) => {
      console.error("SSE error:", error);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [user, dispatch]);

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

        <button onClick={() => setSettingsModalOpen(true)} className="p-2 rounded-full hover:bg-slate-100 transition">
          <Menu className="w-6 h-6 text-slate-700" />
        </button>
      </div>

      {/* ===== SIDEBAR (Desktop Only) ===== */}
      <Sidebar />

      {/* ===== MAIN CONTENT ===== */}
      <div
        className="flex-1 overflow-y-auto 
                 pt-16 sm:pt-0 
                 pb-16 sm:pb-0
                 bg-[#f6f7f8]"
      >
        <div className="min-h-full ">
          <Outlet />
        </div>
      </div>

      {/* ===== BOTTOM NAVIGATION (Mobile Only) ===== */}
      <BottomNavigation />

      {/* ===== MOBILE SETTINGS MODAL ===== */}
      <MobileSettingsModal isOpen={settingsModalOpen} onClose={() => setSettingsModalOpen(false)} />
    </div>
  );
};

export default Layout;
