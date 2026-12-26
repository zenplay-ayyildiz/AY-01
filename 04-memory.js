
const AYMemory = {
  key: "ay01_chat_history_v1",

  load() {
    try {
      const saved = localStorage.getItem(this.key);
      const data = saved ? JSON.parse(saved) : [];
      return Array.isArray(data) ? data : [];
    } catch (error) {
      console.error("AY-01 hafıza okuma hatası:", error);
      return [];
    }
  },

  save(messages) {
    try {
      localStorage.setItem(this.key, JSON.stringify(messages));
      return true;
    } catch (error) {
      console.error("AY-01 hafıza kayıt hatası:", error);
      return false;
    }
  },

  clear() {
    localStorage.removeItem(this.key);
  }
};
