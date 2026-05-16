// Placeholder models for future database implementation
// Using TypeORM with PostgreSQL

export interface IUser {
  id: string;
  username: string;
  email: string;
  password: string;
  avatar?: string;
  status: "online" | "idle" | "dnd" | "offline";
  createdAt: Date;
}

export interface IServer {
  id: string;
  name: string;
  icon?: string;
  owner: string;
  members: string[];
  createdAt: Date;
}

export interface IChannel {
  id: string;
  name: string;
  type: "text" | "voice";
  serverId: string;
  createdAt: Date;
}

export interface IMessage {
  id: string;
  content: string;
  author: string;
  channelId: string;
  timestamp: Date;
}
