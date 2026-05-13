import React, { useState } from "react";
import { BadgeCheck, Heart, MessageCircle, Share2 } from "lucide-react";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

// import { dummyUserData } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

const PostCard = ({ post }) => {
    const postWithHashtags = post.content.replace(
        /(#\w+)/g,
        '<span class="text-cyan-600">$1</span>',
    );
    const [likes, setLikes] = useState(post.likes_count);
    const currentUser = useSelector((state) => state.user.value);

    const { getToken } = useAuth();

    const handleLike = async () => {
        try {
            const { data } = await api.post(
                `/api/post/like`,
                { postId: post._id },
                {
                    headers: { Authorization: `Bearer ${await getToken()}` },
                },
            );
            if (data.success) {
                toast.success(data.message);
                setLikes((prev) => {
                    if (prev.includes(currentUser._id)) {
                        return prev.filter((id) => id !== currentUser._id);
                    }
                    return [...prev, currentUser._id];
                });
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const navigate = useNavigate();

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 w-full max-w-2xl hover:bg-slate-50/40 transition">
            {/* USER */}
            <div
                onClick={() =>
                    post.user && navigate("/profile/" + post.user._id)
                }
                className="flex items-center gap-3 cursor-pointer"
            >
                <img
                    src={post.user?.profile_picture || "/default-avatar.png"}
                    alt=""
                    className="w-11 h-11 rounded-full object-cover"
                />

                <div>
                    <div className="text-slate-800 font-medium">
                        {post.user?.full_name}
                    </div>

                    <div className="text-slate-500 text-sm">
                        @{post.user?.username} ·{" "}
                        {moment(post.createdAt).locale("vi").fromNow()}
                    </div>
                </div>
            </div>

            {/* CONTENT */}
            {post.content && (
                <div
                    className="text-slate-800 text-[15px] leading-relaxed whitespace-pre-line"
                    dangerouslySetInnerHTML={{ __html: postWithHashtags }}
                />
            )}

            {/* IMAGES */}
            <div className="grid grid-cols-2 gap-3">
                {post.image_urls.map((img, index) => (
                    <img
                        src={img}
                        key={index}
                        className={`w-full rounded-xl object-cover ${
                            post.image_urls.length === 1
                                ? "col-span-2 h-auto"
                                : "h-48"
                        }`}
                        alt=""
                    />
                ))}
            </div>

            {/* ACTIONS */}
            <div className="flex items-center gap-6 text-slate-500 text-sm pt-3 border-t border-slate-200">
                <div className="flex items-center gap-1">
                    <Heart
                        className={`w-4 h-4 cursor-pointer ${
                            likes.includes(currentUser._id)
                                ? "text-rose-500 fill-rose-500"
                                : ""
                        }`}
                        onClick={handleLike}
                    />
                    <span>{likes.length}</span>
                </div>

                <div className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    <span>12</span>
                </div>

                <div className="flex items-center gap-1">
                    <Share2 className="w-4 h-4" />
                    <span>7</span>
                </div>
            </div>
        </div>
    );
};

export default PostCard;
