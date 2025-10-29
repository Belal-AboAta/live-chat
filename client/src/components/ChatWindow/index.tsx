import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import * as React from "react";
import { useEffect, useRef } from "react";

import { useTyping } from "@/hooks/useTyping";
import type { IMessage } from "@/types/message";
import type { IRoom } from "@/types/rooms";
import type { IUser } from "@/types/user";
import { XCircleIcon } from "lucide-react";
import { ChatHeader } from "../ChatHeader";
import { ChatMessage } from "../ChatMessage";
import { ChatWindowInput } from "../ChatWindowInput";
import { Button } from "../ui/button";
import { UserTyping } from "../UserTyping";

export interface ChatWindowProps {
  currentUser: IUser;
  chatTitle?: string;
  chatSubtitle?: string;
  messages: IMessage[];
  onSendMessage: (message: string) => void;
  onAttachFile: () => void;
  onVioceInput: () => void;
  handleCloseRoom?: (room: null) => void;
  room: IRoom;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  currentUser,
  chatTitle = "Chat Title",
  chatSubtitle = "Subtitle or status",
  messages,
  onSendMessage,
  onAttachFile,
  onVioceInput,
  handleCloseRoom,
  room,
}) => {
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const { currentUsers, onTypingDebounce, onStopTypingDebounce } = useTyping(
    currentUser,
    room.id,
  );

  useEffect(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="w-4/5 flex flex-col h-full bg-white rounded-lg shadow-md relative">
      <Button
        className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 hover:bg-transparent cursor-pointer"
        variant="ghost"
        onClick={() => {
          handleCloseRoom?.(null);
        }}
      >
        <XCircleIcon className="text-white bg-primary rounded-full size-8" />
      </Button>
      <ChatHeader title={chatTitle} subtitle={chatSubtitle} />
      <div
        className="flex-1 p-4 overflow-y-auto bg-gray-200"
        ref={messagesContainerRef}
      >
        {messages.length > 0 ? (
          messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message.content}
              isUser={message.isUser}
              avatarUrl={message.avatarUrl}
              isSent={message.isSent}
              isReceived={message.isReceived}
              isRead={message.isRead}
            />
          ))
        ) : (
          <DotLottieReact src="./no-messages-yet.lottie" loop autoplay />
        )}
      </div>
      {currentUsers && currentUsers.length > 0 && (
        <UserTyping users={currentUsers} />
      )}
      <ChatWindowInput
        onSendMessage={onSendMessage}
        onAttachFile={onAttachFile}
        onVoiceInput={onVioceInput}
        onTyping={() => {
          onTypingDebounce(currentUser);
          onStopTypingDebounce(currentUser);
        }}
      />
    </div>
  );
};
