
const translations = {
  tr: {
    subtitle: "Sınırların ötesinde yapay zekâ.",
    status: "Arayüz hazır · Demo modu",
    research: "Araştırma",
    researchDesc: "Bilgi ve keşif merkezi",
    coding: "Kodlama",
    codingDesc: "Yazılım geliştirme alanı",
    visual: "Görsel analiz",
    visualDesc: "Görselleri inceleme alanı",
    documents: "Belgeler",
    documentsDesc: "Belge çalışma merkezi",
    chatTitle: "AY-01 Sohbet",
    chatSubtitle: "Kişisel demo asistanın",
    clear: "Temizle",
    placeholder: "AY-01'e mesajını yaz...",
    send: "Gönder",
    notice: "Demo sürümü: Yanıtlar örnektir, gerçek yapay zekâ bağlantısı yoktur.",
    welcome: "Merhaba! Ben AY-01. Şu anda demo modundayım. Sana nasıl yardımcı olabilirim?",
    reply: "Mesajını aldım! Şu anda demo sürümündeyim. Gerçek yapay zekâ bağlantısı henüz eklenmedi.",
    confirm: "Sohbet geçmişini silmek istiyor musun?",
    empty: "Önceki sohbet bulunamadı."
  },
  en: {
    subtitle: "Artificial intelligence beyond limits.",
    status: "Interface ready · Demo mode",
    research: "Research",
    researchDesc: "Knowledge and discovery center",
    coding: "Coding",
    codingDesc: "Software development area",
    visual: "Image analysis",
    visualDesc: "Image inspection area",
    documents: "Documents",
    documentsDesc: "Document workspace",
    chatTitle: "AY-01 Chat",
    chatSubtitle: "Your personal demo assistant",
    clear: "Clear",
    placeholder: "Write a message to AY-01...",
    send: "Send",
    notice: "Demo version: Replies are examples; no real AI connection.",
    welcome: "Hello! I am AY-01. I am currently in demo mode. How can I help you?",
    reply: "I received your message! I am currently a demo version. A real AI connection has not been added yet.",
    confirm: "Do you want to delete the chat history?",
    empty: "No previous chat found."
  }
};

let language = localStorage.getItem("ay_language") || "tr";
let history = AYMemory.load();

const $ = id => document.getElementById(id);

function addMessage(role, text) {
  const message = { role, text, time: Date.now() };
  history.push(message);
  AYMemory.save(history);
  renderMessage(message);
}

function renderMessage(message) {
  const bubble = document.createElement("div");
  bubble.className = "msg " + (message.role === "user" ? "user" : "ai");
  bubble.textContent = message.text;
  $("messages").appendChild(bubble);
  $("messages").scrollTop = $("messages").scrollHeight;
}

function renderHistory() {
  $("messages").replaceChildren();

  if (history.length === 0) {
    renderMessage({
      role: "ai",
      text: translations[language].welcome
    });
    return;
  }

  history.forEach(renderMessage);
}

function sendMessage(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  addMessage("user", cleanText);
  $("userInput").value = "";

  setTimeout(() => {
    addMessage("ai", translations[language].reply);
  }, 350);
}

$("chatForm").addEventListener("submit", event => {
  event.preventDefault();
  sendMessage($("userInput").value);
});

$("clearBtn").addEventListener("click", () => {
  if (!confirm(translations[language].confirm)) return;

  history = [];
  AYMemory.clear();
  renderHistory();
});

function changeLanguage() {
  language = $("language").value;
  localStorage.setItem("ay_language", language);
  updateLanguage();
  renderHistory();
}

function updateLanguage() {
  const t = translations[language];

  $("subtitle").textContent = t.subtitle;
  $("statusText").textContent = t.status;
  $("research").textContent = t.research;
  $("researchDesc").textContent = t.researchDesc;
  $("coding").textContent = t.coding;
  $("codingDesc").textContent = t.codingDesc;
  $("visual").textContent = t.visual;
  $("visualDesc").textContent = t.visualDesc;
  $("documents").textContent = t.documents;
  $("documentsDesc").textContent = t.documentsDesc;
  $("chatTitle").textContent = t.chatTitle;
  $("chatSubtitle").textContent = t.chatSubtitle;
  $("clearBtn").textContent = t.clear;
  $("userInput").placeholder = t.placeholder;
  $("sendBtn").textContent = t.send;
  $("notice").textContent = t.notice;
}

$("language").value = language;
updateLanguage();
$("language").addEventListener("change", changeLanguage);
renderHistory();
