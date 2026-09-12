import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios";

const initialState = {
  connections: [],
  pendingConnections: [],
  sentRequests: [],
  followers: [],
  following: [],
  pendingConnectionsCount: 0,
};

export const fetchConnections = createAsyncThunk("connections/fetchConnections", async () => {
  try {
    const { data } = await api.post("/api/user/connections");
    // console.log("API Response from /api/user/connections:", data);
    // console.log("sentRequests in response:", data.sentRequests);
    // console.log("pendingConnections in response:", data.pendingConnections);
    // console.log("connections in response:", data.connections);
    return data.success ? data : null;
  } catch (error) {
    console.error("Error fetching connections:", error);
    return null;
  }
});

const connectionsSlice = createSlice({
  name: "connections",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchConnections.fulfilled, (state, action) => {
      // console.log("fetchConnections fulfilled, payload:", action.payload);
      if (action.payload) {
        state.connections = action.payload.connections || [];
        state.pendingConnections = action.payload.pendingConnections || [];
        state.sentRequests = action.payload.sentRequests || [];
        state.followers = action.payload.followers || [];
        state.following = action.payload.following || [];
        state.pendingConnectionsCount = (action.payload.pendingConnections || []).length;
        // console.log("Updated state:", {
        //   connections: state.connections,
        //   pendingConnections: state.pendingConnections,
        //   sentRequests: state.sentRequests,
        //   followers: state.followers,
        //   following: state.following,
        // });
      }
    });
  },
});

export default connectionsSlice.reducer;
