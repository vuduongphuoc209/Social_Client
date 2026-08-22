import React, { useEffect, useRef, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Auth from "./pages/Auth";
import Feed from "./pages/Feed";
import Messages from "./pages/Messages";
import ChatBox from "./pages/ChatBox";
import Connections from "./pages/Connections";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import CreatePost from "./pages/CreatePost";
import Support from "./pages/Support";
import Layout from "./pages/Layout";
import Loading from "./components/Loading";
import toast, { Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { fetchUser } from "./features/user/userSlice";
import { fetchConnections } from "./features/connections/connectionsSlice";
import { addMessage } from "./features/messages/messagesSlice";
import Notification from "./components/Notification";
import api from "./api/axios";

const App = () => {
  const [user, setUser] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const { pathname } = useLocation();
  const pathnameRef = useRef(pathname);

  const dispatch = useDispatch();

  useEffect(() => {
    const loadUser = async () => {
      const accessToken = localStorage.getItem("accessToken");
      const storedUser = localStorage.getItem("user");

      if (accessToken && storedUser) {
        try {
          setUser(JSON.parse(storedUser));
          // Fetch user data and connections in background
          dispatch(fetchUser()).catch((error) => {
            console.error("Failed to fetch user:", error);
          });
          dispatch(fetchConnections()).catch((error) => {
            console.error("Failed to fetch connections:", error);
          });
        } catch (error) {
          console.error("Failed to load current user:", error);
          localStorage.removeItem("accessToken");
          localStorage.removeItem("user");
        }
      }
      setIsLoaded(true);
    };
    loadUser();
  }, [dispatch]);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    if (user) {
      const eventSource = new EventSource(
        import.meta.env.VITE_BASEURL + "/api/message/" + user._id,
      );

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);

          // Skip connection messages
          if (data.type === "connected") {
            return;
          }

          // Skip color/background update events (handled in ChatBox)
          if (
            data.type === "conversation_color_update" ||
            data.type === "conversation_background_update"
          ) {
            return;
          }

          const message = data;

          // Only process if message is not from current user
          if (message.from_user_id && message.from_user_id._id !== user._id) {
            if (
              pathnameRef.current ===
              "/messages/" + message.from_user_id._id
            ) {
              dispatch(addMessage(message));
            } else {
              toast.custom((t) => <Notification t={t} message={message} />, {
                position: "bottom-right",
              });
            }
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
          element={!isLoaded ? <Loading /> : !user ? <Auth /> : <Layout />}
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
