import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice.js";
import chatReducer from "./chatSlice.js";
import uiReducer from "./uiSlice.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    chat: chatReducer,
    ui: uiReducer
  }
});
