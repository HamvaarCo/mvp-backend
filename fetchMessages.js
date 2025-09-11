import { supabase } from './supabaseClient.js'

async function getMessages() {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('Error fetching messages:', error)
    return
  }
  console.log('Messages:', data)
}

getMessages()
