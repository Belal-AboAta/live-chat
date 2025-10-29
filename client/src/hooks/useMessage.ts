import { v4 as uuidv4 } from "uuid";

import { socket } from "@/network/socket";
import type { IMessage } from "@/types/message";
import type { IUser } from "@/types/user";

export const useMessage = (user: IUser, roomId: number) => {
  const onSendMessage = (message: string) => {
    const newMessage: IMessage = {
      id: uuidv4(),
      chatId: "1",
      senderId: user.id,
      content: message,
      timestamp: new Date(),
      avatarUrl: user.avatarUrl,
    };
    socket.emit("chat message", newMessage, roomId);
  };

  const onAttachFile = () => {
    // TODO: add logic for attaching files
  };

  const onVioceInput = () => {
    // TODO: add logic for voice input
  };

  // useEffect(() => {
  //  // TODO: fetch initial messages from server
  // }, []);

  return {
    onSendMessage,
    onAttachFile,
    onVioceInput,
  };
};
