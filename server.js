// 📌 ابزارهای لازم رو میاریم
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const db = require("./db"); // فایل مدیریت دیتابیس

// 🛠️ ساخت سرور
const app = express();
const PORT = 3001;

// 🧼 آماده‌سازی سرور برای دریافت اطلاعات
app.use(cors()); // اجازه می‌ده فرانت وصل بشه
app.use(bodyParser.json()); // پیام‌ها رو از حالت رمز در میاره

// 📨 مسیر ذخیره پیام جدید
app.post("/messages", (req, res) => {
  const { sender, text } = req.body;

  // بررسی اینکه پیام ناقص نباشه
  if (!sender || !text) {
    return res.status(400).json({ error: "فرستنده یا متن پیام خالیه!" });
  }

  // ذخیره پیام داخل دیتابیس
  db.run(
    `INSERT INTO messages (sender, text, timestamp) VALUES (?, ?, ?)`,
    [sender, text, Date.now()],
    function (err) {
      if (err) {
        console.error("❌ خطا در ذخیره پیام:", err.message);
        return res.status(500).json({ error: "مشکل در دیتابیس" });
      }

      // ارسال پاسخ موفقیت‌آمیز
      res.status(201).json({
        id: this.lastID,
        sender,
        text,
        timestamp: Date.now(),
      });
    }
  );
});

// 📤 مسیر دریافت همه پیام‌ها
app.get("/messages", (req, res) => {
  db.all(`SELECT * FROM messages ORDER BY timestamp ASC`, [], (err, rows) => {
    if (err) {
      console.error("❌ خطا در دریافت پیام‌ها:", err.message);
      return res.status(500).json({ error: "مشکل در دیتابیس" });
    }

    // ارسال لیست پیام‌ها
    res.json(rows);
  });
});

// 🚀 اجرای سرور
app.listen(PORT, () => {
  console.log(`✅ سرور اجرا شد روی http://localhost:${PORT}`);
});
