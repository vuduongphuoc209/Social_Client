import { BadgeCheck, X } from "lucide-react";
import React, { useEffect, useState } from "react";

const StoryViewer = ({ viewStory, setViewStory }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let timer, progressInterval;

        if (viewStory && viewStory.media_type !== "video") {
            setProgress(0);

            const duration = 10000;
            const setTime = 100;
            let elapsed = 0;

            progressInterval = setInterval(() => {
                elapsed += setTime;
                setProgress((elapsed / duration) * 100);
            }, setTime);

            // CLose story after duration (10sec)
            timer = setTimeout(() => {
                setViewStory(null);
            }, duration);
        }
        return () => {
            clearTimeout(timer);
            clearInterval(progressInterval);
        };
    }, [viewStory, setViewStory]);

    const handleClose = () => {
        setViewStory(null);
    };
    if (!viewStory) return null;
    const renderContent = () => {
        switch (viewStory.media_type) {
            case "image":
                return (
                    <img
                        src={viewStory.media_url}
                        alt=""
                        className="max-w-full max-h-screen  object-contain"
                    />
                );
            case "video":
                return (
                    <video
                        onEnded={() => setViewStory(null)}
                        src={viewStory.media_url}
                        className="max-h-screen"
                        controls
                        autoPlay
                    />
                );
            case "text":
                return (
                    <div className="w-full h-full flex items-center justify-center p-8 text-white text-2xl text-center">
                        {viewStory.content}
                    </div>
                );
            default:
                return null;
        }
    };
    return (
  <div
    className="fixed inset-0 z-[120] flex items-center justify-center 
               bg-black/80 backdrop-blur-sm"
    style={{
      backgroundColor:
        viewStory.media_type === "text"
          ? viewStory.background_color
          : undefined,
    }}
  >
    {/* PROGRESS BAR */}
    {viewStory.media_type !== "video" && (
      <div className="absolute top-0 left-0 w-full h-1 bg-white/20">
        <div
          className="h-full bg-[#4CD964] transition-all duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
    )}

    {/* USER INFO */}
    <div
      className="absolute top-4 left-4 flex items-center gap-3 
                 px-4 py-2 rounded-full 
                 bg-black/40 backdrop-blur-md"
    >
      <img
        src={viewStory.user?.profile_picture}
        alt=""
        className="w-8 h-8 rounded-full object-cover border border-white"
      />

      <div className="text-white text-sm font-medium flex items-center gap-1">
        {viewStory.user?.full_name}
        <BadgeCheck className="w-4 h-4 text-[#4CD964]" />
      </div>
    </div>

    {/* CLOSE BUTTON */}
    <button
      onClick={handleClose}
      className="absolute top-4 right-4 p-2 rounded-full 
                 bg-black/40 backdrop-blur-md 
                 hover:bg-black/60 transition"
    >
      <X className="w-6 h-6 text-white" />
    </button>

    {/* CONTENT */}
    <div className="max-w-[95vw] max-h-[95vh] flex items-center justify-center">

      {viewStory.media_type === "image" && (
        <img
          src={viewStory.media_url}
          alt=""
          className="max-h-[90vh] rounded-xl object-contain shadow-2xl"
        />
      )}

      {viewStory.media_type === "video" && (
        <video
          src={viewStory.media_url}
          autoPlay
          controls
          onEnded={() => setViewStory(null)}
          className="max-h-[90vh] rounded-xl shadow-2xl"
        />
      )}

      {viewStory.media_type === "text" && (
        <div className="w-full h-full flex items-center justify-center 
                        p-10 text-white text-3xl font-semibold text-center">
          {viewStory.content}
        </div>
      )}

    </div>
  </div>
);
};

export default StoryViewer;
