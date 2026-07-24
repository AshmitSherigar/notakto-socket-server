import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
    cors: {
        origin: "*",
    },
});

const PORT = process.env.PORT ?? 3000;

io.on("connection", (socket) => {
    console.log(`Connected: ${socket.id}`);

    socket.on("disconnect", () => {
        console.log(`Disconnected: ${socket.id}`);
    });
});

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});