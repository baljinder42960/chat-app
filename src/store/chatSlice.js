import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    roomId: "",
    messages: [],
    participants: [],
    onlineUserIds: [],
    typingUserIds: []
  },
  reducers: {
    setRoomState(state, action) {
      state.roomId = action.payload.roomId;
      state.messages = action.payload.messages || [];
      state.participants = action.payload.participants || [];
      state.onlineUserIds = action.payload.onlineUserIds || [];
    },
    receiveMessage(state, action) {
      state.messages.push(action.payload);
    },
    setParticipants(state, action) {
      state.participants = action.payload;
    },
    setOnlineUsers(state, action) {
      state.onlineUserIds = action.payload;
    },
    setTypingUsers(state, action) {
      state.typingUserIds = action.payload;
    },
    clearRoom(state) {
      state.roomId = "";
      state.messages = [];
      state.participants = [];
      state.onlineUserIds = [];
      state.typingUserIds = [];
    }
  }
});

export const {
  setRoomState,
  receiveMessage,
  setParticipants,
  setOnlineUsers,
  setTypingUsers,
  clearRoom
} = chatSlice.actions;
export default chatSlice.reducer;
