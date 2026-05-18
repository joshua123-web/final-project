const { createClient } = require('@supabase/supabase-js');
const ws = require('ws');
module.exports = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_ANON_KEY, {
  realtime: { transport: ws }
});