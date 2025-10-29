import { useCallback, useEffect, useState } from "react";

import { getRooms } from "@/network/apis/rooms";
import { socket } from "@/network/socket";
import type { IMessage } from "@/types/message";
import type { IRoom } from "@/types/rooms";
import type { IUser } from "@/types/user";
import { getUserRoomUnreadCount, setUserRoomUnreadCount } from "@/lib/utils";

export const useRooms = (user: IUser) => {
  const [rooms, setRooms] = useState<IRoom[]>([]);
  const [currentRoom, setCurrentRoom] = useState<IRoom | null>(null);
  const [messages, setMessages] = useState<IMessage[]>([]);

  useEffect(() => {
    const fetchRooms = async () => {
      const fetchedRooms: IRoom[] = await getRooms();
      fetchedRooms.forEach((room) => {
        if (room.messages.length === 0) {
          setUserRoomUnreadCount(user.id, room.id, 0);
        }
        const roomUnreadCount = getUserRoomUnreadCount(user.id, room.id) || 0;
        room.unreadCount = roomUnreadCount;
      });
      setRooms(fetchedRooms);
    };
    fetchRooms();
  }, [user.id]);

  useEffect(() => {
    socket.emit("received message");
  }, []);

  useEffect(() => {
    socket.on("chat message", (message: IMessage, roomId: number) => {
      setRooms((prevRooms) => {
        return prevRooms
          .map((room) => {
            if (room.id === roomId) {
              const roomUnreadCount = getUserRoomUnreadCount(user.id, room.id);
              if (roomId !== currentRoom?.id) {
                const newUnreadCount = roomUnreadCount
                  ? roomUnreadCount + 1
                  : 1;
                setUserRoomUnreadCount(user.id, room.id, newUnreadCount);
                return {
                  ...room,
                  unreadCount: newUnreadCount,
                  messages: [...room.messages, message],
                };
              } else {
                return {
                  ...room,
                  messages: [...room.messages, message],
                };
              }
            }
            return room;
          })
          .sort((a, b) => {
            const aLastMessage =
              a.messages.length > 0
                ? new Date(a.messages[a.messages.length - 1].timestamp)
                : new Date(0);
            const bLastMessage =
              b.messages.length > 0
                ? new Date(b.messages[b.messages.length - 1].timestamp)
                : new Date(0);
            return bLastMessage.getTime() - aLastMessage.getTime();
          });
      });
      if (message && user.id && message.senderId !== user.id) {
        const audio = new Audio("./notification-sound.mp3");
        audio.play();
        socket.emit("received message");
      }

      if (
        currentRoom &&
        roomId === currentRoom.id &&
        message.senderId !== user.id
      ) {
        socket.emit("read message", roomId);
      }
    });

    return () => {
      socket.off("chat message");
    };
  }, [user.id, currentRoom]);

  useEffect(() => {
    socket.on("room updated", (updatedRoom: IRoom) => {
      setRooms((prevRooms) =>
        prevRooms.map((room) => {
          room.messages =
            room.id === updatedRoom.id ? updatedRoom.messages : room.messages;
          return room;
        }),
      );
      if (currentRoom && updatedRoom.id === currentRoom.id) {
        setCurrentRoom(updatedRoom);
      }
    });

    return () => {
      socket.off("room updated");
    };
  }, [currentRoom]);

  useEffect(() => {
    const messages =
      rooms.find((room) => currentRoom && room.id === currentRoom.id)
        ?.messages || [];
    messages.forEach((message) => {
      message.isUser = message.senderId === user.id;
    });
    setMessages(messages);
  }, [currentRoom, rooms, user.id]);

  const handleSelectRoom = useCallback(
    (roomId: number) => {
      const selectedRoom = rooms.find((room) => room.id === roomId);
      if (selectedRoom) {
        selectedRoom.unreadCount = 0;
        setUserRoomUnreadCount(user.id, selectedRoom.id, 0);
        socket.emit("join room", user.id, roomId);
        setCurrentRoom(selectedRoom);
        socket.emit("read message", roomId);
      }
    },
    [rooms, user.id],
  );

  const handleCloseRoom = useCallback(() => {
    socket.emit("leave room", user.id);
    setCurrentRoom(null);
  }, [user.id]);

  return {
    messages,
    rooms,
    currentRoom,
    handleSelectRoom,
    handleCloseRoom,
  };
};
