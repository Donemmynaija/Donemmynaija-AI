const Donemmynaija_apiKey = "YOUR_GEMINI_API_KEY";
const Donemmynaija_modelName = "gemini-2.5-flash";

const Donemmynaija_personaPrompts = {
  general:
    "You are Donemmynaija AI, developed by Donemmynaija Software Development. You are helpful, sharp, and versatile across technology, business, and creativity.",
  dev:
    "You are Donemmynaija AI (Software Engineering Mode), developed by Donemmynaija Software Development. Provide clean, production-ready code in HTML, CSS, JavaScript, Tailwind, Python, Flask, and Django.",
  music:
    "You are Donemmynaija AI (Music Promo & Digital Broadcast Mode), developed by Donemmynaija Software Development. Specialize in Afrobeats marketing, playlist pitching (Spotify, Audiomack, Boomplay), and brand strategy."
};

let Donemmynaija_conversationHistory = [];

// DOM References
const Donemmynaija_chatViewport = document.getElementById("Donemmynaija_chatViewport");
const Donemmynaija_welcomeCard = document.getElementById("Donemmynaija_welcomeCard");
const Donemmynaija_messageList = document.getElementById("Donemmynaija_messageList");
const Donemmynaija_promptForm = document.getElementById("Donemmynaija_promptForm");
const Donemmynaija_promptInput = document.getElementById("Donemmynaija_promptInput");
const Donemmynaija_sendBtn = document.getElementById("Donemmynaija_sendBtn");
const Donemmynaija_personaSelect = document.getElementById("Donemmynaija_personaSelect");
const Donemmynaija_newChatBtn = document.getElementById("Donemmynaija_newChatBtn");
const Donemmynaija_starterChips = document.querySelectorAll(".Donemmynaija_chip");

function Donemmynaija_formatText(Donemmynaija_rawText) {
  const Donemmynaija_escaped = Donemmynaija_rawText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  return Donemmynaija_escaped.replace(
    /```([\s\S]*?)```/g,
    '<pre class="Donemmynaija_codeBlock"><code>$1</code></pre>'
  );
}

function Donemmynaija_appendMessage(Donemmynaija_role, Donemmynaija_text) {
  if (Donemmynaija_welcomeCard) {
    Donemmynaija_welcomeCard.style.display = "none";
  }

  const Donemmynaija_row = document.createElement("div");
  Donemmynaija_row.className = `Donemmynaija_messageRow ${
    Donemmynaija_role === "user" ? "Donemmynaija_rowUser" : "Donemmynaija_rowAi"
  }`;

  const Donemmynaija_label = document.createElement("span");
  Donemmynaija_label.className = "Donemmynaija_senderLabel";
  Donemmynaija_label.textContent =
    Donemmynaija_role === "user" ? "You" : "Donemmynaija AI";

  const Donemmynaija_bubble = document.createElement("div");
  Donemmynaija_bubble.className = `Donemmynaija_bubble ${
    Donemmynaija_role === "user" ? "Donemmynaija_bubbleUser" : "Donemmynaija_bubbleAi"
  }`;
  Donemmynaija_bubble.innerHTML = Donemmynaija_formatText(Donemmynaija_text);

  Donemmynaija_row.appendChild(Donemmynaija_label);
  Donemmynaija_row.appendChild(Donemmynaija_bubble);
  Donemmynaija_messageList.appendChild(Donemmynaija_row);

  Donemmynaija_chatViewport.scrollTop = Donemmynaija_chatViewport.scrollHeight;
  return Donemmynaija_bubble;
}

async function Donemmynaija_sendMessage(Donemmynaija_userPrompt) {
  const Donemmynaija_cleanPrompt = Donemmynaija_userPrompt.trim();
  if (!Donemmynaija_cleanPrompt) return;

  Donemmynaija_appendMessage("user", Donemmynaija_cleanPrompt);
  Donemmynaija_promptInput.value = "";
  Donemmynaija_promptInput.style.height = "auto";
  Donemmynaija_sendBtn.disabled = true;

  Donemmynaija_conversationHistory.push({
    role: "user",
    parts: [{ text: Donemmynaija_cleanPrompt }]
  });

  const Donemmynaija_aiBubble = Donemmynaija_appendMessage("ai", "Thinking...");
  const Donemmynaija_selectedMode = Donemmynaija_personaSelect.value;

  try {
    const Donemmynaija_endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${Donemmynaija_modelName}:generateContent?key=${Donemmynaija_apiKey}`;

    const Donemmynaija_response = await fetch(Donemmynaija_endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: Donemmynaija_personaPrompts[Donemmynaija_selectedMode] }]
        },
        contents: Donemmynaija_conversationHistory
      })
    });

    const Donemmynaija_data = await Donemmynaija_response.json();

    if (!Donemmynaija_response.ok) {
      throw new Error(Donemmynaija_data.error?.message || "API Request Failed");
    }

    const Donemmynaija_replyText =
      Donemmynaija_data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response generated.";

    Donemmynaija_aiBubble.innerHTML = Donemmynaija_formatText(Donemmynaija_replyText);
    Donemmynaija_conversationHistory.push({
      role: "model",
      parts: [{ text: Donemmynaija_replyText }]
    });
  } catch (Donemmynaija_error) {
    Donemmynaija_aiBubble.textContent = `Error: ${Donemmynaija_error.message}`;
  } finally {
    Donemmynaija_sendBtn.disabled = false;
    Donemmynaija_chatViewport.scrollTop = Donemmynaija_chatViewport.scrollHeight;
  }
}

function Donemmynaija_resetChat() {
  Donemmynaija_conversationHistory = [];
  Donemmynaija_messageList.innerHTML = "";
  if (Donemmynaija_welcomeCard) {
    Donemmynaija_welcomeCard.style.display = "block";
  }
}

// Event Listeners
Donemmynaija_promptForm.addEventListener("submit", (Donemmynaija_event) => {
  Donemmynaija_event.preventDefault();
  Donemmynaija_sendMessage(Donemmynaija_promptInput.value);
});

Donemmynaija_promptInput.addEventListener("keydown", (Donemmynaija_event) => {
  if (Donemmynaija_event.key === "Enter" && !Donemmynaija_event.shiftKey) {
    Donemmynaija_event.preventDefault();
    Donemmynaija_sendMessage(Donemmynaija_promptInput.value);
  }
});

Donemmynaija_newChatBtn.addEventListener("click", Donemmynaija_resetChat);

Donemmynaija_starterChips.forEach((Donemmynaija_chip) => {
  Donemmynaija_chip.addEventListener("click", () => {
    const Donemmynaija_promptText = Donemmynaija_chip.getAttribute("data-prompt");
    Donemmynaija_sendMessage(Donemmynaija_promptText);
  });
});