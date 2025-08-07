function askChopper() {
  const name = document.getElementById("nameInput").value.trim();
  const statement = document.getElementById("statementInput").value.trim();
  const chatLog = document.getElementById("chatLog");

  if (!name || !statement) {
    addBotMessage("Dr. Chopper says: Fill both boxes first!");
    return;
  }

  addUserMessage(`${name}: "${statement}"`);

  // Dr. Chopper is typing...
  const typingMsg = document.createElement("div");
  typingMsg.className = "bot-msg";
  typingMsg.innerText = "Dr. Chopper is thinking...";
  chatLog.appendChild(typingMsg);
  chatLog.scrollTop = chatLog.scrollHeight;

  const audio = new Audio("https://www.soundjay.com/button/beep-07.wav");

  setTimeout(() => {
    typingMsg.remove();

    let message, color;

    if (name.toLowerCase().includes("kas")) {
      message = `🧢💀 ${name} is capping HARD! (Dr. Chopper's sure about this one)`;
      color = "red";
    } else {
      const isTrue = Math.random() > 0.5;

      if (isTrue) {
        message = `✅🔥 ${name} is spitting facts!`;
        color = "green";
      } else {
        message = `🧢💀 ${name} is capping hard!`;
        color = "red";
      }
    }

    addBotMessage(message, color);
    audio.play();
    chatLog.scrollTop = chatLog.scrollHeight;
  }, 1000);
}

// Add user's input to chat
function addUserMessage(text) {
  const msg = document.createElement("div");
  msg.className = "user-msg";
  msg.innerText = text;
  document.getElementById("chatLog").appendChild(msg);
}

// Add Chopper's response to chat
function addBotMessage(text, color = "black") {
  const msg = document.createElement("div");
  msg.className = "bot-msg";
  msg.innerText = text;
  msg.style.color = color;
  document.getElementById("chatLog").appendChild(msg);
}

document.addEventListener("keydown", function (event) {
  const name = document.getElementById("nameInput").value.trim();
  const statement = document.getElementById("statementInput").value.trim();

  if (event.key === "Enter" && name && statement) {
    askChopper();
  }
});

window.onload = function () {
  document.getElementById("nameInput").focus();
};
document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
