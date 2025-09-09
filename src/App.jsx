import { useState, useEffect } from "react";
import axios from "axios"; // اضافه‌شده برای ارتباط با بک‌اند

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // گرفتن پیام‌ها از بک‌اند هنگام بارگذاری صفحه
  useEffect(() => {
    axios.get("http://localhost:3001/messages")
      .then((res) => setMessages(res.data))
      .catch((err) => console.error("خطا در گرفتن پیام‌ها:", err));
  }, []);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setInput("");

    try {
      // ارسال پیام کاربر به بک‌اند
      await axios.post("http://localhost:3001/messages", userMsg);

      // شبیه‌سازی پاسخ AI
      const aiMsg = { sender: "ai", text: "پاسخ شبیه‌سازی‌شده از هوش مصنوعی 🤖" };
      await axios.post("http://localhost:3001/messages", aiMsg);

      // گرفتن پیام‌های جدید
      const res = await axios.get("http://localhost:3001/messages");
      setMessages(res.data);
    } catch (error) {
      console.error("خطا در ارسال پیام:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 to-blue-500 flex flex-col items-center justify-center p-6">
      <div className="bg-white/20 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg w-full max-w-md p-6">
        
        <h2 className="text-white text-2xl mb-4 text-center">Hamvaar Terapist</h2>
        
        <div className="h-64 overflow-y-auto mb-4 p-2 bg-white/10 rounded-lg">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`${m.sender === "user" ? "text-right" : "text-left"} mb-3`}
            >
              <span
                className={`inline-block px-3 py-2 rounded-xl ${
                  m.sender === "user"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-800"
                }`}
              >
                {m.text}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            className="flex-1 p-2 rounded-lg text-white bg-white/10 placeholder-white/60 focus:outline-none"
            placeholder="پیامت رو بنویس..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
          />
          <button
            className="px-4 bg-white/30 text-white rounded-lg hover:bg-white/50 transition"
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
