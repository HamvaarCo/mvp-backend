import React, { useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "سلام 👋 من هوش مصنوعی تراپیست هستم، چه کمکی می‌تونم بکنم؟" },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const newMessage = { sender: "user", text: input };
    setMessages([...messages, newMessage]);
    setInput("");
    setLoading(true);

    try {
      // 👇 اینجا بعداً می‌تونی به API وصل کنی
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();
      const botReply = data.reply || "مشکلی پیش اومد!";

      setMessages((prev) => [...prev, { sender: "bot", text: botReply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "❌ خطا در اتصال به سرور" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen w-full bg-gradient-to-br from-indigo-900 via-purple-900 to-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl h-[90vh] flex flex-col backdrop-blur-2xl bg-white/10 rounded-2xl shadow-2xl border border-white/20 overflow-hidden"
      >
        {/* هدر */}
        <div className="p-4 text-center text-white font-bold text-lg border-b border-white/20">
          💬 AI Therapist
        </div>

        {/* بخش پیام‌ها */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white ml-auto shadow-lg"
                  : "bg-white/20 text-white backdrop-blur-lg border border-white/10"
              }`}
            >
              {msg.text}
            </motion.div>
          ))}

          {loading && (
            <div className="text-white/70 text-sm animate-pulse">...</div>
          )}
        </div>

        {/* ورودی */}
        <div className="p-4 border-t border-white/20 flex space-x-2">
          <input
            className="flex-1 px-4 py-2 rounded-xl bg-white/20 text-white placeholder-white/50 backdrop-blur-lg border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="پیام خود را بنویسید..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold shadow-lg hover:opacity-90 transition"
          >
            ارسال
          </button>
        </div>
      </motion.div>
    </div>
  );
}
