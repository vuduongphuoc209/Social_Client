import React, { useEffect } from "react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
// import { dummyPostsData, dummyUserData } from "../assets/assets";
import Loading from "../components/Loading";
import PostCard from "../components/Card/PostCard";
import UserProfileInfo from "../components/UserProfileInfo";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

import ProfileModal from "../components/ProfileModal";
import toast from "react-hot-toast";
import api from "../api/axios";
import { useSelector } from "react-redux";
import { useAuth } from "@clerk/clerk-react";

const Profile = () => {
    const currentUser = useSelector((state) => state.user.value);

    const { getToken } = useAuth();
    const { profileId } = useParams();
    const [user, setUser] = useState(null);
    const [posts, setPosts] = useState([]);
    const [activeTab, setActiveTab] = useState("Bài viết");
    const [showEdit, setShowEdit] = useState(false);

    const fetchUser = async (profileId) => {
        const token = await getToken();
        try {
            const { data } = await api.post(
                `/api/user/profile`,
                { profileId },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );
            if (data.success) {
                setUser(data.profile);
                setPosts(data.posts);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    useEffect(() => {
        if (profileId) {
            fetchUser(profileId);
        } else {
            fetchUser(currentUser._id);
        }
        //  // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [profileId, currentUser]);

    return user ? (
        <div className=" bg-slate-100/60 py-10 ">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* PROFILE CARD */}
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden">
                    {/* Cover */}
                    <div className="h-48 md:h-60 bg-slate-200 relative">
                        {user.cover_photo && (
                            <img
                                src={user.cover_photo}
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        )}
                    </div>

                    <UserProfileInfo
                        user={user}
                        posts={posts}
                        profileId={profileId}
                        setShowEdit={setShowEdit}
                    />
                </div>

                {/* TABS */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6">
                    <div className="flex justify-center gap-10 border-b border-slate-200">
                        {["Bài viết", "Hình ảnh", "Đã thích"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`relative pb-3 text-sm font-medium transition
              ${
                  activeTab === tab
                      ? "text-slate-900"
                      : "text-slate-500 hover:text-slate-700"
              }`}
                            >
                                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                {activeTab === tab && (
                                    <span className="absolute left-0 bottom-0 w-full h-[2px] bg-slate-900 rounded-full"></span>
                                )}
                            </button>
                        ))}
                    </div>

                    {/* POSTS */}
                    {activeTab === "Bài viết" && (
                        <div className="mt-8 flex flex-col items-center gap-6">
                            {posts
                                .toSorted(
                                    (a, b) =>
                                        new Date(b.createdAt) -
                                        new Date(a.createdAt),
                                )
                                .map((post) => (
                                    <PostCard key={post._id} post={post} />
                                ))}
                        </div>
                    )}

                    {/* MEDIA */}
                    {activeTab === "Hình ảnh" && (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                            {posts
                                .filter((post) => post.image_urls.length > 0)
                                .map((post) =>
                                    post.image_urls.map((image, index) => (
                                        <Link
                                            target="_blank"
                                            to={image}
                                            key={index}
                                            className="group relative"
                                        >
                                            <img
                                                src={image}
                                                className="w-full aspect-video object-cover rounded-xl"
                                                alt=""
                                            />
                                            <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition rounded-xl flex items-end p-2">
                                                <p className="text-xs text-white">
                                                    {moment(post.createdAt)
                                                        .locale("vi")
                                                        .fromNow()}
                                                </p>
                                            </div>
                                        </Link>
                                    )),
                                )}
                        </div>
                    )}
                    {activeTab === "Đã thích" && (
                        <div className="mt-8">
                            <p className="text-lg font-medium text-slate-900"></p>
                        </div>
                    )}
                </div>
            </div>

            {showEdit && <ProfileModal setShowEdit={setShowEdit} />}
        </div>
    ) : (
        <Loading />
    );
};

export default Profile;
