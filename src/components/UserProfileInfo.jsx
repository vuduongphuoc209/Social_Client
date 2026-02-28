import { Calendar, MapPin, PenBox, Verified } from "lucide-react";
import React from "react";
import moment from "moment";

function UserProfileInfo({ user, posts, profileId, setShowEdit }) {
    return (
        <div className="relative bg-white px-6 md:px-8 pb-6">

            {/* ===== Avatar ===== */}
            <div className="absolute -top-16 left-6 md:left-8">
                <div className="w-28 h-28 md:w-36 md:h-36 
                                rounded-full 
                                border-4 border-white 
                                shadow-xl 
                                overflow-hidden
                                bg-gray-200">
                    <img
                        src={user.profile_picture}
                        alt="avatar"
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            {/* ===== Content ===== */}
            <div className="pt-20 md:pt-6 md:pl-44">

                {/* Name + Button */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl font-bold text-gray-900">
                                {user.full_name}
                            </h1>
                            <Verified className="w-5 h-5 text-blue-500" />
                        </div>

                        <p className="text-gray-500 text-sm mt-1">
                            {user.username
                                ? `@${user.username}`
                                : "Add a username"}
                        </p>
                    </div>

                    {!profileId && (
                        <button
                            onClick={() => setShowEdit(true)}
                            className="flex items-center gap-2 
                                       px-4 py-2 
                                       rounded-lg 
                                       border border-gray-200 
                                       hover:bg-gray-50 
                                       transition"
                        >
                            <PenBox className="w-4 h-4" />
                            Edit Profile
                        </button>
                    )}
                </div>

                {/* Bio */}
                {user.bio && (
                    <p className="text-gray-700 text-sm mt-4 max-w-md">
                        {user.bio}
                    </p>
                )}

                {/* Info row */}
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 
                                text-sm text-gray-500 mt-4">

                    <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4" />
                        {user.location || "Add location"}
                    </span>

                    <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4" />
                        Joined
                        <span className="font-medium ml-1">
                            {moment(user.createdAt).fromNow()}
                        </span>
                    </span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-8 mt-6 pt-4 
                                border-t border-gray-100">

                    <div>
                        <span className="text-lg font-bold text-gray-900">
                            {posts.length}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                            Posts
                        </span>
                    </div>

                    <div>
                        <span className="text-lg font-bold text-gray-900">
                            {user.followers?.length || 0}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                            Followers
                        </span>
                    </div>

                    <div>
                        <span className="text-lg font-bold text-gray-900">
                            {user.following?.length || 0}
                        </span>
                        <span className="text-sm text-gray-500 ml-1">
                            Following
                        </span>
                    </div>

                </div>

            </div>
        </div>
    );
}

export default UserProfileInfo;