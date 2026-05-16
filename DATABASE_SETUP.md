# 🗄️ Database Setup Instructions

## Quick Start

1. **Go to Supabase Dashboard**: https://app.supabase.com
2. **Select your project**: "connect" or the project with URL `https://gvkvhnedfvvbuuuvuekn.supabase.co`
3. **Open SQL Editor**: Left sidebar → "SQL Editor"
4. **Create new query**: Click "New query"
5. **Copy and paste** the entire content from: `SUPABASE_SCHEMA_SETUP.sql`
6. **Click "Run"** (top right)
7. **Wait** for it to complete (should show "Success" in green)

## What Gets Created

✅ **Tables:**
- `profiles` - User accounts with status
- `servers` - Discord-like servers
- `channels` - Text/voice channels
- `messages` - Chat messages
- `server_members` - User roles in servers
- `roles` - Custom roles with permissions
- `direct_messages` - DM conversations

✅ **Security:**
- Row Level Security (RLS) enabled on all tables
- Automatic user profile creation on signup
- Message visibility restricted to channel members

✅ **Performance:**
- Indexes on all foreign keys
- Indexes on timestamps for sorting

## Verification

After running the SQL, verify in Supabase:

1. **Check Tables**: Database → Tables (should see 7 tables)
2. **Check Policies**: Table row → Policies (should see RLS policies)
3. **Test Auth**: 
   - Go to Authentication → Providers
   - Enable "Email" provider if not already enabled

## Troubleshooting

**Error: "Already exists"?**
- The schema creates with `IF NOT EXISTS`, so it's safe to run multiple times

**Error: "Relation does not exist"?**
- Try running just the extension part first:
  ```sql
  CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
  ```

**Tables created but policies failed?**
- Re-run just the policies section:
  ```sql
  -- Copy the RLS policies section from SUPABASE_SCHEMA_SETUP.sql
  ```

## Next Steps

✅ Once database is set up:
1. Start the development server: `npm run dev`
2. Go to http://localhost:3000
3. Register a new account
4. Create your first server and channel
5. Start chatting!

## Environment Variables

Your `.env.local` and `.env` files are already configured with:
- Supabase URL
- Publishable key (frontend)
- Anon key (backend)
- Database connection strings

No additional setup needed!

---

**Need help?** Check [SUPABASE_GUIDE.md](./SUPABASE_GUIDE.md) for detailed documentation.
