import cors from "cors";
import express from "express";
import { createServer } from "http";
import { Server as SocketIOServer } from "socket.io";

import { addMessage, updateSentStatus } from "./messsages.mjs";
import { rooms } from "./rooms.mjs";
import {
  getUser,
  getUserById,
  setUserConnectionStatus,
  setUserTypingStatus,
  toggleUserSelection,
  users,
} from "./users.mjs";

import { updateAllMessagesStatus } from "./messsages.mjs";

var app = express();
var http = createServer(app);
var io = new SocketIOServer(http, {
  cors: {
    origin: "*",
  },
});

const corsOptions = {
  origin: "*",
};

app.use(cors(corsOptions));

app.get("/users", function (_, res) {
  res.json(users);
});

app.get("/rooms", function (_, res) {
  res.json(rooms);
});

app.get("/user", function (_, res) {
  const user = getUser();
  if (user) {
    res.json(user);
  } else {
    res.status(404).json({ message: "No available users" });
  }
});

io.on("connection", function (socket) {
  socket.on("join room", function (userId, roomId) {
    const user = getUserById(userId);
    if (user) {
      const userRoom = user.roomId;
      if (userRoom && userRoom !== roomId) {
        socket.leave(userRoom);
      }
      user.roomId = roomId;
      socket.join(roomId);
    }
    console.log("a user connected to room: " + roomId);
  });

  socket.on("user connected", function (userId) {
    setUserConnectionStatus(userId, true);
    toggleUserSelection(userId, true);
    io.emit("connected users", users);
  });

  socket.on("user disconnected", function (userId) {
    toggleUserSelection(userId, false);
    setUserConnectionStatus(userId, false);
    io.emit("connected users", users);
  });

  socket.on("user typing", function (user, roomId) {
    setUserTypingStatus(user.id, true);
    io.to(roomId).emit("user typing", users);
  });

  socket.on("user stop typing", function (user, roomId) {
    setUserTypingStatus(user.id, false);
    io.to(roomId).emit("user typing", users);
  });

  socket.on("chat message", function (msg, roomId) {
    const room = rooms.find((r) => r.id === roomId);
    const messages = room ? room.messages : [];
    addMessage(messages, msg);
    updateSentStatus(messages, msg.id, true);

    io.emit("chat message", msg, roomId);
  });

  socket.on("received message", function () {
    console.log("All messages marked as received");
    rooms.forEach((room) => {
      const messages = room.messages;
      updateAllMessagesStatus(messages, "received", true);
      io.emit("room updated", room);
    });
    rooms.forEach((room) => {
      console.log("Room ID:", room.id, "Messages:", room.messages);
    });
  });

  socket.on("read message", function (roomId) {
    console.log("Messages read in room:", roomId);
    const room = rooms.find((r) => r.id === roomId);
    const messages = room ? room.messages : [];
    updateAllMessagesStatus(messages, "read", true);
    io.emit("room updated", room);
  });

  socket.on("disconnect", function () {
    console.log("user disconnected");
  });
});

http.listen(3000, function () {
  console.log("listening on *:3000");
});
