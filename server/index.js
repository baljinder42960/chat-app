import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const PORT = 4000;

const app = express();

app.use(cors({
  origin: "*",
  credentials: true
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend running");
});

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("message:send", (message) => {
    io.emit("message:new", message);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Chat server running on http://localhost:${PORT}`);
});