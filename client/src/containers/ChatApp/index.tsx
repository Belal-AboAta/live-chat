import * as React from "react";
import { useEffect } from "react";

import { ChatWindow } from "@/components/ChatWindow";
import { ChatsList } from "@/components/ChatsList";
import GlitchText from "@/components/ui/GlitchText/GlitchText";
import { useMessage } from "@/hooks/useMessage";
import { useRooms } from "@/hooks/useRooms";
import { useUsers } from "@/hooks/useUsers";
import { socket } from "@/network/socket";

export const ChatApp: React.FC = () => {
  const { user, users } = useUsers();
  const { messages, rooms, currentRoom, handleSelectRoom, handleCloseRoom } =
    useRooms(user || { id: "", name: "", avatarUrl: "", isConnected: false });
  const { onSendMessage, onAttachFile, onVioceInput } = useMessage(
    user || { id: "", name: "", avatarUrl: "", isConnected: false },
    currentRoom?.id || 0,
  );

  const { name: chatTitle, subtitle: chatSubtitle } = currentRoom || {
    name: "",
    subtitle: "",
  };

  useEffect(() => {
    socket.connect();
  }, []);

  return (
    <div className="flex h-screen gap-8 p-8">
      <ChatsList users={users} rooms={rooms} onRoomClick={handleSelectRoom} />
      {currentRoom ? (
        <ChatWindow
          chatTitle={chatTitle}
          chatSubtitle={chatSubtitle}
          currentUser={
            user || { id: "", name: "", avatarUrl: "", isConnected: false }
          }
          messages={messages}
          onSendMessage={onSendMessage}
          onAttachFile={onAttachFile}
          onVioceInput={onVioceInput}
          handleCloseRoom={handleCloseRoom}
          room={currentRoom}
        />
      ) : (
        <GlitchText enableShadows={true} enableOnHover={false}>
          No room selected
        </GlitchText>
      )}
    </div>
  );
};
