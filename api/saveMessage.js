export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  try {
    const { role, text } = req.body;

    // لینک Google Script Web App که ساختی و منتشر کردی
    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx5_OeHrgKR--Bs-QC5b87f53zgquyqosYog2i0BM59XSFCPANAnDOY7tPZ_9-jIXky/exec";

    // ارسال داده به گوگل شیتز
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, text }),
    });

    const result = await response.json();

    return res.status(200).json({ success: true, data: result });
  } catch (err) {
    console.error("Error in saveMessage API:", err);
    return res.status(500).json({ error: "Something went wrong" });
  }
}
