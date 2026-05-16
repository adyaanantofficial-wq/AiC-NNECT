# Frontend - Connect (Discord-Inspired)

A real-time chat and voice communication platform built with Next.js, React, and Socket.io.

## Features

- 🔐 User Authentication (Register/Login)
- 💬 Real-time Text Chat
- 🎙️ Voice Channels
- 👥 User Presence & Status
- 🎨 Modern Dark UI
- 📱 Mobile Responsive

## Setup

```bash
npm install
```

## Environment Variables

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
```

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Project Structure

```
app/
├── (auth)/          - Authentication pages
│   ├── login/
│   └── register/
├── (app)/           - Protected app pages
├── layout.tsx
├── page.tsx
└── globals.css

components/
├── ServerBar.tsx    - Server navigation
├── ChannelList.tsx  - Channel list
├── ChatArea.tsx     - Chat messages & input
└── MembersList.tsx  - Online members

lib/
├── store.ts         - Zustand stores
├── socket.ts        - Socket.io client
└── api.ts           - API calls

hooks/
└── useSocket.ts     - Socket connection hook
```

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Socket.io
- Zustand
- React Query

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
