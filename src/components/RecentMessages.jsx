import React, { useEffect, useState } from "react";
// import { dummyRecentMessagesData } from "../assets/assets";
import { Link } from "react-router-dom";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

import { useAuth, useUser } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api from "../api/axios";

const RecentMessages = () => {
    const [messages, setMessages] = useState([]);
    const { user } = useUser();
    const { getToken } = useAuth();

    const fetchRecentMessages = async () => {
        try {
            const token = await getToken();
            const { data } = await api.get("/api/user/recent-messages", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (data.success) {
                // Filter out messages from current user, only keep messages from others
                const messagesFromOthers = data.messages.filter(
                    (message) => message.from_user_id._id !== user.id,
                );

                const groupedMessages = messagesFromOthers.reduce(
                    (acc, message) => {
                        const senderId = message.from_user_id._id;
                        if (
                            !acc[senderId] ||
                            new Date(message.createdAt) >
                                new Date(acc[senderId].createdAt)
                        ) {
                            acc[senderId] = message;
                        }
                        return acc;
                    },
                    {},
                );
                // Sort messages by date
                const sortedMessages = Object.values(groupedMessages).sort(
                    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
                );
                setMessages(sortedMessages);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (user) {
            fetchRecentMessages();
            const interval = setInterval(fetchRecentMessages, 30000);
            return () => clearInterval(interval);
        }
    }, [user, getToken]);
    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 text-sm">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800">
                    Tin nhắn gần đây
                </h3>

                <span className="text-[10px] bg-[#4CD964]/10 text-[#4CD964] px-2 py-1 rounded-full">
                    O
                </span>
            </div>

            {/* Messages */}
            <div className="flex flex-col max-h-72 overflow-y-auto no-scrollbar">
                {messages.length === 0 && (
                    <p className="text-slate-400 text-xs text-center py-6">
                        No recent messages
                    </p>
                )}

                {messages.map((message) => (
                    <Link
                        to={`/messages/${message.from_user_id._id}`}
                        key={message._id}
                        className="group flex items-start gap-3 p-3 rounded-xl 
                     hover:bg-slate-50 transition duration-200"
                    >
                        {/* Avatar */}
                        <div className="relative">
                            <img
                                src={message.from_user_id.profile_picture}
                                alt=""
                                className="w-10 h-10 rounded-full object-cover"
                            />

                            {!message.seen && (
                                <span
                                    className="absolute -top-1 -right-1 
                               w-3 h-3 bg-[#4CD964] 
                               rounded-full border-2 border-white"
                                />
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center">
                                <p className="font-medium text-slate-800 truncate">
                                    {message.from_user_id.full_name}
                                </p>

                                <p className="text-[11px] text-slate-400">
                                    {moment(message.createdAt)
                                        .locale("vi")
                                        .fromNow()}
                                </p>
                            </div>

                            <p className="text-slate-500 text-xs truncate mt-1">
                                {message.text ? message.text : "Sent a media"}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default RecentMessages;
