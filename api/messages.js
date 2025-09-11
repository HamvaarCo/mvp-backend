export default function handler(req, res) {
  console.log("✅ handler fired", { method: req.method });
  res.status(200).json({ ok: true, timestamp: Date.now() });
}
