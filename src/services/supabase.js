import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://cgxnyihdtqikczidbzcd.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNneG55aWhkdHFpa2N6aWRiemNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDM3NzUsImV4cCI6MjA3MDY3OTc3NX0.YIhSBA_ysqDhMScHmgsk99m4SXH-pjPZw3tjKADMCp8";

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
