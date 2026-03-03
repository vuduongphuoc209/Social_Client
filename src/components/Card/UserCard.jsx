import React, {useState, useEffect } from "react";
import { dummyUserData } from "../../assets/assets";
import { MapPin, MessageCircle, Plus, UserPlus } from "lucide-react";
import { useSelector , useDispatch} from "react-redux";
import { useAuth } from "@clerk/clerk-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { fetchUser } from "../../features/user/userSlice";
import { fetchConnections } from "../../features/connections/connectionsSlice";

const UserCard = ({ user }) => {
    const [isFollowLoading, setIsFollowLoading] = useState(false);
    const currentUser = useSelector((state) => state.user.value);
    const {connections, pendingConnections} = useSelector((state) => state.connections);
    const {getToken} = useAuth() 
    const dispatch = useDispatch()
    const navigate = useNavigate()

    // console.log('UserCard state:', { currentUser, connections, pendingConnections });

    useEffect(() => {
        // Fetch connections data
        const fetchConnectionsData = async () => {
            try {
                const token = await getToken();
                dispatch(fetchConnections(token))
            } catch (error) {
                console.error('Failed to fetch connections:', error);
            }
        };
        
        fetchConnectionsData();
    }, [dispatch, getToken])
                   

    const handleFollow = async () => {
        if (!user?._id) {
            // alert('User ID not found');
            return;
        }

        // alert(`Following user: ${user._id}`);
        
        setIsFollowLoading(true);
        try {
            const token = await getToken();
            // alert(`Token received: ${token ? 'Yes' : 'No'}`);
            
            const response = await api.post('/api/user/follow', {followId: user._id}, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            
            // alert(`Response: ${JSON.stringify(response.data)}`);
            
            if (response.data.success) {
                toast.success(response.data.message);
                dispatch(fetchUser(token));
                dispatch(fetchConnections(token));
            } else {
                toast.error(response.data.message || 'Follow failed');
            }
        } catch (error) {
            // alert(`Error: ${error.response?.data?.message || error.message}`);
            toast.error(error.response?.data?.message || error.message || 'Follow failed');
        } finally {
            setIsFollowLoading(false);
        }
    };

    const handleConnectionRequest = async () => {
        console.log('=== CONNECTION DEBUG ===');
        console.log('User ID:', user._id);
        console.log('Following from User:', currentUser?.following);
        console.log('Is following:', currentUser?.following.includes(user._id));
        
        // Always send connection request (no more message navigation)
        console.log('Sending connection request...');
        try {
            const {data} = await api.post('/api/user/connect', {id: user._id}, {
                headers: {Authorization: `Bearer ${await getToken()}`}
            })
            
            console.log('Connection response:', data);
            
            if(data.success) {
                toast.success(data.message)
                // Update connections data
                const token = await getToken();
                dispatch(fetchConnections(token))
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            console.error('Connection error:', error);
            toast.error(error.message)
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

      <p className="mt-4 font-semibold text-slate-800">
        {user.full_name}
      </p>

      {user.username && (
        <p className="text-slate-400 text-sm">
          @{user.username}
        </p>
      )}

      {user.bio && (
        <p className="text-slate-500 mt-3 text-sm leading-relaxed px-2 line-clamp-2">
          {user.bio}
        </p>
      )}
    </div>

    {/* ===== STATS ===== */}
    <div className="flex items-center justify-center gap-3 mt-5 text-xs">

      {user.location && (
        <div className="flex items-center gap-1 
                        bg-slate-50 border border-slate-200 
                        rounded-full px-3 py-1 text-slate-600">
          <MapPin className="w-3.5 h-3.5" />
          {user.location}
        </div>
      )}

      <div className="bg-slate-50 border border-slate-200 
                      rounded-full px-3 py-1 text-slate-600">
        <span className="font-medium text-slate-700">
          {user.followers.length}
        </span>{" "}
        Followers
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
        {isFollowLoading
          ? "Loading..."
          : currentUser?.following.includes(user._id)
          ? "Following"
          : "Follow"}
      </button>

      {/* Connect */}
      <button
        onClick={handleConnectionRequest}
        className="w-12 flex items-center justify-center 
                   rounded-xl border border-slate-200 
                   bg-white hover:bg-slate-50 
                   transition active:scale-95"
      >
        <Plus className="w-5 h-5 text-slate-500" />
      </button>

    </div>
  </div>
);
};

export default UserCard;
