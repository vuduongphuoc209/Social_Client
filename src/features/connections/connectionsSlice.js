import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

const initialState = {
  connections: [],
  pendingConnections: [],
  followers: [],
  following: [],
};

export const fetchConnections = createAsyncThunk(
  "connections/fetchConnections",
  async () => {
    try {
      const { data } = await api.post("/api/user/connections");
      return data.success ? data : null;
    } catch (error) {
      console.error("Error fetching connections:", error);
      return null;
    }
  },
);

const connectionsSlice = createSlice({
  name: "connections",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchConnections.fulfilled, (state, action) => {
      if (action.payload) {
        state.connections = action.payload.connections || [];
        state.pendingConnections = action.payload.pendingConnections || [];
        state.followers = action.payload.followers || [];
        state.following = action.payload.following || [];
      }
    });
  },
});

export default connectionsSlice.reducer;
