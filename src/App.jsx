import React, { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Login from "./pages/Login";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import ChatBox from "./pages/ChatBox";
import Connections from "./pages/Connections";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";
import Support from "./pages/Support";
import { useUser, useAuth } from "@clerk/clerk-react";
import Layout from "./pages/Layout";
import Loading from "./components/Loading";
import toast, { Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { fetchUser } from "./features/user/userSlice";
import { fetchConnections } from "./features/connections/connectionsSlice";
import { addMessage } from "./features/messages/messagesSlice";
import Notification from "./components/Notification";

const App = () => {
    const { user, isLoaded } = useUser();
    const { getToken } = useAuth();
    const { pathname } = useLocation();
    const pathnameRef = useRef(pathname);

    const dispatch = useDispatch();

    useEffect(() => {
        const loadUser = async () => {
            if (!isLoaded) return;
            if (user) {
                try {
                    const token = await getToken();
                    dispatch(fetchUser(token));
                    dispatch(fetchConnections(token));
                } catch (error) {
                    console.error("Failed to load current user:", error);
                }
            }
        };
        loadUser();
    }, [user, isLoaded, getToken, dispatch]);

    useEffect(() => {
        pathnameRef.current = pathname;
    }, [pathname]);

    useEffect(() => {
        if (user) {
            // Re-enabled
            // console.log('Creating EventSource for user:', user.id);
            const eventSource = new EventSource(
                import.meta.env.VITE_BASEURL + "/api/message/" + user.id,
            );

            eventSource.onmessage = (event) => {
                try {
                    // console.log('Received message:', event.data);
                    const data = JSON.parse(event.data);

                    // Skip connection messages
                    if (data.type === "connected") {
                        // console.log('Connected to server');
                        return;
                    }

                    const message = data;

                    // Only process if message is not from current user
                    if (
                        message.from_user_id &&
                        message.from_user_id._id !== user.id
                    ) {
                        // console.log('Processing message from other user');
                        if (
                            pathnameRef.current ===
                            "/messages/" + message.from_user_id._id
                        ) {
                            // console.log('Adding to chat');
                            dispatch(addMessage(message));
                        } else {
                            // console.log('Showing notification');
                            toast.custom(
                                (t) => <Notification t={t} message={message} />,
                                { position: "bottom-right" },
                            );
                        }
                    } else {
                        console.log("Ignoring own message or invalid message");
                    }
                } catch (error) {
                    console.error("Error parsing message:", error);
                }
            };

            eventSource.onerror = (error) => {
                console.error("EventSource error:", error);
                eventSource.close();
            };

            return () => {
                // console.log('Closing EventSource');
                eventSource.close();
            };
        }
    }, [user, dispatch]);
    return (
        <div>
            <Toaster></Toaster>
            <Routes>
                <Route
                    path="/"
                    element={
                        !isLoaded ? <Loading /> : !user ? <Login /> : <Layout />
                    }
                >
                    <Route index element={<Feed />} />
                    <Route path="messages" element={<Messages />} />
                    <Route path="messages/:userId" element={<ChatBox />} />
                    <Route path="connections" element={<Connections />} />
                    <Route path="discover" element={<Discover />} />
                    <Route path="profile" element={<Profile />} />
                    <Route path="profile/:profileId" element={<Profile />} />
                    <Route path="create-post" element={<CreatePost />} />
                    <Route path="support" element={<Support />} />
                </Route>
            </Routes>
        </div>
    );
};

export default App;
