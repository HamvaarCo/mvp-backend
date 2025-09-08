export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  try {
    const { role, text } = req.body;

    // آدرس وب‌اپ Google Apps Script که ساختی
    const scriptURL = process.env.https://script.google.com/macros/s/AKfycbzpy15txKaC1--Xtu07oqUqzO1Zi8EQF2tkQTkSOZ5qDs3uNLRGI_pwY9QkLzVa3kRG/exec;

    // ارسال داده به Google Sheets
    const response = await fetch(scriptURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, text }),
    });

    if (!response.ok) {
      throw new Error(`Google Script error: ${response.status}`);
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("خطا در ذخیره پیام:", err);
    return res.status(500).json({ error: "خطا در ذخیره پیام" });
  }
}
