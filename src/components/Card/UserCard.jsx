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
            key={user._id}
            className="p-4 pt-6 flex flex-col justify-between w-72 shadow border border-gray-200 rounded-md"
        >
            <div className="text-center">
                <img
                    src={user.profile_picture}
                    alt=""
                    className="rounded-full w-16 shadow-md mx-auto"
                />
                <p className="mt-4 font-semibold">{user.full_name}</p>
                {user.username && (
                    <p className="text-gray-500 font-light">@{user.username}</p>
                )}
                {user.bio && (
                    <p className="text-gray-600 mt-2 text-center text-sm px-4">
                        {user.bio}
                    </p>
                )}
            </div>
            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-600">
                <div className="flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1">
                    <MapPin className="w-4 h-4" /> {user.location}
                </div>
                <div className="flex items-center gap-1 border border-gray-300 rounded-full px-3 py-1">
                    <span>{user.followers.length}</span> Followers
                </div>
            </div>

            <div className="flex mt-4 gap-2">
                {/* Follow Button */}
                <button
                    onClick={handleFollow}
                    disabled={isFollowLoading || currentUser?.following.includes(user._id)}
                    className={`w-full py-2 rounded-md flex justify-center items-center gap-2 transition cursor-pointer
                     ${currentUser?.following.includes(user._id)
                        ? 'bg-gray-200 text-gray-700 hover:bg-gray-300' 
                        : 'bg-gradient-to-r from-cyan-500 to-blue-400 text-white hover:from-blue-600 hover:to-cyan-700 active:scale-95'}
                     ${isFollowLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <UserPlus className="w-4 h-4" />
                    {isFollowLoading ? 'Loading...' : (
                        currentUser?.following.includes(user._id)
                            ? "Following"
                            : "Follow"
                    )}
                </button>
                {/* Connection Request Button / Message BUtton */}
                <button
                    onClick={handleConnectionRequest}
                    className="flex items-center justify-center w-16 border text-slate-500 group rounded-md cursor-pointer 
                active:scale-95 transition"
                >
                    <Plus className="w-5 h-5 group-hover:scale-105 transition" />
                </button>
            </div>
        </div>
    );
};

export default UserCard;
