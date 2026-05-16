import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Get user by ID
export async function getUserById(userId: string) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) throw error;
  return data;
}

// Get all users in a server
export async function getServerMembers(serverId: string) {
  const { data, error } = await supabase
    .from('server_members')
    .select('*, profiles(*)')
    .eq('server_id', serverId);

  if (error) throw error;
  return data;
}

// Get user's servers
export async function getUserServers(userId: string) {
  const { data, error } = await supabase
    .from('servers')
    .select('*')
    .contains('members', [userId]);

  if (error) throw error;
  return data;
}

// Create a message
export async function createMessage(
  channelId: string,
  authorId: string,
  content: string
) {
  const { data, error } = await supabase
    .from('messages')
    .insert({
      channel_id: channelId,
      author_id: authorId,
      content,
      created_at: new Date(),
    })
    .select();

  if (error) throw error;
  return data[0];
}

// Get channel messages
export async function getChannelMessages(channelId: string, limit = 50) {
  const { data, error } = await supabase
    .from('messages')
    .select('*, profiles(*)')
    .eq('channel_id', channelId)
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) throw error;
  return data;
}

// Update user status
export async function updateUserStatus(userId: string, status: string) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ status })
    .eq('id', userId)
    .select();

  if (error) throw error;
  return data[0];
}
