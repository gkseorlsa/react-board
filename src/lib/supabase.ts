import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  console.error("❌ Supabase 환경변수를 불러오지 못했습니다. .env 파일 위치와 VITE_ 접두사를 확인하세요.")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)