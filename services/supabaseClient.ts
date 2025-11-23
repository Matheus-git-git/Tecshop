import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://vfrcfkndykafymuzmmso.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZmcmNma25keWthZnltdXptbXNvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM4ODA2ODIsImV4cCI6MjA3OTQ1NjY4Mn0.MLBWIMApZHvjQ4EwpDiKRvfg0Scok3h9_vt4G7aJnAA";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);


//matheus@#$