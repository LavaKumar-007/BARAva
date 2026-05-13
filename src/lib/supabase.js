import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://avsrfgfasuedypwkvfsf.supabase.co"

const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImF2c3JmZ2Zhc3VlZHlwd2t2ZnNmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzg2MzQ0NDUsImV4cCI6MjA5NDIxMDQ0NX0.xwQgikD1yGsCP0W42jFepBoR9u51QIUZThLBrgNcVVg"
export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
)