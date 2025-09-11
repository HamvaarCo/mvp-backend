import fs from "fs";
import sqlite3 from "sqlite3";
import { open } from "sqlite";

export default async function handler(req, res) {
  try {
    // لاگ اطلاعات محیط
    console.log("CWD:", process.cwd());
    console.log("Files in project root:", fs.readdirSync("."));

    // باز کردن دیتابیس
    const db = await open({
      filename: "./chat.db",
      driver: sqlite3.Database,
    });

    if (req.method === "GET") {
      const messages = await db.all("SELECT * FROM messages");
      return res.status(200).json(messages);
    }

    if (req.method === "POST") {
      const { sender, text } = req.body;
      await db.run(
        "INSERT INTO messages (sender, text) VALUES (?, ?)",
        [sender, text]
      );
      return res.status(201).json({ success: true });
    }

    res.setHeader("Allow", ["GET", "POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error("🔥 Handler error:", error);
    res
      .status(500)
      .json({ error: error.message, stack: error.stack.split("\n").slice(0,3) });
  }
}
