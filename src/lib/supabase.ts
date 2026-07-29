import { createClient } from '@supabase/supabase-js';

// User provided publishable key: sb_publishable_LZGuI2ms2efXdFsw-p5_3A_G_gatiUC
const SUPABASE_ANON_KEY =
  (import.meta.env.VITE_SUPABASE_ANON_KEY as string) ||
  'sb_publishable_LZGuI2ms2efXdFsw-p5_3A_G_gatiUC';

const SUPABASE_URL =
  (import.meta.env.VITE_SUPABASE_URL as string) ||
  'https://lzguibms2efxdfsw.supabase.co';

export const isSupabaseConfigured = Boolean(
  SUPABASE_URL && SUPABASE_ANON_KEY && SUPABASE_ANON_KEY.length > 5
);

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
