import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../../api/axios.js";
import toast from "react-hot-toast";

const initialState = {
  value: null,
  status: "idle",
  error: null,
};

export const fetchUser = createAsyncThunk("user/fetchUser", async () => {
  try {
    const { data } = await api.get("/api/user/data");
    return data.success ? data.data : null;
  } catch (error) {
    console.error("Error fetching user:", error);
    return null;
  }
});
export const updateUser = createAsyncThunk(
  "user/updateUser",
  async (userData) => {
    const { data } = await api.post("/api/user/update", userData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (data.success) {
      toast.success(data.message);
      return data.user;
    } else {
      toast.error(data.message);
      return null;
    }
  },
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.value = action.payload;
        state.status = "succeeded";
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.value = null;
        state.status = "failed";
        state.error = action.error?.message;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        if (action.payload) {
          state.value = action.payload;
        }
      });
  },
});

export default userSlice.reducer;
