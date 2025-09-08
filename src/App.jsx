import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // 👇 اینجا لینک Web App که از Google Apps Script گرفتی رو بذار
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw3_EthCqkHNG6OtcmzZA71yAymdrILTYF4vL3qx9U92Qd3l4CA8NjFLIOLEzYPFfepXA/exec";

  const handleSend = async () => {
    if (!input) return;

    // پیام کاربر
    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    // ذخیره پیام کاربر در Google Sheets
    fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      body: JSON.stringify({ role: "user", content: input }),
      headers: { "Content-Type": "application/json" },
    });

    try {
      // تماس با API لوکال (OpenAI)
      const res = await fetch("http://localhost:5173/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });
      const data = await res.json();

      // پیام AI
      const aiMsg = { role: "assistant", text: data.reply };
      setMessages((prev) => [...prev, aiMsg]);

      // ذخیره پیام AI در Google Sheets
      fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        body: JSON.stringify({ role: "assistant", content: data.reply }),
        headers: { "Content-Type": "application/json" },
      });
    } catch (error) {
      console.error("Error fetching AI response:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-500 flex flex-col items-center justify-center p-6">
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg w-full max-w-md p-6">
        <h2 className="text-white text-2xl mb-4">ISTDP AI Therapist</h2>

        {/* بخش نمایش پیام‌ها */}
        <div className="h-64 overflow-y-auto mb-4 p-2 bg-white/10 rounded-lg space-y-2">
          {messages.map((m, i) => (
            <div
              key={i}
              className={m.role === "user" ? "text-right" : "text-left"}
            >
              <span className="inline-block px-3 py-2 rounded-xl bg-white/30 text-white">
                {m.text}
              </span>
            </div>
          ))}
        </div>

        {/* اینپوت و دکمه ارسال */}
        <div className="flex gap-2">
          <input
            className="flex-1 p-2 rounded-lg text-white bg-white/10 placeholder-white/60"
            placeholder="پیامت رو بنویس..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            className="px-4 bg-white/30 text-white rounded-lg"
            onClick={handleSend}
          >
            ارسال
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
