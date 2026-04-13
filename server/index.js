// const { WebSocket } = require("ws");

// clients.add(ws);


// ws.on("message",(message)=>{
//     const text = message.toString();
//     console.log("Recived",text)


//     //Broadcast to all client

//     clients.forEach((client)=>{
//         if(client.readyState === WebSocket.OPEN){
//             client.send(text);
//         }
//     })
// })

// ws.on("close",()=>{
//     console.log("client disconnected");
//     clients.delete(ws)
// })

// console.log("WebSocket server running on ws://localhost:3000");


const { WebSocketServer, WebSocket } = require("ws");

// 1. Create the server instance
const wss = new WebSocketServer({ port: 3000 });

// 2. Initialize the clients set (This fixes your ReferenceError)
const clients = new Set();

// 3. Wrap your logic in the 'connection' event
wss.on("connection", (ws) => {
    console.log("New client connected");
    clients.add(ws);

    ws.on("message", (message) => {
        const text = message.toString();
        console.log("Received:", text);

        // Broadcast to all clients
        clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(text);
            }
        });
    });

    ws.on("close", () => {
        console.log("Client disconnected");
        clients.delete(ws);
    });

    ws.on("error", (err) => {
        console.error("WebSocket error:", err);
    });
});

console.log("WebSocket server running on ws://localhost:3000");