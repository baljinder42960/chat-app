import { createSlice } from "@reduxjs/toolkit";

const savedTheme = localStorage.getItem("chat-theme") || "light";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    theme: savedTheme,
    sidebarOpen: false
  },
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("chat-theme", state.theme);
    },
    setSidebarOpen(state, action) {
      state.sidebarOpen = action.payload;
    }
  }
});

export const { toggleTheme, setSidebarOpen } = uiSlice.actions;
export default uiSlice.reducer;
