import * as React from "react";

import type { IRoom } from "@/types/rooms";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";

export interface ChatRoomProps {
  room: IRoom;
  onClick: (id: number) => void;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({
  room: { id, name, avatarUrl, messages, unreadCount },
  onClick,
}) => {
  const lastMessage = messages[messages.length - 1];
  return (
    <Button
      className="flex items-center xl:justify-start gap-4 px-2 py-8 rounded-none hover:bg-primary cursor-pointer w-full transition-colors duration-500"
      onClick={() => {
        onClick(id);
      }}
      variant="ghost"
    >
      <div>
        <Avatar className="size-12">
          <AvatarImage
            className="object-contain"
            src={avatarUrl}
            alt="avatar image"
          />
          <AvatarFallback>Avatar</AvatarFallback>
        </Avatar>
      </div>
      <div className="hidden xl:flex px-2 flex-col gap-1 w-4/6 items-start">
        <p className="text-gray-700 font-medium text-xl">{name}</p>
        <p className="text-gray-300 max-w-full text-base overflow-hidden overflow-ellipsis">
          {lastMessage ? lastMessage.content : "No messages yet."}
        </p>
      </div>
      {unreadCount > 0 && (
        <p className="size-8 aspect-square flex items-center justify-center rounded-full bg-primary text-white font-bold">
          {unreadCount}
        </p>
      )}
    </Button>
  );
};
