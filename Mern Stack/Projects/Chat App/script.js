//api:-AIzaSyB1bCKP-YSAUDJOfvPDSFASIhxpk-99Zps
//URL:curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent" \
const GEMINI_API_KEY = "AIzaSyB1bCKP-YSAUDJOfvPDSFASIhxpk-99Zps";
document.addEventListener("DOMContentLoaded", () => {
  const chatForm = document.getElementById("chatForm");
  const userInput = document.getElementById("userInput");
  const chatMessage = document.getElementById("chatMessages");
  chatForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const message = userInput.value.trim();
    if (!message) return;
    chatMessage.innerHTML += `<div class="chat-messages" id="chatMessages">
            <div class="message">
              <div class="avatar">You</div>
              <div class="message-content">${message}</div>
            </div>
          </div>`;
    userInput.value = "";
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [{ text: message }],
              },
            ],
          }),
        }
      );
      const data = await response.json();
      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response from AI";
      chatMessage.innerHTML += `<div class="chat-messages" id="chatMessages">
            <div class="message">
              <div class="avatar">Ai</div>
              <div class="message-content">${aiText}</div>
            </div>
          </div>`;
      chatMessage.scrollTop = chatBox.scrollHeight;
    } catch (error) {
      chatMessage.innerHTML += `<div id="error">${error}</div>`;
    }
  });
});
