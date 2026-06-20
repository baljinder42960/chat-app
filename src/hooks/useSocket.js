import { useEffect, useMemo } from "react";
import { io } from "socket.io-client";
import { useDispatch, useSelector } from "react-redux";
import {
  receiveMessage,
  setOnlineUsers,
  setParticipants,
  setRoomState,
  setTypingUsers
} from "../store/chatSlice.js";

export function useSocket() {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  const socket = useMemo(() => {
    if (!token) return null;

    return io("http://10.100.10.235:4000", {
      auth: { token },
      transports: ["websocket", "polling"],
      reconnection: true,
      autoConnect: true
    });
  }, [token]);

  useEffect(() => {
    if (!socket) return;

    socket.on("connect", () => {
      console.log("Connected:", socket.id);
    });

    socket.on("connect_error", (err) => {
      console.log("Socket Error:", err.message);
    });

    socket.on("room:state", (payload) => {
      console.log("room state", payload);
      dispatch(setRoomState(payload));
    });

    socket.on("room:participants", (participants) => {
      dispatch(setParticipants(participants));
    });

    socket.on("presence:update", (ids) => {
      console.log("online users", ids);
      dispatch(setOnlineUsers(ids));
    });

    socket.on("typing:update", (ids) => {
      dispatch(setTypingUsers(ids));
    });

    socket.on("message:new", (message) => {
      console.log("new message", message);
      dispatch(receiveMessage(message));
    });

    return () => {
      socket.off("connect");
      socket.off("connect_error");
      socket.off("room:state");
      socket.off("room:participants");
      socket.off("presence:update");
      socket.off("typing:update");
      socket.off("message:new");
      socket.disconnect();
    };
  }, [socket, dispatch]);

  return socket;
}