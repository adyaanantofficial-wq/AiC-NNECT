# Supabase Integration Guide

## Setup Instructions

### 1. Access Your Supabase Project

**Project Details:**
- 🔗 **URL:** https://gvkvhnedfvvbuuuvuekn.supabase.co
- 🔑 **Publishable Key:** `sb_publishable_XzSItVsmF6BXK3Uxm6rKiQ_maO2zIqo`
- 📊 **Anon Key:** Use in frontend (already configured)
- 🔐 **Service Role Key:** Use in backend only (in `.env`)

### 2. Setup Database Schema

**Step 1:** Go to Supabase Dashboard → SQL Editor

**Step 2:** Create a new query and paste the contents from:
```
backend/src/database/schema.sql
```

**Step 3:** Click "Run" to execute all tables and policies

### 3. Enable Authentication

In Supabase Dashboard:

1. **Go to Authentication → Providers**
2. **Enable Email/Password provider**
3. **Email Templates** → Customize if needed
4. **URL Configuration** → Set redirect URLs:
   - Development: `http://localhost:3000`
   - Production: `https://yourdomain.com`

### 4. Configure Environment Variables

**Frontend (`.env.local`):**
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=https://gvkvhnedfvvbuuuvuekn.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_XzSItVsmF6BXK3Uxm6rKiQ_maO2zIqo
```

**Backend (`.env`):**
```
SUPABASE_URL=https://gvkvhnedfvvbuuuvuekn.supabase.co
SUPABASE_ANON_KEY=sb_publishable_XzSItVsmF6BXK3Uxm6rKiQ_maO2zIqo
SUPABASE_SERVICE_KEY=<your-service-role-key>
DATABASE_URL=postgresql://postgres.gvkvhnedfvvbuuuvuekn:[PASSWORD]@aws-1-ap-northeast-1.pooler.supabase.com:6543/postgres?pgbouncer=true
```

## Frontend Integration

### Authentication Store

Location: `frontend/lib/supabase-auth-store.ts`

**Features:**
- Sign up with username/email/password
- Sign in with email/password
- Sign out
- Check user session
- User profile management

**Usage:**
```typescript
import { useSupabaseAuth } from '@/lib/supabase-auth-store';

export function LoginComponent() {
  const { signIn, isLoading, error } = useSupabaseAuth();
  
  const handleLogin = async (email: string, password: string) => {
    await signIn(email, password);
  };
  
  return (
    // Your login UI
  );
}
```

### Supabase Client

**Browser Client:** `frontend/lib/supabase-client.ts`
- Used in client components
- Handles browser-specific authentication

**Server Client:** `frontend/lib/supabase-server.ts`
- Used in server components
- Handles server-side operations

### API Integration

Location: `frontend/lib/api.ts`

**All endpoints now use Supabase:**

```typescript
// Authentication
await api.auth.signUp(email, password, username);
await api.auth.signIn(email, password);
await api.auth.signOut();

// Servers
const servers = await api.servers.list();
const newServer = await api.servers.create({ name, icon });

// Channels
const channels = await api.channels.list(serverId);
const newChannel = await api.channels.create({ name, type, serverId });

// Messages
const messages = await api.messages.list(channelId);
const newMessage = await api.messages.create({ content, channelId });
```

## Backend Integration

### Supabase Client

Location: `backend/src/lib/supabase.ts`

**Features:**
- Database queries
- User management
- Message operations
- Server/channel operations
- Real-time subscriptions

**Example:**
```typescript
import { supabase } from './lib/supabase';

// Get user
const user = await supabase
  .from('profiles')
  .select('*')
  .eq('id', userId)
  .single();

// Create message
const message = await supabase
  .from('messages')
  .insert({ channel_id, author_id, content })
  .select();
```

## Database Schema

### Tables

**1. Profiles (Users)**
```sql
id (UUID) - Primary key
email (TEXT) - Unique
username (VARCHAR) - Unique
avatar (TEXT) - Optional
status (VARCHAR) - online/idle/dnd/offline
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

**2. Servers**
```sql
id (UUID) - Primary key
name (VARCHAR) - Server name
icon (TEXT) - Server icon URL
owner_id (UUID) - References profiles
members (UUID[]) - Array of user IDs
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

**3. Channels**
```sql
id (UUID) - Primary key
name (VARCHAR) - Channel name
type (VARCHAR) - 'text' or 'voice'
server_id (UUID) - References servers
description (TEXT) - Optional
created_at (TIMESTAMP)
updated_at (TIMESTAMP)
```

**4. Messages**
```sql
id (UUID) - Primary key
channel_id (UUID) - References channels
author_id (UUID) - References profiles
content (TEXT) - Message content
edited_at (TIMESTAMP) - When edited
deleted_at (TIMESTAMP) - When deleted
created_at (TIMESTAMP)
```

**5. Server_Members**
```sql
id (UUID) - Primary key
server_id (UUID) - References servers
user_id (UUID) - References profiles
role (VARCHAR) - member/admin/moderator
joined_at (TIMESTAMP)
```

**6. Roles**
```sql
id (UUID) - Primary key
server_id (UUID) - References servers
name (VARCHAR) - Role name
color (VARCHAR) - Hex color
permissions (TEXT[]) - Array of permissions
created_at (TIMESTAMP)
```

**7. Direct_Messages**
```sql
id (UUID) - Primary key
sender_id (UUID) - References profiles
recipient_id (UUID) - References profiles
content (TEXT) - Message content
read_at (TIMESTAMP) - When read
created_at (TIMESTAMP)
```

## Row Level Security (RLS)

All tables have RLS enabled. Policies include:

**Profiles:**
- Public profiles are viewable by everyone
- Users can update their own profile

**Messages:**
- Messages viewable to channel members
- Users can insert/update their own messages

**Direct Messages:**
- Users can view their own DMs
- Users can send DMs

## Real-Time Features

### Subscribe to Messages

```typescript
import { createClient } from '@/lib/supabase-client';

const supabase = createClient();

// Subscribe to new messages in a channel
const subscription = supabase
  .channel(`messages:${channelId}`)
  .on(
    'postgres_changes',
    {
      event: 'INSERT',
      schema: 'public',
      table: 'messages',
      filter: `channel_id=eq.${channelId}`,
    },
    (payload) => {
      console.log('New message:', payload.new);
      // Update your UI
    }
  )
  .subscribe();

// Cleanup
subscription.unsubscribe();
```

### Subscribe to User Presence

```typescript
const channel = supabase.channel('online-users');

channel
  .on('presence', { event: 'sync' }, () => {
    const state = channel.presenceState();
    console.log('Online users:', state);
  })
  .on('presence', { event: 'join' }, ({ key, newPresences }) => {
    console.log(`${key} joined`);
  })
  .on('presence', { event: 'leave' }, ({ key, leftPresences }) => {
    console.log(`${key} left`);
  })
  .subscribe(async (status) => {
    if (status === 'SUBSCRIBED') {
      await channel.track({ user_id: userId, online_at: new Date() });
    }
  });
```

## Socket.io Integration with Supabase

### Backend Server

Location: `backend/src/server.ts`

```typescript
import { initializeSocketHandlers } from './socket/handlers';
import { supabase } from './lib/supabase';

io.on('connection', (socket) => {
  // Authenticate socket connection
  const userId = socket.handshake.auth.userId;

  // Update user status
  await supabase
    .from('profiles')
    .update({ status: 'online' })
    .eq('id', userId);

  // Listen for messages
  socket.on('send-message', async (data) => {
    // Save to Supabase
    const message = await supabase
      .from('messages')
      .insert({
        channel_id: data.channelId,
        author_id: userId,
        content: data.content,
      })
      .select();

    // Broadcast to room
    io.to(data.channelId).emit('receive-message', message[0]);
  });

  socket.on('disconnect', async () => {
    // Update user status
    await supabase
      .from('profiles')
      .update({ status: 'offline' })
      .eq('id', userId);
  });
});
```

## Permissions & Roles

### Available Permissions

```
SEND_MESSAGES
DELETE_MESSAGES
MANAGE_CHANNELS
MANAGE_ROLES
KICK_MEMBERS
BAN_MEMBERS
MUTE_MEMBERS
MANAGE_SERVER
```

### Role Hierarchy

1. **Owner** - Full permissions (inherited from server owner)
2. **Admin** - All permissions
3. **Moderator** - Delete messages, kick members, mute members
4. **Member** - Send messages only

## Security Best Practices

✅ **Do:**
- Use `NEXT_PUBLIC_` prefix only for public keys
- Keep service role key in backend `.env` only
- Enable RLS on all tables
- Use column-level security for sensitive data
- Validate all user input

❌ **Don't:**
- Expose service role key in frontend code
- Disable RLS on production tables
- Trust client-side permissions
- Store passwords in plaintext
- Commit `.env` files to git

## Troubleshooting

### Connection Issues

**Problem:** Cannot connect to Supabase
- Check `.env` variables are correct
- Verify project URL and keys
- Check firewall/network settings

**Problem:** Authentication not working
- Verify email provider is enabled
- Check redirect URLs are configured
- Clear browser cache/cookies

### Database Issues

**Problem:** Tables not created
- Check schema.sql was executed successfully
- Verify you have necessary permissions
- Check SQL errors in editor

**Problem:** RLS blocking queries
- Verify policies are correct
- Check user authentication status
- Use service role for admin operations

## Next Steps

1. ✅ Run `backend/src/database/schema.sql` in Supabase SQL editor
2. ✅ Configure environment variables
3. ✅ Test authentication with login/register pages
4. ✅ Implement message real-time subscriptions
5. ✅ Add presence tracking for online users
6. ✅ Set up email notifications

## Resources

- [Supabase Docs](https://supabase.com/docs)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)
- [Supabase Auth](https://supabase.com/docs/guides/auth)
- [Supabase Realtime](https://supabase.com/docs/guides/realtime)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

**Project:** Connect Platform  
**Supabase Integration:** Complete  
**Status:** Ready for testing
