import React, { useState } from "react";
// import { dummyUserData } from "../assets/assets";
import { X, Image } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useAuth } from "@clerk/clerk-react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const CreatePost = () => {
    const navigate = useNavigate();
    const [content, setContent] = useState("");
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    const user = useSelector((state) => state.user.value);

    const { getToken } = useAuth();

    const handleSubmit = async () => {
        if (!images.length && !content) {
            return toast.error(
                "Nội dung bài viết hoặc hình ảnh không được để trống",
            );
        }
        setLoading(true);

        const postType =
            images.length && content
                ? "text_with_image"
                : images.length
                  ? "image"
                  : "text";

        try {
            const formData = new FormData();
            formData.append("content", content);
            formData.append("postType", postType);
            images.forEach((image) => {
                formData.append("images", image);
            });
            const { data } = await api.post("/api/post/add", formData, {
                headers: {
                    Authorization: `Bearer ${await getToken()}`,
                },
            });
            if (data.success) {
                navigate("/");
            } else {
                console.log(data.message);
                throw new Error(data.message);
            }
        } catch (error) {
            console.log(error.message);
            throw new Error(error.message);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-[#f6f7f8]">
            <div className="max-w-2xl mx-auto px-4 py-10">
                {/* Title */}
                <div className="mb-8">
                    <h1 className="text-3xl font-semibold text-slate-900">
                        Tạo bài viết mới
                    </h1>
                    <p className="text-slate-500 mt-1 text-sm">
                        Chia sẻ những suy nghĩ, hình ảnh hoặc cập nhật mới nhất
                        của bạn
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-5">
                    {/* User Info */}
                    <div className="flex items-center gap-4">
                        <img
                            src={user.profile_picture}
                            alt=""
                            className="w-14 h-14 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                            <h2 className="font-semibold text-slate-800">
                                {user.full_name}
                            </h2>
                            <p className="text-sm text-slate-500">
                                @{user.username}
                            </p>
                        </div>
                    </div>

                    {/* Textarea */}
                    <textarea
                        className="w-full resize-none text-[15px] outline-none placeholder-slate-400
                   bg-slate-50 rounded-xl p-4 focus:ring-2 focus:ring-[#4CD964]/40
                   transition min-h-[120px]"
                        placeholder="Bạn đang nghĩ gì?"
                        onChange={(e) => setContent(e.target.value)}
                        value={content}
                    />

                    {/* Image Preview */}
                    {images.length > 0 && (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {images.map((image, i) => (
                                <div key={i} className="relative group">
                                    <img
                                        src={URL.createObjectURL(image)}
                                        className="h-28 w-full object-cover rounded-xl"
                                        alt=""
                                    />
                                    <div
                                        onClick={() =>
                                            setImages(
                                                images.filter(
                                                    (_, index) => index !== i,
                                                ),
                                            )
                                        }
                                        className="absolute inset-0 hidden group-hover:flex 
                           items-center justify-center 
                           bg-black/40 rounded-xl cursor-pointer"
                                    >
                                        <X className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Bottom Bar */}
                    <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <label
                            htmlFor="images"
                            className="flex items-center gap-2 text-slate-500 
                     hover:text-[#4CD964] transition cursor-pointer"
                        >
                            <Image className="w-6 h-6" />
                            <span className="text-sm">Thêm ảnh</span>
                        </label>

                        <input
                            type="file"
                            id="images"
                            accept="image/*"
                            hidden
                            multiple
                            onChange={(e) =>
                                setImages([...images, ...e.target.files])
                            }
                        />

                        <button
                            disabled={loading}
                            onClick={() =>
                                toast.promise(handleSubmit(), {
                                    loading: "Đang đăng bài...",
                                    // success: "Đăng bài thành công",
                                    error: "Đăng bài thất bại",
                                })
                            }
                            className="bg-[#4CD964] hover:brightness-95 
                     active:scale-95 transition 
                     text-white font-medium px-6 py-2.5 
                     rounded-xl disabled:opacity-50"
                        >
                            Đăng bài
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreatePost;
