
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://rxvzjwcripgypwsgnelm.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_DuFgKm4iyqKRsg8eN8roEw_VZlNPCN4';

window.supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
