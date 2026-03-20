import { createClient } from '@supabase/supabase-js';
import { databaseConfig } from '../config/database.config';

const supabase = createClient(databaseConfig.supabase.url, databaseConfig.supabase.key);

export const getSupabaseConnection = () => {
  return supabase;
};
