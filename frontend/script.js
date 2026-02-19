function askQuestion(question) {
  document.getElementById('user-input').value = question;
  sendMessage();
  const suggestions = document.querySelector('.suggestions');
  if (suggestions) suggestions.style.display = 'none';
}

const chatBox = document.getElementById("chat-box");
const input = document.getElementById("user-input");

function addMessage(text, cls) {
  const div = document.createElement("div");
  div.className = "message " + cls;
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

async function sendMessage() {
  const message = input.value.trim();
  if (!message) return;

  addMessage(message, "user");
  input.value = "";

  try {
    const res = await fetch("http://localhost:5000/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message })
    });

    const data = await res.json();
    const reply = Array.isArray(data.reply) ? data.reply.map(o => Object.values(o).join(" - ")).join("\n") : data.reply;
    addMessage(reply, "bot");
  } catch {
    addMessage("❌ Server error. Please check if the server is running.", "bot");
  }
}

input.addEventListener("keydown", e => {
  if (e.key === "Enter") sendMessage();
});
