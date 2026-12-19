import 'react-native-url-polyfill/auto'
import { createClient } from '@supabase/supabase-js'
import AsyncStorage from '@react-native-async-storage/async-storage'

const supabaseUrl = 'https://qhpjsmbgnumbehhxwdrj.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFocGpzbWJnbnVtYmVoaHh3ZHJqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc2MjI3OTQsImV4cCI6MjExMzE5ODc5NH0.W9B0OZchZvRFab_mxbHqjCJTgaLZqaT2IGJ_qnEYVPg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})