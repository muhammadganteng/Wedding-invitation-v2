
import { createClient } from '@supabase/supabase-js';

// Menggunakan URL dan Key yang Anda berikan agar aplikasi langsung berjalan
const supabaseUrl = 'https://fgyshqfmmhpjxtpdbuud.supabase.co';
const supabaseKey = 'sb_publishable_cRomJ33DkUWxLzzn2t_EtQ_zGAj2eFh';

// Melakukan pengecekan agar tidak error jika salah satu kosong
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;
