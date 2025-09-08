import React, { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "سلام! من اینجام تا با هم گفت‌وگو کنیم. هر چی دلت خواست بگو." }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // ارسال پیام کاربر
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // ۱. ذخیره پیام کاربر در Google Sheets
      await fetch("/api/saveMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userMessage),
      });

      // ۲. گرفتن پاسخ از بک‌اند (اینجا می‌تونی وصلش کنی به OpenAI یا هر چیزی)
      const reply = { role: "assistant", text: "این یه پاسخ نمونه است 😊" };

      setMessages(prev => [...prev, reply]);

      // ۳. ذخیره پیام دستیار در Google Sheets
      await fetch("/api/saveMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(reply),
      });
    } catch (err) {
      console.error("خطا در ذخیره پیام:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 via-pink-300 to-orange-200 p-4">
      <div className="w-full max-w-2xl bg-white/30 backdrop-blur-md rounded-2xl shadow-lg flex flex-col h-[90vh] p-4">
        {/* عنوان بالای صفحه */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          🧠 چت تراپیست (MVP)
        </h1>

        {/* بخش نمایش پیام‌ها */}
        <div className="flex-1 overflow-y-auto space-y-3 p-2">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`p-3 rounded-xl max-w-[75%] shadow ${
                msg.role === "user"
                  ? "bg-blue-500 text-white self-end ml-auto"
                  : "bg-gray-100 text-gray-900 mr-auto"
              }`}
            >
              {msg.text}
            </div>
          ))}
          {loading && (
            <div className="text-gray-500 text-sm animate-pulse">در حال تایپ...</div>
          )}
        </div>

        {/* باکس ورودی */}
        <div className="mt-3 flex">
          <input
            type="text"
            className="flex-1 p-3 rounded-l-xl border border-gray-300 focus:outline-none"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="پیام خودت رو بنویس..."
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 text-white px-5 py-3 rounded-r-xl hover:bg-blue-700 transition"
          >
            ارسال
          </button>
        </div>
      </div>
    </div>
  );
}
