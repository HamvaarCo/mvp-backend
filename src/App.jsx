const handleSend = async () => {
  if (!input) return;

  const userMsg = { role: "user", text: input };
  setMessages((prev) => [...prev, userMsg]);
  setInput("");

  // ذخیره در Sheets (از طریق API)
  await fetch("/api/saveMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userMsg),
  });

  // تماس با AI
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: input }),
  });
  const data = await res.json();
  const aiMsg = { role: "assistant", text: data.reply };
  setMessages((prev) => [...prev, aiMsg]);

  // ذخیره جواب AI هم در Sheets
  await fetch("/api/saveMessage", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(aiMsg),
  });
};
