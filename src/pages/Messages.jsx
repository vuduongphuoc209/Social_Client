import React from "react";
import { Eye, MessageSquare } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";

const Messages = () => {
    const { connections } = useSelector((state) => state.connections);
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#f2f2f7]">
            <div className="max-w-3xl mx-auto px-4 py-8">

                {/* iOS Title */}
                <div className="mb-6">
                    <h1 className="text-4xl font-semibold text-black">
                        Messages
                    </h1>
                </div>

                {/* Chat List */}
                <div className="bg-white rounded-3xl shadow-sm overflow-hidden divide-y divide-gray-100">

                    {connections.map((user) => (
                        <div
                            key={user._id}
                            onClick={() => navigate(`/messages/${user._id}`)}
                            className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition cursor-pointer"
                        >
                            {/* Avatar */}
                            <div className="relative">
                                <img
                                    src={user.profile_picture}
                                    alt=""
                                    className="w-14 h-14 rounded-full object-cover"
                                />

                                {/* Online Dot (giả lập UI) */}
                                <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
                            </div>

                            {/* User Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-[17px] text-black truncate">
                                        {user.full_name}
                                    </p>

                                    {/* Fake time UI */}
                                    <span className="text-xs text-gray-400">
                                        2m
                                    </span>
                                </div>

                                <p className="text-sm text-gray-500 truncate">
                                    {user.bio || "Say hello 👋"}
                                </p>
                            </div>

                            {/* Right actions (hidden like iOS minimal) */}
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        navigate(`/profile/${user._id}`);
                                    }}
                                    className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
                                >
                                    <Eye className="w-4 h-4 text-gray-600" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom spacing like iOS */}
                <div className="h-10"></div>
            </div>
        </div>
    );
};

export default Messages;