import React, { useCallback, useEffect, useState } from "react";
// import { dummyStoriesData } from "../../assets/assets";
import { Plus } from "lucide-react";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

import StoryModal from "../Story/StoryModal";
import StoryViewer from "../Story/StoryViewer";
import { useAuth } from "@clerk/clerk-react";
import api from "../../api/axios";
import toast from "react-hot-toast";

const StoriesBar = () => {
    const { getToken } = useAuth();

    const [stories, setStories] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [viewStory, setViewStory] = useState(null);
    const [currentStoryIndex, setCurrentStoryIndex] = useState(-1);

    const handleDeleteStory = useCallback((storyId) => {
        setStories((prevStories) =>
            prevStories.filter((story) => story._id !== storyId),
        );
        setViewStory(null);
        setCurrentStoryIndex(-1);
    }, []);

    const fetchStories = useCallback(async () => {
        try {
            const token = await getToken();
            const { data } = await api.get("/api/story/get", {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (data.success) {
                setStories(data.stories);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    }, [getToken]);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchStories();
    }, [fetchStories]);
    return (
        <div className="w-full lg:max-w-2xl overflow-x-auto no-scrollbar px-4">
            <div className="flex gap-4 pb-6">
                {/* CREATE STORY CARD */}
                <div
                    onClick={() => setShowModal(true)}
                    className="relative min-w-[110px] aspect-[3/4] rounded-2xl 
                 bg-white border border-slate-200 
                 shadow-sm hover:shadow-md 
                 transition cursor-pointer 
                 active:scale-95 flex flex-col 
                 items-center justify-center"
                >
                    <div
                        className="w-12 h-12 rounded-full 
                      bg-[#4CD964] flex 
                      items-center justify-center 
                      shadow-md mb-3"
                    >
                        <Plus className="w-5 h-5 text-white" />
                    </div>

                    <p className="text-sm font-medium text-slate-700">
                        Tin của bạn
                    </p>
                </div>

                {/* STORY CARDS */}
                {stories.map((story, index) => (
                    <div
                        key={index}
                        onClick={() => {
                            setViewStory(story);
                            setCurrentStoryIndex(index);
                        }}
                        className="relative min-w-[110px] aspect-[3/4] 
                   rounded-2xl overflow-hidden 
                   cursor-pointer shadow-sm 
                   hover:shadow-lg transition 
                   active:scale-95"
                    >
                        {/* Background */}
                        {story.media_type !== "text" && story.media_url ? (
                            <div className="absolute inset-0">
                                {story.media_type === "image" ? (
                                    <img
                                        src={story.media_url}
                                        alt=""
                                        className="h-full w-full object-cover 
                           hover:scale-110 transition duration-500"
                                    />
                                ) : (
                                    <video
                                        src={story.media_url}
                                        className="h-full w-full object-cover"
                                    />
                                )}
                                <div className="absolute inset-0 bg-black/30" />
                            </div>
                        ) : (
                            <div
                                className="absolute inset-0 flex items-center justify-center p-3 text-white text-sm text-center"
                                style={{
                                    backgroundColor:
                                        story.background_color || "#4CD964",
                                }}
                            >
                                {story.content}
                            </div>
                        )}

                        {/* Avatar Ring */}
                        <div className="absolute top-3 left-3 p-[2px] rounded-full bg-[#4CD964]">
                            <img
                                src={
                                    story.user?.profile_picture ||
                                    `https://ui-avatars.com/api/?name=${story.user?.full_name || "User"}`
                                }
                                alt=""
                                className="w-9 h-9 rounded-full object-cover border-2 border-white"
                            />
                        </div>

                        {/* Username */}
                        <p className="absolute bottom-6 left-3 text-white text-xs font-medium truncate max-w-[80px]">
                            {story.user?.username}
                        </p>

                        {/* Time */}
                        <p className="absolute bottom-2 right-3 text-white/80 text-[10px]">
                            {moment(story.createdAt).locale("vi").fromNow()}
                        </p>
                    </div>
                ))}
            </div>

            {showModal && (
                <StoryModal
                    setShowModal={setShowModal}
                    fetchStories={fetchStories}
                />
            )}

            {viewStory && (
                <StoryViewer
                    viewStory={viewStory}
                    setViewStory={setViewStory}
                    stories={stories}
                    currentIndex={currentStoryIndex}
                    setCurrentIndex={setCurrentStoryIndex}
                    onDelete={handleDeleteStory}
                />
            )}
        </div>
    );
};

export default StoriesBar;
