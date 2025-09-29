import express from "express";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";

import { connectDB } from "./config/db";

import {
  authResetRoute,
  authRoute,
  companyRoute,
  connectRoute,
  profileRoute,
  roleRoute,
  searchRoute,
  usersRoute,
  jobRoute,
  chatRoute,
  FollowRoute,
  NetworkUpdateRoute,
  GroupRoute,
} from "./routes";

import { authMiddleware } from "./middlewares/auth.middleware";
import { errorHandler } from "./middlewares/error.middleware";
import { chatSocket } from "./socket/chat.socket";
import mongoose from "mongoose";

const app = express();
const PORT = process.env.PORT || 3000;

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"], credentials: true },
});
app.set("io", io);



// Connect Database
connectDB();



// Middlewares
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5000","http://localhost:4173"],
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root
app.get("/", async (_req, res) => {
  res.send("Hai there, API is running...");
});

// Routes
app.use("/api/auth", authRoute);

app.use("/api/companies", companyRoute);

app.use("/api/profile", profileRoute);

// Only for development purpose
app.use("/api/user", usersRoute);

app.use(authMiddleware);

app.use("/api/reset", authResetRoute);

app.use("/api/role", roleRoute);

app.use("/api/connect", connectRoute);

app.use("/api/search", searchRoute);

app.use("/api/jobs", jobRoute);

app.use("/api/chats", chatRoute);

app.use("/api/follow",FollowRoute)
// Network Updates routes (accessible without authentication for testing)
app.use('/api/network-updates', NetworkUpdateRoute)
// Groups routes (accessible without authentication for testing)
app.use('/api/groups', GroupRoute)



// Error handler
app.use(errorHandler);

// Start server
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  chatSocket(io);
});
