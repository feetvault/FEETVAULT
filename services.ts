import { Server } from "socket.io";

const io = new Server(4000, { cors: { origin: "*" } });

io.on("connection", (socket) => {
  socket.on("join", (streamId) => socket.join(streamId));
  
  socket.on("message", ({ streamId, msg }) => {
    if (msg.toLowerCase().includes("paypal") || msg.includes("@")) {
      socket.emit("blocked", "No contact info allowed");
      return;
    }
    io.to(streamId).emit("message", { user: socket.id.slice(0,6), msg });
  });
});

console.log("FeetVault Chat Live on :4000");