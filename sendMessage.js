import { supabase } from './supabaseClient.js'

async function sendMessage(sender, text) {
  const { data, error } = await supabase
    .from('messages')
    .insert([{ sender, text }])

  if (error) {
    console.error('Error sending message:', error)
    return
  }
  console.log('Inserted:', data)
}

sendMessage('Alireza', 'سلام دنیا')
