import { Calendar, MapPin, PenBox, Verified } from "lucide-react";
import React from "react";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

function UserProfileInfo({ user, posts, profileId, setShowEdit }) {
    // console.log(user.createdAt);
    return (
        <div className="relative px-6 md:px-10 pb-8">
            {/* AVATAR */}
            <div className="absolute -top-20 left-6 md:left-10">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full ring-4 ring-white shadow-lg overflow-hidden">
                    <img
                        src={user.profile_picture}
                        alt="avatar"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <div className="pt-24 md:pt-10 md:pl-52">
                {/* NAME */}
                <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-semibold text-slate-800">
                            {user.full_name}
                        </h1>

                        <p className="text-slate-500 text-sm mt-1">
                            @{user.username || "username"}
                        </p>
                    </div>

                    {!profileId && (
                        <button
                            onClick={() => setShowEdit(true)}
                            className="px-5 py-2.5 text-sm rounded-xl border border-slate-300 hover:bg-slate-100 transition"
                        >
                            <PenBox className="w-4 h-4 inline mr-1" />
                            Chỉnh sửa
                        </button>
                    )}
                </div>

                {/* BIO */}
                {user.bio && (
                    <p className="mt-6 text-slate-700 text-sm leading-relaxed max-w-xl">
                        {user.bio}
                    </p>
                )}

                {/* INFO */}
                <div className="flex flex-wrap gap-6 mt-6 text-sm text-slate-500">
                    <span>{user.location || "No location"}</span>
                    <span>
                        Tham gia {moment(user.createdAt).locale("vi").fromNow()}
                    </span>
                </div>

                {/* STATS */}
                <div className="flex gap-10 mt-8 pt-6 border-t border-slate-200 text-sm">
                    <div>
                        <span className="text-xl font-semibold text-slate-900">
                            {posts.length}
                        </span>
                        <span className="ml-1 text-slate-500">Bài viết</span>
                    </div>

                    <div>
                        <span className="text-xl font-semibold text-slate-900">
                            {user.followers?.length || 0}
                        </span>
                        <span className="ml-1 text-slate-500">
                            Người theo dõi
                        </span>
                    </div>

                    <div>
                        <span className="text-xl font-semibold text-slate-900">
                            {user.following?.length || 0}
                        </span>
                        <span className="ml-1 text-slate-500">
                            Đang theo dõi
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default UserProfileInfo;
