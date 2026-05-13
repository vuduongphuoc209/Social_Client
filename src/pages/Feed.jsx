import React, { useEffect, useState } from "react";
import { assets, dummyPostsData } from "../assets/assets";
import Loading from "../components/Loading";
import StoriesBar from "../components/Story/StoriesBar";
import PostCard from "../components/Card/PostCard";
import RecentMessages from "../components/RecentMessages";
import { useAuth } from "@clerk/clerk-react";
import api from "../api/axios";
import toast from "react-hot-toast";

const Feed = () => {
    const [feeds, setFeeds] = useState([]);
    const [loading, setLoading] = useState(true);
    const { getToken } = useAuth();

    const fetchFeeds = async () => {
        try {
            setLoading(true);
            const { data } = await api.get("/api/post/feed", {
                headers: { Authorization: `Bearer ${await getToken()}` },
            });
            if (data.success) {
                setFeeds(data.posts);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error(error.message);
        }
        setLoading(false);
    };
    useEffect(() => {
        fetchFeeds();
    }, []);
    return !loading ? (
        <div className="min-h-full flex justify-center gap-8 py-8 px-4 xl:px-0">
            {/* ===== LEFT CONTENT ===== */}
            <div className="w-full max-w-2xl space-y-6">
                {/* STORIES CARD */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4">
                    <StoriesBar />
                </div>

                {/* POSTS */}
                <div className="space-y-6">
                    {feeds.map((post) => (
                        <PostCard key={post._id} post={post} />
                    ))}
                </div>
            </div>

            {/* ===== RIGHT SIDEBAR ===== */}
            <div className="hidden xl:block w-80 space-y-6 sticky top-6 h-fit">
                {/* Sponsored */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-slate-700">
                            Tài trợ
                        </h3>
                        <span className="text-[10px] bg-[#4CD964]/10 text-[#4CD964] px-2 py-1 rounded-full">
                            Ad
                        </span>
                    </div>

                    <img
                        src={assets.sponsored_img}
                        className="w-full h-40 object-cover rounded-xl"
                        alt=""
                    />

                    <div className="space-y-1">
                        <p className="text-sm font-medium text-slate-800">
                            Email marketing
                        </p>
                        <p className="text-xs text-slate-500 leading-relaxed">
                            Supercharge your marketing with a powerful,
                            easy-to-use platform built for results.
                        </p>
                    </div>

                    <button className="w-full mt-2 bg-[#4CD964] hover:bg-[#43c657] text-white text-sm py-2 rounded-xl transition">
                        Xem thêm
                    </button>
                </div>

                {/* Recent Messages */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
                    <RecentMessages />
                </div>
            </div>
        </div>
    ) : (
        <Loading />
    );
};

export default Feed;
