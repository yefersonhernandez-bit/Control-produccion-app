import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://ovajmqeukyackdolwscd.supabase.co'
const supabaseAnonKey = 'sb_publishable_5NVmhqP73Il1ZeJb8QTGDw_Egvk90_4'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)