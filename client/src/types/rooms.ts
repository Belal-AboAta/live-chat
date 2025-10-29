import type { IMessage } from "./message";

export interface IRoom {
  id: number;
  name: string;
  subtitle?: string;
  avatarUrl: string;
  messages: IMessage[];
  unreadCount: number;
}
