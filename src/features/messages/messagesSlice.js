import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../api/axios";

const initialState = {
  messages: [],
  unreadCount: {},
};

export const fetchMessages = createAsyncThunk("messages/fetchMessages", async (userId) => {
  const { data } = await api.post("/api/message/get", { to_user_id: userId });
  return data.success ? data : null;
});

export const fetchUnreadCount = createAsyncThunk("messages/fetchUnreadCount", async () => {
  const { data } = await api.get("/api/message/unread/count");
  return data.success ? data.unreadCount : {};
});

const messagesSlice = createSlice({
  name: "messages",
  initialState,
  reducers: {
    setMessages: (state, action) => {
      state.messages = action.payload;
    },
    addMessage: (state, action) => {
      state.messages = [...state.messages, action.payload];
    },
    removeMessage: (state, action) => {
      state.messages = state.messages.filter((msg) => msg._id !== action.payload);
    },
    resetMessages: (state) => {
      state.messages = [];
    },
    updateUnreadCount: (state, action) => {
      const { userId, count } = action.payload;
      state.unreadCount[userId] = (state.unreadCount[userId] || 0) + count;
    },
    clearUnreadCount: (state, action) => {
      const userId = action.payload;
      delete state.unreadCount[userId];
    },
    setUnreadCount: (state, action) => {
      const { userId, count } = action.payload;
      state.unreadCount[userId] = count;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchMessages.fulfilled, (state, action) => {
      if (action.payload) {
        state.messages = action.payload.messages;
      }
    });
    builder.addCase(fetchUnreadCount.fulfilled, (state, action) => {
      state.unreadCount = action.payload;
    });
  },
});

export const {
  setMessages,
  addMessage,
  removeMessage,
  resetMessages,
  updateUnreadCount,
  clearUnreadCount,
  setUnreadCount,
} = messagesSlice.actions;

export default messagesSlice.reducer;
