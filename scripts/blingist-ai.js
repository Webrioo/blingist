// =====================
// BLINGIST Gemini AI
// =====================

// System instructions (personality + store info)
const SYSTEM_INSTRUCTION = `
You are a friendly AI assistant for BLINGIST, an online jewelry store.
Products:
- Earrings: many styles
- Bows: 6 colors (Small/Medium 100 PKR, Large 120 PKR)
- Scrunchies: Small/Medium 70 PKR, Large 80 PKR
Greet customers naturally, answer questions about products,
recommend products, and use emojis. Do NOT design websites or output bullet lists.
`;

// Your Gemini API key here
const GEMINI_API_KEY = "AIzaSyBUtnckompcMI9bRlQZ5wmYZrUZz7DrZmI"; // <-- replace with your key

// Function to send user message to Gemini AI
async function sendToBlingistAI(userMessage) {
  try {
    const response = await fetch("https://api.generativeai.googleapis.com/v1beta2/models/gemini-3-flash-preview:generateMessage", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${GEMINI_API_KEY}`,
      },
      body: JSON.stringify({
        prompt: SYSTEM_INSTRUCTION + "\nUser: " + userMessage + "\nAI:",
        temperature: 0.7,
        maxOutputTokens: 200
      })
    });

    const data = await response.json();

    // Return AI text
    if (data.candidates && data.candidates[0] && data.candidates[0].content) {
      return data.candidates[0].content[0].text;
    } else {
      return "Sorry, I couldn't understand that.";
    }
  } catch (err) {
    console.error(err);
    return "Oops, there was a connection error!";
  }
}

// =====================
// Quick test
// =====================

// Optional: test on load
// sendToBlingistAI("Hi").then(console.log);

// =====================
// BLINGIST Chat UI
// =====================

const chatDiv = document.getElementById("blingist-chat");

// Create chat elements
const messagesDiv = document.createElement("div");
messagesDiv.style.height = "calc(100% - 50px)";
messagesDiv.style.overflowY = "auto";
messagesDiv.style.padding = "5px";
messagesDiv.style.background = "#fff";
messagesDiv.style.border = "1px solid #ccc";
chatDiv.appendChild(messagesDiv);

const inputDiv = document.createElement("div");
inputDiv.style.position = "absolute";
inputDiv.style.bottom = "0";
inputDiv.style.width = "100%";
inputDiv.style.display = "flex";
chatDiv.appendChild(inputDiv);

const inputField = document.createElement("input");
inputField.type = "text";
inputField.placeholder = "Type your message...";
inputField.style.flex = "1";
inputField.style.padding = "5px";
inputDiv.appendChild(inputField);

const sendBtn = document.createElement("button");
sendBtn.textContent = "Send";
sendBtn.style.padding = "5px 10px";
inputDiv.appendChild(sendBtn);

// Function to append messages
function appendMessage(text, sender="AI") {
  const msg = document.createElement("div");
  msg.textContent = (sender==="AI" ? "🤖 " : "🧍 ") + text;
  msg.style.margin = "5px 0";
  messagesDiv.appendChild(msg);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

// Event listener
sendBtn.addEventListener("click", async () => {
  const userMsg = inputField.value.trim();
  if (!userMsg) return;

  appendMessage(userMsg, "User");
  inputField.value = "";

  const aiReply = await sendToBlingistAI(userMsg);
  appendMessage(aiReply, "AI");
});

inputField.addEventListener("keypress", async (e) => {
  if (e.key === "Enter") {
    sendBtn.click();
  }
});


