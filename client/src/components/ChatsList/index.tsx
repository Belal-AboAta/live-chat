import * as React from "react";

import type { IRoom } from "@/types/rooms";
import type { IUser } from "@/types/user";
import { ChatUser } from "./ChatUser";
import { ChatRoom } from "../ChatRoom";

export interface ChatsListProps {
  users: IUser[];
  rooms: IRoom[];
  onRoomClick: (roomId: number) => void;
}

export const ChatsList: React.FC<ChatsListProps> = ({
  users = [],
  rooms = [],
  onRoomClick,
}) => {
  const handleChatClick = (userId: string) => {
    console.log("Chat clicked:", userId);
  };
  return (
    <div className="w-1/5 h-full flex flex-col gap-4">
      <div className="bg-white p-4 rounded-lg shadow-md h-1/2">
        <h2 className="text-xl font-semibold mb-4">Users</h2>
        <ul className="overflow-y-auto max-h-4/5 space-y-4 w-full">
          {users.map((user) => (
            <ChatUser key={user.id} user={user} onClick={handleChatClick} />
          ))}
        </ul>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-md h-1/2">
        <h2 className="text-xl font-semibold mb-4">Rooms</h2>
        <ul className="overflow-y-auto max-h-4/5 space-y-4 w-full">
          {rooms.map((room) => (
            <ChatRoom key={room.id} room={room} onClick={onRoomClick} />
          ))}
        </ul>
      </div>
    </div>
  );
};
