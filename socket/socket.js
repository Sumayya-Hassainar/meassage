const Message = require("../models/Message");

const socketHandler = (io) => {

    let onlineUsers = [];

    io.on("connection", (socket) => {

        console.log("User Connected:", socket.id);

        socket.on("join", (username) => {

            onlineUsers.push(username);

            io.emit("onlineUsers", onlineUsers);
        });

        socket.on("typing", (username) => {

            socket.broadcast.emit("typing", username);

        });

        socket.on("stopTyping", () => {

            socket.broadcast.emit("stopTyping");

        });

        socket.on("sendMessage", async (data) => {

            const savedMessage = await Message.create({
                username: data.username,
                message: data.message
            });

            io.emit("receiveMessage", savedMessage);

        });

        socket.on("disconnect", () => {

            console.log("Disconnected");

        });

    });

};

module.exports = socketHandler;