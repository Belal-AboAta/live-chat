import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const debounce = <T extends (...args: any[]) => any>(
  callback: T,
  wait: number,
): ((...args: Parameters<T>) => void) => {
  let timeoutId: ReturnType<typeof setTimeout> | undefined = undefined;
  return (...args: Parameters<T>) => {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      callback(...args);
    }, wait);
  };
};

export const getFromLocalStorage = <T>(key: string): T | undefined => {
  const storedValue = localStorage.getItem(key);
  if (storedValue) {
    return JSON.parse(storedValue) as T;
  }

  return undefined;
};

export const setToLocalStorage = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const setUserRoomUnreadCount = (
  userId: string,
  roomId: number,
  count: number,
): void => {
  const userUnreadCounts = getFromLocalStorage<Record<number, number>>(userId);
  if (userUnreadCounts) {
    userUnreadCounts[roomId] = count;
    setToLocalStorage<Record<number, number>>(userId, userUnreadCounts);
  } else {
    const newUnreadCounts: Record<number, number> = {};
    newUnreadCounts[roomId] = count;
    setToLocalStorage<Record<number, number>>(userId, newUnreadCounts);
  }
};

export const getUserRoomUnreadCount = (
  userId: string,
  roomId: number,
): number | undefined => {
  const userUnreadCounts = getFromLocalStorage<Record<number, number>>(userId);
  if (userUnreadCounts) {
    return userUnreadCounts[roomId];
  }
  return undefined;
};
