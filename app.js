import express from 'express';
import dotenv from 'dotenv';
import http from 'node:http';
import { Server } from 'socket.io';

dotenv.config();
const app = express();
const PORT = process.env.PORT ?? 3000;

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
    cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
    credentials: true
    }
});

io.on('connection', (socket) => {
    console.log('a user connected');
    socket.on('message', ({ to, message }) => {
        const targetSocket = io.sockets.sockets.get(to); 
        if (targetSocket) {
            targetSocket.emit('message', {
                from: socket.id,
                message
            });
        }
    });
});

httpServer.listen(PORT, () => {
    console.log(`Microservice Chat is running at http://localhost:${PORT}`);
});
