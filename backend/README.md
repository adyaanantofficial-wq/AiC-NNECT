# Backend - Connect (Discord-Inspired)

## Setup

```bash
npm install
```

## Environment Variables

Create `.env`:

```
PORT=3001
DATABASE_URL=postgresql://user:password@localhost:5432/connect
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:3000
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Start Production

```bash
npm start
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user

### Servers

- `GET /api/servers` - List user's servers
- `POST /api/servers` - Create new server
- `GET /api/servers/:id` - Get server details
- `PUT /api/servers/:id` - Update server
- `DELETE /api/servers/:id` - Delete server

### Channels

- `GET /api/channels` - List channels
- `POST /api/channels` - Create channel
- `GET /api/channels/:id` - Get channel details
- `DELETE /api/channels/:id` - Delete channel

### Messages

- `GET /api/messages` - List messages
- `POST /api/messages` - Send message
- `PUT /api/messages/:id` - Edit message
- `DELETE /api/messages/:id` - Delete message

## Socket.io Events

### Client → Server

- `join-room` - Join a chat room
- `send-message` - Send a message
- `leave-room` - Leave a room
- `user-typing` - User is typing
- `user-stop-typing` - User stopped typing

### Server → Client

- `receive-message` - New message received
- `user-joined` - User joined room
- `user-left` - User left room
- `user-typing` - User is typing
- `user-stop-typing` - User stopped typing
