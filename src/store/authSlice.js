import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../utils/api.js";

const savedSession = (() => {
  try {
    return JSON.parse(localStorage.getItem("private-room-session") || "null");
  } catch {
    return null;
  }
})();

export const joinRoom = createAsyncThunk("auth/joinRoom", async (payload) => {
  const data = await api("/api/rooms/join", {
    method: "POST",
    body: JSON.stringify(payload)
  });
  localStorage.setItem("private-room-session", JSON.stringify(data));
  return data;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: savedSession?.user || null,
    token: savedSession?.token || null,
    status: "idle",
    error: null
  },
  reducers: {
    signOut(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
      localStorage.removeItem("private-room-session");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(joinRoom.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(joinRoom.fulfilled, (state, action) => {
        state.status = "authenticated";
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(joinRoom.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message;
      });
  }
});

export const { signOut } = authSlice.actions;
export default authSlice.reducer;
