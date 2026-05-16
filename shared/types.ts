export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  status: "online" | "idle" | "dnd" | "offline";
  createdAt: Date;
}

export interface Server {
  id: string;
  name: string;
  icon?: string;
  description?: string;
  owner: string;
  members: string[];
  roles: Role[];
  channels: Channel[];
  createdAt: Date;
}

export interface Channel {
  id: string;
  name: string;
  description?: string;
  type: "text" | "voice";
  serverId: string;
  topic?: string;
  isPrivate: boolean;
  createdAt: Date;
}

export interface Message {
  id: string;
  content: string;
  author: User;
  channelId: string;
  timestamp: Date;
  attachments?: string[];
  reactions?: Map<string, string[]>;
  edited?: Date;
  editedBy?: string;
  deleted?: boolean;
}

export interface Role {
  id: string;
  name: string;
  color?: string;
  permissions: Permission[];
  position: number;
}

export type Permission =
  | "SEND_MESSAGES"
  | "DELETE_MESSAGES"
  | "MANAGE_CHANNELS"
  | "MANAGE_ROLES"
  | "KICK_MEMBERS"
  | "BAN_MEMBERS"
  | "MUTE_MEMBERS"
  | "MANAGE_SERVER";

export interface DirectMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}
