# Discord-Inspired Chat Platform - Project Setup Guide

## Quick Start

### One-Command Setup

**Windows:**
```bash
.\setup.bat
```

**macOS/Linux:**
```bash
bash setup.sh
```

### Manual Setup

#### Frontend
```bash
cd frontend
npm install --legacy-peer-deps
npm run dev
```
Runs on: `http://localhost:3000`

#### Backend
```bash
cd backend
npm install --legacy-peer-deps
npm run dev
```
Runs on: `http://localhost:3001`

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

### Backend (.env)
```
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/connect
JWT_SECRET=your-secret-key-change-in-production
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

## Project Features

✅ **Phase 1 - Complete**
- Project structure and scaffolding
- Frontend with Next.js, React, TypeScript
- Backend with Express.js, Node.js
- UI components (ServerBar, ChannelList, ChatArea, MembersList)
- Authentication pages (Login, Register)
- State management (Zustand)
- Socket.io setup

🔄 **Phase 2 - Ready for Implementation**
- Real-time chat with Socket.io
- Message history
- Typing indicators
- File uploads

📋 **Phase 3 - Planned**
- Server management
- Channel creation/deletion
- Role-based permissions
- Activity logs

🎙️ **Phase 4 - Planned**
- Voice channels with WebRTC
- Video streaming
- Screen sharing

## Tech Stack

**Frontend:**
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Zustand (state management)
- Socket.io Client
- Axios
- Lucide React (icons)

**Backend:**
- Node.js
- Express.js
- TypeScript
- Socket.io
- PostgreSQL / Mongoose
- JWT Authentication
- bcrypt Password Hashing
- CORS

## Key Commands

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Start production server
npm run lint     # Run ESLint
```

### Backend
```bash
npm run dev      # Start with hot reload (ts-node-dev)
npm run build    # Compile TypeScript
npm start        # Run production server
npm run lint     # Run ESLint
```

## Project Structure

```
connect/
├── frontend/                 # Next.js client application
│   ├── app/
│   │   ├── (auth)/          # Auth pages
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (app)/           # Protected pages
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ServerBar.tsx
│   │   ├── ChannelList.tsx
│   │   ├── ChatArea.tsx
│   │   └── MembersList.tsx
│   ├── hooks/
│   │   └── useSocket.ts
│   ├── lib/
│   │   ├── store.ts         # Zustand stores
│   │   ├── socket.ts        # Socket.io client
│   │   └── api.ts           # API calls
│   ├── public/
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── README.md
│
├── backend/                  # Express server
│   ├── src/
│   │   ├── routes/          # API routes
│   │   │   ├── auth.ts
│   │   │   ├── servers.ts
│   │   │   ├── channels.ts
│   │   │   └── messages.ts
│   │   ├── socket/          # Socket.io handlers
│   │   │   └── handlers.ts
│   │   ├── middleware/      # Express middleware
│   │   │   └── index.ts
│   │   ├── models/          # Data models
│   │   │   └── types.ts
│   │   └── server.ts        # Main server file
│   ├── tsconfig.json
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── shared/                   # Shared types
│   └── types.ts
│
└── README.md                # Project documentation
```

## API Endpoints (Placeholder)

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Servers
- `GET /api/servers` - List user's servers
- `POST /api/servers` - Create new server
- `GET /api/servers/:id` - Get server details

### Channels
- `GET /api/channels` - List channels
- `POST /api/channels` - Create channel
- `GET /api/channels/:id` - Get channel details

### Messages
- `GET /api/messages` - List messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message

## Socket.io Events

### Client → Server
- `join-room` - Join a chat room
- `send-message` - Send a message
- `user-typing` - User is typing
- `user-stop-typing` - User stopped typing
- `leave-room` - Leave a room

### Server → Client
- `receive-message` - New message received
- `user-joined` - User joined room
- `user-left` - User left room
- `user-typing` - User is typing
- `user-stop-typing` - User stopped typing

## Database Schema (PostgreSQL)

```sql
-- Users Table
CREATE TABLE users (
  id UUID PRIMARY KEY,
  username VARCHAR UNIQUE NOT NULL,
  email VARCHAR UNIQUE NOT NULL,
  password_hash VARCHAR NOT NULL,
  avatar TEXT,
  status VARCHAR DEFAULT 'offline',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Servers Table
CREATE TABLE servers (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  icon TEXT,
  owner_id UUID REFERENCES users(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Channels Table
CREATE TABLE channels (
  id UUID PRIMARY KEY,
  name VARCHAR NOT NULL,
  type VARCHAR, -- 'text' or 'voice'
  server_id UUID REFERENCES servers(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Messages Table
CREATE TABLE messages (
  id UUID PRIMARY KEY,
  content TEXT,
  author_id UUID REFERENCES users(id),
  channel_id UUID REFERENCES channels(id),
  timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## Deployment

### Frontend (Vercel)
```bash
npm run build
vercel deploy
```

### Backend (Railway/Render)
```bash
npm run build
git push
```

## Troubleshooting

### Port Already in Use
- Frontend (3000): `lsof -ti:3000 | xargs kill -9`
- Backend (3001): `lsof -ti:3001 | xargs kill -9`

### npm Install Issues
- Try: `npm install --legacy-peer-deps`
- Or: `npm install --force`
- Clear cache: `npm cache clean --force`

### Node Modules Permissions (Windows)
- Run terminal as Administrator
- Or try: `npm install --no-optional`

## Contributing

1. Create a feature branch
2. Make your changes
3. Test locally
4. Submit a pull request

## License

MIT License - See LICENSE file for details

## Support

For issues and questions, open an issue on GitHub or contact the development team.
