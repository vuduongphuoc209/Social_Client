import { useAuth } from "@clerk/clerk-react";
import { ArrowLeft, Sparkle, TextIcon, Upload } from "lucide-react";
import React, { useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

const StoryModal = ({ setShowModal, fetchStories }) => {
    const bgColors = [
        "#41b0bc",
        "#7c3aed",
        "#db2777",
        "#e11d48",
        "#ca8a04",
        "#0d9488",
    ];

    const [mode, setMode] = useState("text");
    const [background, setBackground] = useState(bgColors[0]);
    const [text, setText] = useState("");
    const [media, setMedia] = useState(null);
    const [previewUrl, setPreviewUrl] = useState();

    const { getToken } = useAuth();

    const MAX_VIDEO_DURATION = 300; // 5 minutes
    const MAX_VIDEO_SIZE_MB = 50; // 50 MB

    const handleMediaUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.type.startsWith("video")) {
                if (file.size > MAX_VIDEO_SIZE_MB * 1024 * 1024) {
                    toast.error(
                        `Video file size cannot exceed ${MAX_VIDEO_SIZE_MB}MB`,
                    );
                    setMedia(null);
                    setPreviewUrl(null);
                    return;
                }
                const video = document.createElement("video");
                video.preload = "metadata";
                video.onloadedmetadata = () => {
                    if (video.duration > MAX_VIDEO_DURATION) {
                        toast.error("Video duration cannot exceed 5 minutes");
                        setMedia(null);
                        setPreviewUrl(null);
                    } else {
                        setMedia(file);
                        setPreviewUrl(URL.createObjectURL(file));
                        setText("");
                        setMode("media");
                    }
                };
                video.src = URL.createObjectURL(file);
            } else if (file.type.startsWith("image")) {
                setMedia(file);
                setPreviewUrl(URL.createObjectURL(file));
                setText("");
                setMode("media");
            }
        }
    };
    const handleCreateStory = async () => {
        const media_type =
            mode === "media"
                ? media?.type.startsWith("image")
                    ? "image"
                    : "video"
                : "text";

        if (media_type === "text" && !text) {
            throw new Error("Please enter some text");
        }

        let formData = new FormData();
        formData.append("content", text);
        formData.append("media_type", media_type);
        formData.append("media", media);
        formData.append("background_color", background);

        const token = await getToken();
        try {
            const { data } = await api.post("/api/story/create", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (data.success) {
                setShowModal(false);
                toast.success("Đăng story thành công");
                fetchStories();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 relative">
                {/* HEADER */}
                <div className="flex items-center justify-between mb-5">
                    <button
                        onClick={() => setShowModal(false)}
                        className="p-2 rounded-full hover:bg-slate-100 transition"
                    >
                        <ArrowLeft className="w-5 h-5 text-slate-700" />
                    </button>

                    <h2 className="text-lg font-semibold text-slate-800">
                        Tạo tin mới
                    </h2>

                    <div className="w-8" />
                </div>

                {/* PREVIEW AREA */}
                <div
                    className="rounded-2xl h-96 flex items-center justify-center 
                   relative overflow-hidden text-white"
                    style={{ backgroundColor: background }}
                >
                    {mode === "text" && (
                        <textarea
                            className="bg-transparent w-full h-full p-6 text-lg 
                       resize-none focus:outline-none 
                       placeholder-white/70 text-center"
                            placeholder="Bạn đang nghĩ gì?"
                            onChange={(e) => setText(e.target.value)}
                            value={text}
                        />
                    )}

                    {mode === "media" &&
                        previewUrl &&
                        (media?.type.startsWith("image") ? (
                            <img
                                src={previewUrl}
                                alt=""
                                className="object-contain max-h-full"
                            />
                        ) : (
                            <video
                                src={previewUrl}
                                className="object-contain max-h-full"
                                controls
                            />
                        ))}
                </div>

                {/* COLOR PICKER */}
                {mode === "text" && (
                    <div className="flex justify-center gap-3 mt-5">
                        {bgColors.map((color) => (
                            <button
                                key={color}
                                onClick={() => setBackground(color)}
                                className={`w-7 h-7 rounded-full transition 
                         border-2 ${
                             background === color
                                 ? "border-[#4CD964] scale-110"
                                 : "border-white"
                         }`}
                                style={{ backgroundColor: color }}
                            />
                        ))}
                    </div>
                )}

                {/* MODE SWITCH */}
                <div className="flex gap-3 mt-6">
                    <button
                        onClick={() => {
                            setMode("text");
                            setMedia(null);
                            setPreviewUrl(null);
                        }}
                        className={`flex-1 py-2 rounded-xl text-sm font-medium transition 
            ${
                mode === "text"
                    ? "bg-[#4CD964] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
                    >
                        <TextIcon className="inline w-4 h-4 mr-1" />
                        Text
                    </button>

                    <label
                        className={`flex-1 py-2 rounded-xl text-sm font-medium 
            flex items-center justify-center gap-2 cursor-pointer transition
            ${
                mode === "media"
                    ? "bg-[#4CD964] text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
                    >
                        <input
                            onChange={handleMediaUpload}
                            type="file"
                            accept="image/*, video/*"
                            className="hidden"
                        />
                        <Upload className="w-4 h-4" />
                        Video
                    </label>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                    onClick={() =>
                        toast.promise(handleCreateStory(), {
                            loading: "Đang đăng story...",
                        })
                    }
                    className="w-full mt-6 py-3 rounded-xl 
                   bg-[#4CD964] text-white font-medium 
                   hover:brightness-95 active:scale-95 
                   transition flex items-center 
                   justify-center gap-2"
                >
                    <Sparkle className="w-4 h-4" />
                    Đăng tin
                </button>
            </div>
        </div>
    );
};

export default StoryModal;
