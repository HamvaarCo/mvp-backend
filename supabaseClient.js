import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://djysmbhyrkbpqdyzrmsa.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRqeXNtYmh5cmticHFkeXpybXNhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1NzE2OTYsImV4cCI6MjA3MzE0NzY5Nn0.qgllSwJoPApCB8BwBydGQqwT3pJscHwHkOWo4G71c-U'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
