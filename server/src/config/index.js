// Shared server configuration, database pool, Supabase and runtime settings.
export { assertNotProductionTarget, config, isAllowedOrigin, isRemoteDatabase, supabaseProjectRef } from '../lib/config.js';
export { db, pool } from '../lib/db.js';
export { getSettings } from '../lib/settings.js';
export { getSupabaseAdmin, verifySupabaseAccessToken } from '../lib/supabase.js';
