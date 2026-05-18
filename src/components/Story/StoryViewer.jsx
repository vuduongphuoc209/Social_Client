import { ArrowLeft, ArrowRight, BadgeCheck, X } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { useAuth } from "@clerk/clerk-react";
import api from "../../api/axios";
import toast from "react-hot-toast";

const StoryViewer = ({
    viewStory,
    setViewStory,
    stories = [],
    currentIndex,
    setCurrentIndex,
    onDelete,
}) => {
    const overlayRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const [touchStartX, setTouchStartX] = useState(null);
    const { getToken, userId } = useAuth();

    const isOwner =
        viewStory?.user?._id === userId || viewStory?.user?.id === userId;

    useEffect(() => {
        let timer = null;
        let progressInterval = null;

        if (viewStory && viewStory.media_type !== "video") {
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setProgress(0);

            const duration = 10000;
            const setTime = 100;
            let elapsed = 0;

            progressInterval = setInterval(() => {
                elapsed += setTime;
                setProgress((elapsed / duration) * 100);
            }, setTime);

            timer = setTimeout(() => {
                const nextIndex = currentIndex + 1;
                if (nextIndex < stories.length) {
                    setViewStory(stories[nextIndex]);
                    setCurrentIndex(nextIndex);
                } else {
                    setViewStory(null);
                    setCurrentIndex(-1);
                }
            }, duration);
        }

        return () => {
            clearTimeout(timer);
            clearInterval(progressInterval);
        };
    }, [viewStory, currentIndex, stories, setCurrentIndex, setViewStory]);

    const resolveIndex = useCallback(() => {
        if (currentIndex >= 0 && currentIndex < stories.length) {
            return currentIndex;
        }

        return stories.findIndex((storyItem) => {
            if (!viewStory || !storyItem) return false;
            if (storyItem._id && viewStory._id) {
                return storyItem._id === viewStory._id;
            }
            return storyItem === viewStory;
        });
    }, [currentIndex, stories, viewStory]);

    const goToStory = useCallback(
        (index) => {
            if (index < 0 || index >= stories.length) {
                setViewStory(null);
                setCurrentIndex(-1);
                return;
            }

            setViewStory(stories[index]);
            setCurrentIndex(index);
        },
        [stories, setCurrentIndex, setViewStory],
    );

    const goPrev = useCallback(
        () => goToStory(resolveIndex() - 1),
        [goToStory, resolveIndex],
    );
    const goNext = useCallback(
        () => goToStory(resolveIndex() + 1),
        [goToStory, resolveIndex],
    );

    const handleClose = useCallback(() => {
        setViewStory(null);
        setCurrentIndex(-1);
    }, [setCurrentIndex, setViewStory]);

    const handleDelete = useCallback(async () => {
        if (!viewStory?._id) {
            toast.error("Không tìm thấy story để xóa");
            return;
        }

        try {
            const token = await getToken();
            const { data } = await api.delete(`/api/story/${viewStory._id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });

            if (data.success) {
                toast.success("Story đã được xóa");
                if (onDelete) {
                    onDelete(viewStory._id);
                } else {
                    setViewStory(null);
                    setCurrentIndex(-1);
                }
            } else {
                toast.error(data.message || "Xóa story thất bại");
            }
        } catch (error) {
            const status = error?.response?.status;
            const message =
                error?.response?.data?.message ||
                error.message ||
                "Lỗi xóa story";
            if (status === 404) {
                toast.error("Story không tồn tại hoặc đã bị xóa");
                if (onDelete) onDelete(viewStory._id);
                setViewStory(null);
                setCurrentIndex(-1);
                return;
            }
            toast.error(message);
        }
    }, [viewStory, getToken, onDelete, setCurrentIndex, setViewStory]);

    const handleArrowKey = useCallback(
        (event) => {
            const key = event.key || event.code || event.keyCode;
            const isLeft = key === "ArrowLeft" || key === "Left" || key === 37;
            const isRight =
                key === "ArrowRight" || key === "Right" || key === 39;
            const isEscape = key === "Escape" || key === "Esc" || key === 27;

            if (isLeft) {
                event.preventDefault();
                goPrev();
            }
            if (isRight) {
                event.preventDefault();
                goNext();
            }
            if (isEscape) {
                handleClose();
            }
        },
        [goPrev, goNext, handleClose],
    );

    useEffect(() => {
        if (!viewStory) return undefined;

        const focusTimeout = setTimeout(() => {
            overlayRef.current?.focus();
        }, 0);

        window.addEventListener("keydown", handleArrowKey, true);
        return () => {
            clearTimeout(focusTimeout);
            window.removeEventListener("keydown", handleArrowKey, true);
        };
    }, [viewStory, handleArrowKey]);

    const handleKeyDown = (event) => {
        handleArrowKey(event);
    };

    const handleTouchStart = (event) => {
        setTouchStartX(event.touches[0].clientX);
    };

    const handleTouchEnd = (event) => {
        if (touchStartX === null) return;

        const touchEndX = event.changedTouches[0].clientX;
        const diff = touchEndX - touchStartX;

        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                goPrev();
            } else {
                goNext();
            }
        }

        setTouchStartX(null);
    };

    if (!viewStory) return null;

    return (
        <div
            ref={overlayRef}
            tabIndex={-1}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-sm"
            style={{
                backgroundColor:
                    viewStory.media_type === "text"
                        ? viewStory.background_color
                        : undefined,
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onKeyDown={handleKeyDown}
            role="dialog"
        >
            {viewStory.media_type !== "video" && (
                <div className="absolute top-0 left-0 w-full h-1 bg-white/20">
                    <div
                        className="h-full bg-[#4CD964] transition-all duration-100"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            )}

            <div className="absolute top-4 left-4 flex items-center gap-3 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md">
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

            {stories.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={goPrev}
                        className="absolute inset-y-0 left-0 w-20 z-20 cursor-pointer"
                        aria-label="Previous story"
                    />
                    <button
                        type="button"
                        onClick={goNext}
                        className="absolute inset-y-0 right-0 w-20 z-20 cursor-pointer"
                        aria-label="Next story"
                    />
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 backdrop-blur-md z-20 pointer-events-none">
                        <ArrowLeft className="w-5 h-5 text-white" />
                    </div>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/30 p-2 backdrop-blur-md z-20 pointer-events-none">
                        <ArrowRight className="w-5 h-5 text-white" />
                    </div>
                </>
            )}

            {isOwner && (
                <button
                    onClick={handleDelete}
                    className="absolute top-4 right-18 p-2 w-10 h-10
                    rounded-2xl
                    bg-white/10
                    backdrop-blur-xl
                    border border-white/20
                    text-white
                    shadow-lg shadow-black/20
                    hover:bg-red-500
                    cursor-pointer"
                    type="button"
                    aria-label="Delete story"
                >
                    <DeleteOutlined className="w-5 h-5 text-white" />
                </button>
            )}

            <button
                onClick={handleClose}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/40 backdrop-blur-md hover:bg-black/60 transition z-50 cursor-pointer"
                type="button"
            >
                <X className="w-6 h-6 text-white" />
            </button>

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
                        onEnded={() => {
                            const nextIndex = currentIndex + 1;
                            if (nextIndex < stories.length) {
                                setViewStory(stories[nextIndex]);
                                setCurrentIndex(nextIndex);
                            } else {
                                setViewStory(null);
                                setCurrentIndex(-1);
                            }
                        }}
                        className="max-h-[90vh] rounded-xl shadow-2xl"
                    />
                )}

                {viewStory.media_type === "text" && (
                    <div className="w-full h-full flex items-center justify-center p-10 text-white text-3xl font-semibold text-center">
                        {viewStory.content}
                    </div>
                )}
            </div>
        </div>
    );
};

export default StoryViewer;
