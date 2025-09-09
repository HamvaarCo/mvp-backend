import sqlite3 from "sqlite3";
import { open } from "sqlite";

export default async function handler(req, res) {
  const db = await open({
    filename: "./chat.db",
    driver: sqlite3.Database,
  });

  const messages = await db.all("SELECT * FROM messages");
  res.status(200).json(messages);
}
