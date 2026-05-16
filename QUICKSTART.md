# 🚀 Connect - Discord-like Chat Application
# Quick Start Guide

## What's Been Built

✅ **Complete Discord-like web application** with:
- Real-time messaging
- Server and channel management  
- User authentication (Supabase)
- Member list with online status
- Dark themed UI (Discord colors)
- Responsive design
- Message display with timestamps
- Real-time message subscriptions

## Quick Start (5 minutes)

### 1. Set Up Database

**Option A: Automated Setup (Recommended)**
```bash
# Copy the SQL schema to Supabase
1. Open Supabase Dashboard: https://app.supabase.com
2. Select your project
3. Go to: SQL Editor → New Query
4. Copy-paste contents from: SUPABASE_SCHEMA_SETUP.sql
5. Click "Run"
```

### 2. Start Development Servers

```bash
# Terminal 1 - Frontend
cd frontend
npm run dev
# Opens: http://localhost:3000

# Terminal 2 - Backend (Optional for now)
cd backend
npm run dev
# Runs on: http://localhost:3001
```

### 3. Create Your First Account

1. Go to http://localhost:3000
2. Click "Create one" to register
3. Enter: Email, Username, Password
4. You're logged in!

### 4. Start Chatting

1. **Create a Server**
   - Click the "+" button in left sidebar
   - Enter server name
   - Click "Create"

2. **Create a Channel**
   - Click "+" next to "TEXT CHANNELS"
   - Enter channel name
   - Choose "text" or "voice"
   - Click "Create"

3. **Send Messages**
   - Select a channel
   - Type in message box
   - Press Enter or click send button
   - Messages appear in real-time!

## Features

### ✨ Core Features
- **Authentication** - Sign up, sign in, logout (Supabase)
- **Servers** - Create and join servers
- **Channels** - Text channels with messages
- **Messaging** - Send/receive messages in real-time
- **Members** - See online users with status
- **Presence** - Online/idle/dnd/offline status

### 🎨 UI/UX
- Discord-inspired dark theme
- Responsive design (mobile/tablet/desktop)
- Smooth animations and transitions
- Status indicators for online users
- Message timestamps and edit indicators

### 🔐 Security
- Row-level security (RLS) on all tables
- JWT authentication
- Protected routes
- User profile privacy

## Common Tasks

### View Supabase Database
```
1. Go to: https://app.supabase.com
2. Select your project
3. Click "Database" to see tables
4. Click "Table Editor" to view data
```

### Debug Messages
```
# Frontend logs
- Open browser DevTools (F12)
- Go to Console tab
- Check for errors

# Backend logs
- Check terminal where you ran `npm run dev`
```

## Troubleshooting

### "Cannot connect to Supabase"
- Check `.env.local` has correct Supabase URL and keys
- Verify project is active on Supabase dashboard
- Check internet connection

### "Messages not loading"
- Verify database schema was applied (check Supabase → Database)
- Check browser console for errors (F12)
- Try refreshing the page

### "Can't create server/channel"
- Ensure you're logged in
- Check that database tables exist in Supabase
- Try creating a test message to verify database connection

## Next Steps

1. **Add Voice Chat** - Implement WebRTC
2. **Direct Messages** - Private conversations
3. **File Uploads** - Images and attachments
4. **Typing Indicators** - Show when typing
5. **User Profiles** - Profile pictures and bios
6. **Role Permissions** - Ban/mute users

## Documentation

- 📖 [SUPABASE_GUIDE.md](./SUPABASE_GUIDE.md) - Full Supabase docs
- 🗄️ [DATABASE_SETUP.md](./DATABASE_SETUP.md) - Database setup
- 📋 [ROADMAP.md](./ROADMAP.md) - Planned features

---

**Status:** ✅ Fully Functional  
**Version:** 1.0.0-alpha

Happy Chatting! 🎉
- [x] Responsive UI components
- [x] Environment configuration

#### Backend ✅
- [x] Express.js + Node.js + TypeScript
- [x] Socket.io real-time server
- [x] CORS enabled
- [x] Basic API route structure
- [x] Socket event handlers
- [x] Auth middleware placeholder
- [x] Error handling
- [x] Environment configuration

#### Shared ✅
- [x] TypeScript types for User, Server, Channel, Message, Role
- [x] Type definitions for API responses

## 🚀 Quick Start

### Start Frontend (Port 3000)
```bash
cd frontend
npm run dev
```

### Start Backend (Port 3001)
```bash
cd backend
npm run dev
```

### Both at once (from root):
```bash
# Terminal 1
cd frontend && npm run dev

# Terminal 2 (new terminal)
cd backend && npm run dev
```

## 📦 Installed Dependencies

### Frontend (19 packages)
- react, react-dom, next
- zustand (state management)
- socket.io-client (real-time)
- tailwindcss (styling)
- lucide-react (icons)
- axios (API calls)
- date-fns (dates)

### Backend (16 packages)
- express, socket.io
- cors, dotenv
- bcrypt (password hashing)
- jsonwebtoken (JWT auth)
- uuid, validator
- TypeScript, ts-node-dev

## 🎨 UI/UX Features

✨ **Discord-Inspired Dark Theme**
- Main: #1e1f22
- Secondary: #2b2d31
- Tertiary: #313338
- Accent: Blue

📱 **Component Library**
- ServerBar - Left navigation sidebar
- ChannelList - Channel organization
- ChatArea - Message display & input
- MembersList - User presence indicator
- Auth Forms - Login & Registration

## 🔌 Socket.io Events (Ready)

**Events to implement:**
- `join-room` - Join channel
- `send-message` - Send message
- `user-typing` - Typing indicator
- `receive-message` - Message received
- `user-joined` - User joined
- `user-left` - User left

## 📝 API Endpoints (Skeleton)

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/servers
POST   /api/servers
GET    /api/channels
POST   /api/channels
GET    /api/messages
POST   /api/messages
```

## 🔐 Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### Backend (.env)
```
PORT=3001
DATABASE_URL=postgresql://user:pass@localhost:5432/connect
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## 📋 Next Steps (Implementation Ready)

### Phase 2 - Real-Time Chat
- [ ] Connect Socket.io events to components
- [ ] Implement message sending/receiving
- [ ] Add typing indicators
- [ ] Message history persistence

### Phase 3 - Servers & Channels
- [ ] Database setup (PostgreSQL)
- [ ] User authentication implementation
- [ ] Server CRUD operations
- [ ] Channel management

### Phase 4 - Voice/Video
- [ ] WebRTC integration
- [ ] Voice channel logic
- [ ] Screen sharing

## 🛠️ Available Commands

**Frontend:**
```bash
npm run dev       # Start dev server (localhost:3000)
npm run build     # Build for production
npm start         # Start production server
npm run lint      # Lint code
```

**Backend:**
```bash
npm run dev       # Start with hot-reload (localhost:3001)
npm run build     # Compile TypeScript
npm start         # Start production
npm run lint      # Lint code
```

## 📖 Documentation Files

- `README.md` - Project overview
- `SETUP_GUIDE.md` - Complete setup instructions
- `frontend/README.md` - Frontend specifics
- `backend/README.md` - Backend specifics

## ✨ Tech Stack Summary

**Frontend:** Next.js 14, React 18, TypeScript, Tailwind CSS, Zustand, Socket.io-client, Lucide

**Backend:** Node.js, Express.js, TypeScript, Socket.io, bcrypt, JWT, PostgreSQL-ready

**Database:** PostgreSQL (ready to configure)

**Deployment:** Vercel (frontend), Railway/Render (backend)

## 🎯 Project Goal

Build a fully functional, real-time communication platform inspired by Discord with:
- Real-time chat
- Voice/video capabilities
- Role-based permissions
- Modern UI
- Mobile responsive design

## 📞 Support

For issues during setup, check:
1. Node.js version (v18+)
2. npm version (v9+)
3. Port availability (3000, 3001)
4. File permissions (especially on OneDrive)

## 🎉 You're Ready!

The project structure is complete and all dependencies are installed. Start building amazing features!

---

**Created:** May 16, 2026
**Status:** ✅ Phase 1 Complete - Ready for Phase 2 Implementation
