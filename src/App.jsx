import React, { useState } from "react";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", text: "سلام 👋 من هوش مصنوعی تراپیست هستم، هر چیزی خواستی بگو." },
  ]);
  const [input, setInput] = useState("");

  // ارسال پیام
  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", text: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput("");

    try {
      // 📌 اینجا پیام رو ذخیره می‌کنیم
      await fetch("/api/saveMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newMessage),
      });

      // 📌 درخواست به هوش مصنوعی (الان موقتا تستی نیست، واقعیه)
      const aiResponse = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await aiResponse.json();

      setMessages([...updatedMessages, { role: "assistant", text: data.reply }]);

      // 📌 پاسخ AI رو هم ذخیره می‌کنیم
      await fetch("/api/saveMessage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: "assistant", text: data.reply }),
      });

    } catch (err) {
      console.error("خطا:", err);
      setMessages([
        ...updatedMessages,
        { role: "assistant", text: "متاسفم 😔 مشکلی پیش اومد." },
      ]);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-3 rounded-2xl max-w-lg ${
              msg.role === "user"
                ? "bg-blue-500 text-white self-end ml-auto"
                : "bg-gray-200 text-gray-900 self-start mr-auto"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="p-4 bg-white flex">
        <input
          className="flex-1 border rounded-xl p-2 mr-2"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="پیام خود را بنویسید..."
        />
        <button
          className="bg-purple-500 text-white px-4 py-2 rounded-xl"
          onClick={sendMessage}
        >
          ارسال
        </button>
      </div>
    </div>
  );
}
