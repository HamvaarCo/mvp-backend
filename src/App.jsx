import { useState } from "react";

function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "سلام! من اینجام تا باهات گفتگو کنم. چه چیزی ذهن‌تو مشغول کرده؟" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const newMessage = { role: "user", content: input };
    const updatedMessages = [...messages, newMessage];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
    } catch (err) {
      console.error("خطا:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 p-4">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-lg w-full max-w-2xl p-6 flex flex-col h-[80vh]">
        <h1 className="text-2xl font-bold text-white mb-4 text-center">🧠 چت درمانگر (MVP)</h1>
        <div className="flex-1 overflow-y-auto space-y-4 mb-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-2xl max-w-[75%] ${
                msg.role === "user"
                  ? "bg-blue-500 text-white ml-auto"
                  : "bg-gray-200 text-gray-900"
              }`}
            >
              {msg.content}
            </div>
          ))}
          {loading && <p className="text-white">در حال تایپ...</p>}
        </div>
        <div className="flex">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 p-3 rounded-l-2xl outline-none"
            placeholder="پیامت رو بنویس..."
          />
          <button
            onClick={sendMessage}
            className="bg-blue-600 text-white px-6 rounded-r-2xl"
          >
            ارسال
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
