import React, { useEffect, useState } from "react";
import {
    BadgeCheck,
    BadgeCheckIcon,
    Delete,
    Heart,
    LucideDelete,
    MessageCircle,
    Pencil,
    Share2,
} from "lucide-react";
import {
    DeleteOutlined,
    LockOutlined,
    UnlockOutlined,
} from "@ant-design/icons";
import moment from "moment/min/moment-with-locales.js";

moment.locale("vi");

// import { dummyUserData } from "../../assets/assets";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../../api/axios";
import toast from "react-hot-toast";
import { useAuth } from "@clerk/clerk-react";

const PostCard = ({ post }) => {
    const [postState, setPostState] = useState(post || {});
    const [likes, setLikes] = useState(post?.likes_count || []);
    const currentUser = useSelector((state) => state.user.value);

    const { getToken } = useAuth();

    const [isEditing, setIsEditing] = useState(false);
    const [editContent, setEditContent] = useState(post.content || "");
    const [keepImageUrls, setKeepImageUrls] = useState(post.image_urls || []);
    const [newFiles, setNewFiles] = useState([]);
    const [newPreviews, setNewPreviews] = useState([]);

    useEffect(() => {
        if (!post) return;

        setPostState(post);
        setEditContent(post?.content || "");
        setKeepImageUrls(post?.image_urls || []);
    }, [post]);

    useEffect(() => {
        return () => {
            newPreviews.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [newPreviews]);

    const handleLike = async () => {
        try {
            const { data } = await api.post(
                `/api/post/like`,
                { postId: postState._id },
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

    const startEdit = () => {
        setIsEditing(true);
        setEditContent(postState.content || "");
        setKeepImageUrls(postState.image_urls || []);
        setNewFiles([]);
        setNewPreviews([]);
    };

    const cancelEdit = () => {
        setIsEditing(false);
        newPreviews.forEach((url) => URL.revokeObjectURL(url));
        setNewFiles([]);
        setNewPreviews([]);
    };

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files || []);
        const maxAllowed = 4 - keepImageUrls.length - newFiles.length;
        const toAdd = files.slice(0, Math.max(0, maxAllowed));
        const previews = toAdd.map((f) => URL.createObjectURL(f));
        setNewFiles((prev) => [...prev, ...toAdd]);
        setNewPreviews((prev) => [...prev, ...previews]);
    };

    const removeExistingImage = (idx) => {
        setKeepImageUrls((prev) => prev.filter((_, i) => i !== idx));
    };

    const removeNewFile = (idx) => {
        URL.revokeObjectURL(newPreviews[idx]);
        setNewFiles((prev) => prev.filter((_, i) => i !== idx));
        setNewPreviews((prev) => prev.filter((_, i) => i !== idx));
    };

    const handleSave = async () => {
        try {
            const token = await getToken();
            const formData = new FormData();
            formData.append("postId", postState._id);
            formData.append("content", editContent || "");
            formData.append("keep_image_urls", JSON.stringify(keepImageUrls));
            newFiles.forEach((f) => formData.append("images", f));

            const { data } = await api.post("/api/post/edit", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (data.success) {
                toast.success(data.message || "Cập nhật thành công");
                setPostState(
                    data.post || {
                        ...postState,
                        content: editContent,
                        image_urls: [...keepImageUrls],
                    },
                );
                setIsEditing(false);
                newPreviews.forEach((url) => URL.revokeObjectURL(url));
                setNewFiles([]);
                setNewPreviews([]);
            } else {
                toast.error(data.message || "Không thể cập nhật");
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const postWithHashtags = (postState.content || "").replace(
        /(#\w+)/g,
        '<span class="text-cyan-600">$1</span>',
    );

    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 w-full max-w-2xl hover:bg-slate-50/40 transition">
            {/* USER */}
            <div className="relative">
                <div
                    onClick={() =>
                        postState.user &&
                        navigate("/profile/" + postState.user._id)
                    }
                    className="flex items-center gap-3 cursor-pointer"
                >
                    <img
                        src={
                            postState.user?.profile_picture ||
                            "/default-avatar.png"
                        }
                        className="w-11 h-11 rounded-full object-cover"
                    />

                    <div>
                        <div className="font-medium">
                            {postState.user?.full_name}
                        </div>

                        <div className="text-sm text-slate-500">
                            @{postState.user?.username} ·{" "}
                            {moment(postState.createdAt).locale("vi").fromNow()}
                        </div>
                    </div>
                </div>
                {/* Actions */}
                {postState.user?._id === currentUser._id && (
                    <div className="absolute top-0 right-0 flex items-center gap-1">
                        <button className="p-2 rounded-full hover:bg-blue-100 text-blue-500 cursor-pointer">
                            <LockOutlined
                                onClick={() =>
                                    toast.error(
                                        "chức năng khoá bài viết chưa phát triển",
                                    )
                                }
                            />
                        </button>
                        <button className="p-2 rounded-full hover:bg-blue-100 text-blue-500 cursor-pointer">
                            <UnlockOutlined
                                onClick={() =>
                                    toast.error(
                                        "chức năng mở khoá bài viết chưa phát triển",
                                    )
                                }
                            />
                        </button>
                        {!isEditing ? (
                            <button
                                onClick={startEdit}
                                className="p-2 rounded-full hover:bg-slate-100 cursor-pointer"
                            >
                                <Pencil size={17} />
                            </button>
                        ) : (
                            <button
                                onClick={cancelEdit}
                                className="p-2 rounded-full hover:bg-slate-100 cursor-pointer"
                            >
                                <span className="text-sm">Huỷ</span>
                            </button>
                        )}

                        <button className="p-2 rounded-full hover:bg-red-100 text-red-500 cursor-pointer">
                            <DeleteOutlined
                                onClick={() =>
                                    toast.error("chức năng chưa phát triển")
                                }
                            />
                        </button>
                    </div>
                )}
            </div>

            {/* CONTENT (edit mode) */}
            {isEditing ? (
                <div className="space-y-3">
                    <textarea
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                        className="w-full p-3 border rounded-lg min-h-[100px] text-sm"
                        placeholder="Viết gì đó..."
                    />

                    {/* image previews */}
                    <div className="grid grid-cols-2 gap-3">
                        {keepImageUrls.map((img, idx) => (
                            <div key={idx} className="relative">
                                <img
                                    src={img}
                                    className="w-full rounded-xl object-cover h-48"
                                    alt=""
                                />
                                <button
                                    onClick={() => removeExistingImage(idx)}
                                    className="absolute top-2 right-2 bg-white rounded-full p-1"
                                >
                                    <LucideDelete size={16} />
                                </button>
                            </div>
                        ))}

                        {newPreviews.map((p, idx) => (
                            <div key={`new-${idx}`} className="relative">
                                <img
                                    src={p}
                                    className="w-full rounded-xl object-cover h-48"
                                    alt="preview"
                                />
                                <button
                                    onClick={() => removeNewFile(idx)}
                                    className="absolute top-2 right-2 bg-white rounded-full p-1"
                                >
                                    <LucideDelete size={16} />
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-3">
                        <label
                            htmlFor="upload-image"
                            className="
            inline-flex items-center gap-2
            px-4 py-2
            rounded-xl
            bg-slate-100
            hover:bg-slate-200
            text-slate-700
            cursor-pointer
            transition
        "
                        >
                            📷 Chọn ảnh
                        </label>

                        <span className="text-sm text-slate-500">
                            {newFiles.length > 0
                                ? `${newFiles.length} ảnh đã chọn`
                                : "Chưa chọn ảnh"}
                        </span>

                        <input
                            id="upload-image"
                            type="file"
                            accept="image/*"
                            multiple
                            onChange={handleFileChange}
                            className="hidden"
                        />
                    </div>

                    <div className="flex gap-2 justify-end">
                        <button
                            onClick={cancelEdit}
                            className="px-4 py-2 rounded-md border border-slate-300 hover:bg-slate-100 transition cursor-pointer"
                        >
                            Huỷ
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition cursor-pointer"
                        >
                            Lưu
                        </button>
                    </div>
                </div>
            ) : (
                <>
                    {/* CONTENT */}
                    {postState.content && (
                        <div
                            className="text-slate-800 text-[15px] leading-relaxed whitespace-pre-line"
                            dangerouslySetInnerHTML={{
                                __html: postWithHashtags,
                            }}
                        />
                    )}

                    {/* IMAGES */}
                    <div className="grid grid-cols-2 gap-3">
                        {postState.image_urls.map((img, index) => (
                            <img
                                src={img}
                                key={index}
                                className={`w-full rounded-xl object-cover ${
                                    postState.image_urls.length === 1
                                        ? "col-span-2 h-auto"
                                        : "h-48"
                                }`}
                                alt=""
                            />
                        ))}
                    </div>
                </>
            )}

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
