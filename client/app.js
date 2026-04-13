const socket = new WebSocket("ws://localhost:3000");

const chat = document.getElementById("chat");

socket.onopen = () => {
  console.log("Connected to server");
};

socket.onmessage = (event) => {
  const li = document.createElement("li");
  li.textContent = event.data;
  chat.appendChild(li);
};

function sendMessage() {
  const input = document.getElementById("msg");
  socket.send(input.value);
  input.value = "";
}