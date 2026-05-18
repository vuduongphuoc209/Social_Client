import React, { useEffect, useRef, useState } from "react";
// import { dummyMessagesData, dummyUserData } from "../assets/assets";
import { ImageIcon, SendHorizonal } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import api from "../api/axios";
import {
    addMessage,
    fetchMessages,
    resetMessages,
} from "../features/messages/messagesSlice";
import toast from "react-hot-toast";
import {
    PhoneOutlined,
    VideoCameraOutlined,
    BgColorsOutlined,
    HighlightOutlined,
} from "@ant-design/icons";
import MessageColorModal from "../components/MessageColorModal";
import BackgroundColorModal from "../components/BackgroundColorModal";

const ChatBox = () => {
    const messages = useSelector((state) => state.messages.messages);
    const { userId } = useParams();
    const { getToken } = useAuth();
    const dispatch = useDispatch();

    const [text, setText] = useState("");
    const [image, setImage] = useState(null);
    const [user, setUser] = useState(null);
    const [isSending, setIsSending] = useState(false);
    const [isComposing, setIsComposing] = useState(false);
    const [showColorModal, setShowColorModal] = useState(false);
    const [messageColor, setMessageColor] = useState(() => {
        const saved = localStorage.getItem(`messageColor_${userId}`);
        return saved || "#20b93a";
    });
    const [showBgColorModal, setShowBgColorModal] = useState(false);
    const [backgroundColor, setBackgroundColor] = useState(() => {
        const saved = localStorage.getItem(`backgroundColor_${userId}`);
        return saved || "#ffffff";
    });
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);
    const fileInputRef = useRef(null);

    const connections = useSelector((state) => state.connections.connections);

    const fetchUserMessages = async () => {
        try {
            const token = await getToken();
            const result = await dispatch(fetchMessages({ token, userId }));
            if (result.error) {
                throw new Error(result.error.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter" && !isComposing) {
            e.preventDefault(); // Prevent default Enter behavior
            sendMessage();
        }
    };

    const sendMessage = async () => {
        if (isSending) return; // Prevent double clicks

        try {
            if (!text && !image) return;

            // Save message data before clearing
            const messageText = text;
            const messageImage = image;

            // Clear input IMMEDIATELY - both state and DOM
            setText("");
            setImage(null);
            if (inputRef.current) {
                inputRef.current.value = "";
            }
            if (fileInputRef.current) {
                fileInputRef.current.value = "";
            }

            // Set sending flag
            setIsSending(true);

            const token = await getToken();

            // Create message object for immediate display
            const tempMessage = {
                _id: Date.now().toString(), // temporary ID
                from_user_id: {
                    _id: user.id,
                    full_name: user.full_name,
                    profile_picture: user.profile_picture,
                },
                to_user_id: userId,
                text: messageText,
                image: messageImage,
                createdAt: new Date().toISOString(),
            };

            console.log("Adding temp message:", tempMessage);

            // Add message immediately for instant feedback
            dispatch(addMessage(tempMessage));

            // Send to server
            const formData = new FormData();
            formData.append("to_user_id", userId);
            formData.append("text", messageText);
            messageImage && formData.append("image", messageImage);

            const { data } = await api.post("/api/message/send", formData, {
                headers: { Authorization: `Bearer ${token}` },
            });

            console.log("Server response:", data);

            // Handle server response
            if (!data.success) {
                throw new Error(data.message);
            }
        } catch (error) {
            console.error("Send error:", error);
            toast.error(error.message);
        } finally {
            setIsSending(false);
        }
    };

    useEffect(() => {
        fetchUserMessages();
        // Load colors for this user from localStorage
        const savedMessageColor = localStorage.getItem(
            `messageColor_${userId}`,
        );
        const savedBgColor = localStorage.getItem(`backgroundColor_${userId}`);
        if (savedMessageColor) setMessageColor(savedMessageColor);
        if (savedBgColor) setBackgroundColor(savedBgColor);
        return () => {
            dispatch(resetMessages());
        };
    }, [userId, dispatch]);

    useEffect(() => {
        if (connections.length > 0) {
            const user = connections.find(
                (connection) => connection._id === userId,
            );
            setUser(user);
        }
    }, [connections, userId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    // Save messageColor to localStorage per user
    useEffect(() => {
        localStorage.setItem(`messageColor_${userId}`, messageColor);
    }, [messageColor, userId]);

    // Save backgroundColor to localStorage per user
    useEffect(() => {
        localStorage.setItem(`backgroundColor_${userId}`, backgroundColor);
    }, [backgroundColor, userId]);

    return (
        user && (
            <div
                className="flex flex-col h-screen"
                style={{ backgroundColor: backgroundColor }}
            >
                {/* ===== HEADER (iOS style) ===== */}
                <div className="flex items-center gap-3 px-4 py-3 bg-white border-b border-gray-200 sticky top-0 z-10">
                    <img
                        src={user.profile_picture}
                        alt=""
                        className="w-9 h-9 rounded-full object-cover"
                    />
                    <div>
                        <p className="font-semibold text-[17px] text-black">
                            {user.full_name}
                        </p>
                        <p className="text-xs text-gray-400 -mt-0.5">
                            @{user.username}
                        </p>
                    </div>
                    {/* Action Buttons */}
                    <div className="ml-auto flex items-center gap-2 ">
                        <button
                            className="w-10 h-10 flex items-center justify-center rounded-xl
                            bg-slate-100 text-slate-600
                            hover:bg-green-100 hover:text-green-600
                            transition-all duration-200 active:scale-95"
                        >
                            <PhoneOutlined
                                onClick={() =>
                                    toast.error("Tính năng đang phát triển")
                                }
                                className="text-[18px]"
                            />
                        </button>
                        <button
                            className="w-10 h-10 flex items-center justify-center rounded-xl
                            bg-slate-100 text-slate-600
                            hover:bg-blue-100 hover:text-blue-600
                            transition-all duration-200 active:scale-95"
                        >
                            <VideoCameraOutlined
                                onClick={() =>
                                    toast.error("Tính năng đang phát triển")
                                }
                                className="text-[18px]"
                            />
                        </button>
                        <div className="w-px h-6 bg-slate-200 mx-1" />
                        <button
                            onClick={() => setShowColorModal(true)}
                            className="w-10 h-10 flex items-center justify-center rounded-xl
                            bg-slate-100 text-slate-600
                            hover:bg-purple-100 hover:text-purple-600
                            transition-all duration-200 active:scale-95"
                        >
                            <BgColorsOutlined className="text-[18px]" />
                        </button>
                        <button
                            onClick={() => setShowBgColorModal(true)}
                            className="w-10 h-10 flex items-center justify-center rounded-xl
                            bg-slate-100 text-slate-600
                            hover:bg-pink-100 hover:text-pink-600
                            transition-all duration-200 active:scale-95"
                        >
                            <HighlightOutlined className="text-[18px]" />
                        </button>
                    </div>
                </div>

                {/* ===== MESSAGES AREA ===== */}
                <div className="flex-1 overflow-y-auto px-4 py-6">
                    <div className="mx-auto space-y-3 ">
                        {messages
                            .toSorted(
                                (a, b) =>
                                    new Date(a.createdAt) -
                                    new Date(b.createdAt),
                            )
                            .map((message, index) => {
                                const isMe = message.to_user_id !== user._id;

                                return (
                                    <div
                                        key={index}
                                        className={`flex ${isMe ? "justify-start" : "justify-end"}`}
                                    >
                                        <div
                                            className={`
                                            px-4 py-2 text-[15px] max-w-xs md:max-w-md
                                            break-words
                                            ${
                                                isMe
                                                    ? "bg-[#b9b9b9] text-black rounded-2xl rounded-bl-md"
                                                    : `text-white rounded-2xl rounded-br-md`
                                            }
                                        `}
                                            style={
                                                !isMe
                                                    ? {
                                                          backgroundColor:
                                                              messageColor,
                                                      }
                                                    : {}
                                            }
                                        >
                                            {message.message_type ===
                                                "image" && (
                                                <img
                                                    src={message.media_url}
                                                    className="w-full rounded-xl mb-2"
                                                    alt=""
                                                />
                                            )}

                                            {message.text && (
                                                <p className="leading-relaxed">
                                                    {message.text}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}

                        <div ref={messagesEndRef}></div>
                    </div>
                </div>

                {/* ===== INPUT BAR (iMessage style) ===== */}
                <div className="bg-white border-t border-gray-200 px-4 py-3">
                    <div className="flex items-center gap-3 bg-[#f2f2f7] rounded-full px-4 py-2">
                        <input
                            ref={inputRef}
                            type="text"
                            className="flex-1 bg-transparent outline-none text-[15px] text-black placeholder-gray-400"
                            placeholder="iMessage"
                            onKeyDown={handleKeyDown}
                            onChange={(e) => setText(e.target.value)}
                            onCompositionStart={() => setIsComposing(true)}
                            onCompositionEnd={() => setIsComposing(false)}
                            value={text}
                        />

                        <label htmlFor="image" className="cursor-pointer">
                            {image ? (
                                <img
                                    src={URL.createObjectURL(image)}
                                    alt=""
                                    className="h-8 rounded-lg"
                                />
                            ) : (
                                <ImageIcon className="w-6 h-6 text-gray-400" />
                            )}
                            <input
                                ref={fileInputRef}
                                type="file"
                                id="image"
                                accept="image/*"
                                hidden
                                onChange={(e) => setImage(e.target.files[0])}
                            />
                        </label>

                        <button
                            onClick={sendMessage}
                            className="bg-[#000000] active:scale-95 transition text-white p-2 rounded-full disabled:opacity-40"
                            disabled={isSending}
                        >
                            <SendHorizonal size={18} />
                        </button>
                    </div>
                </div>

                {/* ===== MESSAGE COLOR PICKER MODAL ===== */}
                <MessageColorModal
                    show={showColorModal}
                    onClose={() => setShowColorModal(false)}
                    messageColor={messageColor}
                    setMessageColor={setMessageColor}
                />

                {/* ===== BACKGROUND COLOR PICKER MODAL ===== */}
                <BackgroundColorModal
                    show={showBgColorModal}
                    onClose={() => setShowBgColorModal(false)}
                    backgroundColor={backgroundColor}
                    setBackgroundColor={setBackgroundColor}
                />
            </div>
        )
    );
};

export default ChatBox;
