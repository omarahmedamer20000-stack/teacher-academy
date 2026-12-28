
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'ضع_رابط_المشروع_هنا';
const SUPABASE_PUBLISHABLE_KEY = 'ضع_المفتاح_العام_هنا';

window.supabaseClient = createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
