import { supabase } from './supabaseClient.js'

const listEl = document.getElementById('messages')
const form = document.getElementById('msg-form')
const senderInput = document.getElementById('sender')
const textInput = document.getElementById('text')

// تابع واکشی
async function fetchMessages() {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error(error)
    return
  }

  listEl.innerHTML = data
    .map(m => `<li><strong>${m.sender}:</strong> ${m.text}</li>`)
    .join('')
}

// اجرا در بارگذاری صفحه
document.addEventListener('DOMContentLoaded', fetchMessages)

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST requests allowed" });
  }

  try {
    const { message } = req.body;

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an ISTDP therapist in Persian." },
          { role: "user", content: message },
        ],
      }),
    });

    const data = await response.json();

    return res
      .status(200)
      .json({ reply: data.choices[0].message.content || "خطا در پاسخ" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "خطای سرور" });
  }
}
form.addEventListener('submit', async e => {
  e.preventDefault()

  const sender = senderInput.value.trim()
  const text = textInput.value.trim()
  if (!sender || !text) return

  const { error } = await supabase
    .from('messages')
    .insert([{ sender, text }])

  if (error) {
    console.error(error)
    return
  }

  senderInput.value = ''
  textInput.value = ''
  fetchMessages()
})

