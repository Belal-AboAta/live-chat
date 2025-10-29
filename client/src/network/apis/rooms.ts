import { axiosInstance } from ".";

import type { IRoom } from "@/types/rooms";

export const getRooms = async (): Promise<IRoom[]> => {
  const response = await axiosInstance.get("/rooms");
  return response.data;
};
