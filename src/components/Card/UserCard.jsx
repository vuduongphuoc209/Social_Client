import React, { useState, useEffect } from "react";
// import { dummyUserData } from "../../assets/assets";
import { MapPin, MessageCircle, Plus, UserPlus, UserCheck, X, Clock } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { fetchUser } from "../../features/user/userSlice";
import { fetchConnections } from "../../features/connections/connectionsSlice";

const UserCard = ({ user }) => {
  const [isFollowLoading, setIsFollowLoading] = useState(false);
  const [showConnectModal, setShowConnectModal] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("none"); // none, pending, accepted, rejected
  const currentUser = useSelector((state) => state.user.value);
  const { connections, pendingConnections, sentRequests } = useSelector((state) => state.connections);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch connections data
    const fetchConnectionsData = async () => {
      try {
        dispatch(fetchConnections());
      } catch (error) {
        console.error("Failed to fetch connections:", error);
      }
    };

    fetchConnectionsData();
  }, [dispatch]);

  // Check connection status
  useEffect(() => {
    // console.log("Checking connection status for user:", user._id);
    // console.log("Connections:", connections);
    // console.log("Pending connections:", pendingConnections);
    // console.log("Sent requests:", sentRequests);

    const isFriend = connections.some((conn) => {
      const connId = typeof conn === "object" ? conn._id : conn;
      return connId === user._id;
    });

    const isPendingReceived = pendingConnections.some((conn) => {
      const connId = typeof conn === "object" ? conn._id : conn;
      return connId === user._id;
    });

    const isPendingSent = sentRequests.some((conn) => {
      const connId = typeof conn === "object" ? conn._id : conn;
      return connId === user._id;
    });

    const isPending = isPendingReceived || isPendingSent;

    // console.log(
    //   "isFriend:",
    //   isFriend,
    //   "isPending:",
    //   isPending,
    //   "isPendingReceived:",
    //   isPendingReceived,
    //   "isPendingSent:",
    //   isPendingSent,
    // );

    if (isFriend) {
      setConnectionStatus("accepted");
    } else if (isPending) {
      setConnectionStatus("pending");
    } else {
      setConnectionStatus("none");
    }
  }, [connections, pendingConnections, sentRequests, user._id]);

  // Listen for SSE events for connection status updates
  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("user"));
    if (!currentUser) return;

    const eventSource = new EventSource(`${import.meta.env.VITE_BASEURL}/api/message/${currentUser._id}`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);

      // Handle connection rejected - reset status to none if this user rejected us
      if (data.type === "connection_rejected" && data.from_user_id === user._id) {
        // console.log("Connection rejected by user:", user._id);
        setConnectionStatus("none");
        dispatch(fetchConnections());
      }

      // Handle connection accepted - update status
      if (data.type === "connection_accepted" && data.from_user_id === user._id) {
        // console.log("Connection accepted by user:", user._id);
        setConnectionStatus("accepted");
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
  }, [user._id, dispatch]);

  const handleFollow = async () => {
    if (!user?._id) {
      // alert('User ID not found');
      return;
    }

    // alert(`Following user: ${user._id}`);

    setIsFollowLoading(true);
    try {
      const response = await api.post("/api/user/follow", {
        followId: user._id,
      });

      // alert(`Response: ${JSON.stringify(response.data)}`);

      if (response.data.success) {
        toast.success(response.data.message);
        dispatch(fetchUser());
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message || "Follow failed");
      }
    } catch (error) {
      // alert(`Error: ${error.response?.data?.message || error.message}`);
      toast.error(error.response?.data?.message || error.message || "Follow failed");
    } finally {
      setIsFollowLoading(false);
    }
  };

  const handleConnectionRequest = async () => {
    // Show modal for connection request
    setShowConnectModal(true);
  };

  const sendConnectionRequest = async () => {
    try {
      const response = await api.post("/api/user/connect", { id: user._id });

      if (response.data.success) {
        toast.success(response.data.message);
        setShowConnectModal(false);
        // Let Redux store update the status via fetchConnections
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Connection error:", error);
      toast.error(error.message);
    }
  };

  const cancelConnectionRequest = async () => {
    try {
      const response = await api.post("/api/user/cancel-request", { id: user._id });

      if (response.data.success) {
        toast.success(response.data.message);
        setConnectionStatus("none");
        dispatch(fetchConnections());
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error("Cancel error:", error);
      toast.error(error.message);
    }
  };

  return (
    <div
      className="w-72 bg-white rounded-2xl border border-slate-200 
               shadow-sm hover:shadow-md transition duration-300 
               p-6 flex flex-col justify-between"
    >
      {/* ===== TOP INFO ===== */}
      <div className="text-center">
        <img
          src={user.profile_picture}
          alt=""
          className="w-20 h-20 rounded-full object-cover 
                   mx-auto shadow-sm"
        />

        <p className="mt-4 font-semibold text-slate-800">{user.full_name}</p>

        {user.username && <p className="text-slate-400 text-sm">@{user.username}</p>}

        {user.bio && <p className="text-slate-500 mt-3 text-sm leading-relaxed px-2 line-clamp-2">{user.bio}</p>}
      </div>

      {/* ===== STATS ===== */}
      <div className="flex items-center justify-center gap-3 mt-5 text-xs">
        {user.location && (
          <div
            className="flex items-center gap-1 
                        bg-slate-50 border border-slate-200 
                        rounded-full px-3 py-1 text-slate-600"
          >
            <MapPin className="w-3.5 h-3.5" />
            {user.location}
          </div>
        )}

        <div
          className="bg-slate-50 border border-slate-200 
                      rounded-full px-3 py-1 text-slate-600"
        >
          <span className="font-medium text-slate-700">{user.followers.length}</span> Followers
        </div>
      </div>

      {/* ===== ACTIONS ===== */}
      <div className="flex mt-6 gap-3">
        {/* Follow */}
        <button
          onClick={handleFollow}
          disabled={isFollowLoading || currentUser?.following.includes(user._id)}
          className={`flex-1 py-2.5 rounded-xl flex justify-center items-center gap-2 text-sm font-medium transition
        ${
          currentUser?.following.includes(user._id)
            ? "bg-slate-100 text-slate-600"
            : "bg-[#4CD964] hover:bg-[#43c657] text-white"
        }
        ${isFollowLoading ? "opacity-60 cursor-not-allowed" : ""}
        `}
        >
          <UserPlus className="w-4 h-4" />
          {isFollowLoading ? "Loading..." : currentUser?.following.includes(user._id) ? "Following" : "Follow"}
        </button>

        {/* Connect */}
        {connectionStatus === "none" && (
          <button
            onClick={handleConnectionRequest}
            className="w-12 flex items-center justify-center
                   rounded-xl border border-slate-200
                   bg-white hover:bg-slate-50
                   transition active:scale-95"
          >
            <Plus className="w-5 h-5 text-slate-500" />
          </button>
        )}

        {connectionStatus === "pending" && (
          <button
            className="w-12 flex items-center justify-center
                   rounded-xl border border-slate-200
                   bg-orange-50
                   transition active:scale-95"
            title="Đang gửi kết bạn"
          >
            <Clock className="w-5 h-5 text-orange-500" />
          </button>
        )}

        {connectionStatus === "accepted" && (
          <button
            className="w-12 flex items-center justify-center
                   rounded-xl border border-slate-200
                   bg-green-50
                   transition active:scale-95"
            title="Đã là bạn bè"
          >
            <UserCheck className="w-5 h-5 text-green-500" />
          </button>
        )}
      </div>

      {/* ===== CONNECTION REQUEST MODAL ===== */}
      {showConnectModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserPlus className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Gửi yêu cầu kết bạn</h3>
              <p className="text-gray-500 text-sm mb-6">Bạn có muốn gửi yêu cầu kết bạn đến {user.full_name} không?</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowConnectModal(false)}
                  className="flex-1 py-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
                >
                  Hủy
                </button>
                <button
                  onClick={sendConnectionRequest}
                  className="flex-1 py-2.5 rounded-xl bg-[#4CD964] text-white hover:bg-[#43c657] transition"
                >
                  Gửi yêu cầu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCard;
