# Implementation Roadmap

## Phase 1: Project Setup ✅ COMPLETE
- [x] Project structure scaffolding
- [x] Frontend: Next.js, React, TypeScript, Tailwind
- [x] Backend: Express.js, Node.js, TypeScript
- [x] UI components (ServerBar, ChannelList, ChatArea, MembersList)
- [x] State management (Zustand)
- [x] Socket.io setup
- [x] Authentication pages (Login/Register)
- [x] Environment configuration
- [x] npm dependencies installed

**Status:** Ready for Phase 2

---

## Phase 2: Real-Time Chat Foundation
**Estimated:** 2-3 weeks
**Start:** When ready

### Tasks:
1. **Backend - Message System**
   - [ ] Implement `/api/messages` routes
   - [ ] Create Message model
   - [ ] Socket.io message handlers
   - [ ] Message storage (placeholder or DB)

2. **Frontend - Chat Integration**
   - [ ] Connect Socket.io to ChatArea component
   - [ ] Implement message sending
   - [ ] Display received messages
   - [ ] Add typing indicators
   - [ ] Message timestamp formatting

3. **Real-Time Features**
   - [ ] `send-message` socket event
   - [ ] `receive-message` socket event
   - [ ] `user-typing` indicator
   - [ ] Online user list updates

### Code Files to Update:
- `backend/src/routes/messages.ts`
- `backend/src/socket/handlers.ts`
- `frontend/components/ChatArea.tsx`
- `frontend/lib/socket.ts`
- `frontend/lib/store.ts` (add chatStore updates)

---

## Phase 3: Authentication & Database
**Estimated:** 2-3 weeks
**Depends on:** Phase 2

### Tasks:
1. **Backend - Auth System**
   - [ ] Setup PostgreSQL connection
   - [ ] Hash passwords with bcrypt
   - [ ] Implement JWT token generation
   - [ ] User model & database
   - [ ] Register endpoint
   - [ ] Login endpoint
   - [ ] Auth middleware

2. **Frontend - Auth Flow**
   - [ ] Form validation
   - [ ] Store JWT tokens
   - [ ] Protected routes
   - [ ] Session persistence
   - [ ] Logout functionality

3. **Servers & Channels**
   - [ ] Server CRUD operations
   - [ ] Channel creation
   - [ ] User server membership
   - [ ] Default channels

### Code Files to Update:
- `backend/src/routes/auth.ts`
- `backend/src/models/` (Database models)
- `backend/src/middleware/auth.ts` (JWT verification)
- `frontend/lib/store.ts` (Auth state)
- `frontend/app/(auth)/` (Auth pages)

---

## Phase 4: Servers & Channels Management
**Estimated:** 2 weeks
**Depends on:** Phase 3

### Tasks:
1. **Server Management**
   - [ ] List user's servers
   - [ ] Create new server
   - [ ] Server settings
   - [ ] Server invites
   - [ ] Leave server

2. **Channel Management**
   - [ ] Create channels
   - [ ] Delete channels
   - [ ] Channel permissions
   - [ ] Category organization
   - [ ] Channel switching

3. **Roles & Permissions**
   - [ ] Role creation
   - [ ] Permission system
   - [ ] Role assignment
   - [ ] Admin panel

### Code Files to Update:
- `backend/src/routes/servers.ts`
- `backend/src/routes/channels.ts`
- `frontend/components/ServerBar.tsx`
- `frontend/components/ChannelList.tsx`
- `frontend/lib/store.ts`

---

## Phase 5: Voice & Video (Optional)
**Estimated:** 3-4 weeks
**Depends on:** Phase 4

### Tasks:
1. **WebRTC Setup**
   - [ ] Install WebRTC library (peerjs or mediasoup)
   - [ ] Voice channel connection
   - [ ] Audio streaming
   - [ ] Mute/unmute controls

2. **Video Features**
   - [ ] Video streaming
   - [ ] Camera toggling
   - [ ] Screen sharing
   - [ ] Participant list

3. **Voice UI**
   - [ ] Voice room component
   - [ ] Call controls
   - [ ] Volume indicators
   - [ ] Connection status

### Code Files to Create:
- `backend/src/socket/voice-handlers.ts`
- `frontend/components/VoiceRoom.tsx`
- `frontend/hooks/useWebRTC.ts`

---

## Phase 6: Advanced Features (Optional)
**Estimated:** 2-3 weeks each
**Depends on:** Phases 1-5

### Features:
- [ ] Direct Messages
- [ ] User profiles
- [ ] Emojis & reactions
- [ ] File uploads
- [ ] Message search
- [ ] Notifications
- [ ] Activity logs
- [ ] User status indicators
- [ ] Custom emojis
- [ ] AI moderation

---

## Quick Implementation Checklist

### For Phase 2 (Next):

**Backend:**
```bash
# Files to modify/create:
backend/src/routes/messages.ts     # Add message endpoints
backend/src/socket/handlers.ts     # Add socket events
backend/src/models/types.ts        # Add Message type
```

**Frontend:**
```bash
# Files to modify:
frontend/components/ChatArea.tsx   # Add Socket.io integration
frontend/lib/socket.ts            # Add message events
frontend/lib/store.ts             # Add message state
frontend/lib/api.ts               # Add message API calls
```

### Testing:
```bash
# Start both servers
Terminal 1: cd backend && npm run dev
Terminal 2: cd frontend && npm run dev

# Test at http://localhost:3000
# Check console for Socket.io connection logs
```

---

## Database Schema (When Ready)

### PostgreSQL Setup:
```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR UNIQUE NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  avatar TEXT,
  status VARCHAR DEFAULT 'offline',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Servers
CREATE TABLE servers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  icon TEXT,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Channels
CREATE TABLE channels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  type VARCHAR, -- 'text' or 'voice'
  server_id UUID REFERENCES servers(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  content TEXT,
  author_id UUID REFERENCES users(id),
  channel_id UUID REFERENCES channels(id),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  edited_at TIMESTAMP
);
```

---

## Git Workflow (Recommended)

```bash
# Start each phase with a new branch
git checkout -b phase-2-real-time-chat

# Make commits regularly
git add .
git commit -m "feat: implement message sending"

# Merge when complete
git checkout main
git merge phase-2-real-time-chat
```

---

## Performance Optimization (For Later)

- [ ] Redis caching for messages
- [ ] Database indexing
- [ ] Message pagination
- [ ] Image compression
- [ ] Code splitting
- [ ] CDN for static assets
- [ ] Server-side rendering optimization
- [ ] WebSocket connection pooling

---

## Deployment Checklist (For Later)

**Frontend (Vercel):**
- [ ] Build succeeds locally
- [ ] Environment variables set
- [ ] Static analysis passed
- [ ] No console errors

**Backend (Railway/Render):**
- [ ] TypeScript compiles
- [ ] No eslint errors
- [ ] Database migrations run
- [ ] Environment variables set
- [ ] Health check endpoint works

---

## Resources

- [Next.js Docs](https://nextjs.org)
- [Express.js Docs](https://expressjs.com)
- [Socket.io Docs](https://socket.io)
- [Zustand Store](https://github.com/pmndrs/zustand)
- [Tailwind CSS](https://tailwindcss.com)
- [WebRTC Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

---

**Last Updated:** May 16, 2026
**Current Phase:** Phase 1 ✅
**Next Phase:** Phase 2 - Real-Time Chat
