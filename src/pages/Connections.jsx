import React, { useEffect, useState } from "react";
import { Users, UserPlus, UserCheck, UserRoundPen, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { fetchConnections } from "../features/connections/connectionsSlice";
import api from "../api/axios";
import toast from "react-hot-toast";

const Connections = () => {
  const [currentTab, setCurrentTab] = useState("Người theo dõi");

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { connections, pendingConnections, followers, following } = useSelector((state) => state.connections);

  // console.log("Connections state:", { connections, pendingConnections, followers, following });

  const dataArray = [
    { label: "Người theo dõi", value: followers, icon: Users },
    { label: "Đang theo dõi", value: following, icon: UserCheck },
    { label: "Đang chờ", value: pendingConnections, icon: UserRoundPen },
    { label: "Bạn bè", value: connections, icon: UserPlus },
  ];
  // Ham Xu Ly Huy Ket Ban
  const handleUnfollow = async (userId) => {
    try {
      const { data } = await api.post("/api/user/unfollow", { id: userId });
      if (data.success) {
        toast.success(data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Ham Xu Ly chap nhan ket ban
  const acceptConnection = async (userId) => {
    try {
      // console.log("Accepting connection for user:", userId);
      const response = await api.post("/api/user/accept", { id: userId });
      // console.log("Accept response:", response.data);
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Accept error:", error);
      toast.error(error.message);
    }
  };

  // Ham Xu Ly tu choi ket ban
  const rejectConnection = async (userId) => {
    try {
      // console.log("Rejecting connection for user:", userId);
      const response = await api.post("/api/user/reject", { id: userId });
      // console.log("Reject response:", response.data);
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Reject error:", error);
      toast.error(error.message);
    }
  };

  // Ham Xu Ly huy yeu cau ket ban
  const cancelConnectionRequest = async (userId) => {
    try {
      const response = await api.post("/api/user/cancel-request", {
        id: userId,
      });
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Ham Xu Ly huy ket ban (unfriend)
  const removeConnection = async (userId) => {
    try {
      const response = await api.post("/api/user/remove-connection", {
        id: userId,
      });
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Ham Xu Ly gui yeu cau ket ban
  const sendConnectionRequest = async (userId) => {
    try {
      const response = await api.post("/api/user/connect", { id: userId });
      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Ham Xu Ly theo doi
  const handleFollow = async (userId) => {
    try {
      const { data } = await api.post("/api/user/follow", { id: userId });
      if (data.success) {
        toast.success(data.message);
        dispatch(fetchConnections());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    dispatch(fetchConnections());
  }, []);

  return (
    <div className="min-h-screen bg-[#f2f2f7]">
      <div className="max-w-6xl mx-auto px-6 py-10">
        {/* ===== HEADER ===== */}
        <div className="mb-10">
          <h1 className="text-4xl font-semibold text-black">Bạn bè và mọi người</h1>
          <p className="text-gray-500 mt-2">Quản lý kết nối, theo dõi và tin nhắn của bạn</p>
        </div>

        {/* ===== STATS CARDS ===== */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {dataArray.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-start gap-3 hover:shadow-md transition"
            >
              <div className="p-3 bg-[#4CD964]/10 rounded-xl">
                <item.icon className="w-5 h-5 text-[#4CD964]" />
              </div>
              <div>
                <p className="text-2xl font-semibold text-black">{item.value.length}</p>
                <p className="text-sm text-gray-500">{item.label}</p>
              </div>
            </div>
          ))}
        </div>

        {/* ===== TABS ===== */}
        <div className="inline-flex flex-wrap bg-white p-1 rounded-xl shadow-sm border border-gray-200 mb-8">
          {dataArray.map((tab) => (
            <button
              key={tab.label}
              onClick={() => setCurrentTab(tab.label)}
              className={`px-4 py-2 text-sm rounded-full transition-all flex items-center gap-2
                            ${
                              currentTab === tab.label
                                ? "bg-[#4CD964] text-white shadow"
                                : "text-gray-500 hover:text-black"
                            }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* ===== USER LIST ===== */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dataArray
            .find((item) => item.label === currentTab)
            ?.value.map((user) => (
              <div
                key={user._id}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition flex flex-col"
              >
                {/* Avatar + Info */}
                <div className="flex items-center gap-4">
                  <img src={user.profile_picture} alt="" className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <p className="font-semibold text-black">{user.full_name}</p>
                    <p className="text-sm text-gray-500">@{user.username}</p>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mt-4 line-clamp-2">{user.bio}</p>

                {/* Buttons */}
                <div className="mt-6 flex flex-col gap-2">
                  <button
                    onClick={() => navigate(`/profile/${user._id}`)}
                    className="w-full py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-50 transition"
                  >
                    Xem hồ sơ
                  </button>

                  {currentTab === "Người theo dõi" && (
                    <button
                      onClick={() => handleFollow(user._id)}
                      className="w-full py-2 rounded-lg bg-[#4CD964] text-white text-sm hover:brightness-95 transition"
                    >
                      Theo dõi
                    </button>
                  )}

                  {currentTab === "Đang theo dõi" && (
                    <button
                      onClick={() => handleUnfollow(user._id)}
                      className="w-full py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm transition"
                    >
                      Huỷ theo dõi
                    </button>
                  )}

                  {currentTab === "Đang chờ" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          // console.log("User ID:", user._id);
                          // console.log("User object:", user);
                          acceptConnection(user._id);
                        }}
                        className="flex-1 py-2 rounded-lg bg-[#4CD964] text-white text-sm hover:brightness-95 transition"
                      >
                        Chấp nhận
                      </button>
                      <button
                        onClick={() => {
                          // console.log("User ID:", user._id);
                          // console.log("User object:", user);
                          rejectConnection(user._id);
                        }}
                        className="flex-1 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-sm transition"
                      >
                        Từ chối
                      </button>
                    </div>
                  )}

                  {currentTab === "Bạn bè" && (
                    <>
                      <button
                        onClick={() => navigate(`/messages/${user._id}`)}
                        className="w-full py-2 rounded-lg bg-[#4CD964] text-white text-sm flex items-center justify-center gap-2 hover:brightness-95 transition"
                      >
                        <MessageSquare className="w-4 h-4" />
                        Nhắn tin
                      </button>
                      <button
                        onClick={() => removeConnection(user._id)}
                        className="w-full py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-sm transition"
                      >
                        Hủy kết bạn
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Connections;
