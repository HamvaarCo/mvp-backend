import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  // آدرس Web App که از Google Apps Script گرفتی
  const SHEETS_API_URL = "https://script.google.com/macros/s/AKfycbyfvd8oU5yCza_VQorjo1tFL7LewVKhWYwPP8TMfiuv2nJ1Z_sou_B2nthKwQYwD78_TQ/exec";

  // ارسال پیام کاربر
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { user: "user1", message: input, sender: "user" };
    setMessages([...messages, userMessage]);
    setInput("");

    // ذخیره پیام کاربر در شیت
    await fetch(SHEETS_API_URL, {
      method: "POST",
      body: JSON.stringify(userMessage),
      headers: { "Content-Type": "application/json" },
    });

    // پاسخ نمونه از AI (اینجا بعداً میشه وصل کرد به ChatGPT)
    const botMessage = { user: "bot", message: "این یک پاسخ نمونه است", sender: "bot" };
    setMessages((prev) => [...prev, botMessage]);

    // ذخیره پیام بات در شیت
    await fetch(SHEETS_API_URL, {
      method: "POST",
      body: JSON.stringify(botMessage),
      headers: { "Content-Type": "application/json" },
    });
  };

  return (
    <div className="h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <h1 className="text-2xl font-bold mb-4">ISTDP Chat MVP</h1>

      <div className="w-full max-w-md bg-white shadow-md rounded-lg p-4 flex flex-col">
        <div className="flex-1 overflow-y-auto mb-4 space-y-2">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`p-2 rounded-lg max-w-[80%] ${
                msg.sender === "user"
                  ? "bg-blue-100 self-end text-right ml-auto"
                  : "bg-gray-200 self-start text-left mr-auto"
              }`}
            >
              {msg.message}
            </div>
          ))}
        </div>

        <div className="flex">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="پیام خود را بنویسید..."
            className="flex-1 border rounded-l-lg p-2"
          />
          <button
            onClick={sendMessage}
            className="bg-blue-500 text-white px-4 rounded-r-lg"
          >
            ارسال
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
