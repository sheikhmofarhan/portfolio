"use client";
import React, {
  createContext,
  Dispatch,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { io, Socket } from "socket.io-client";
import { useToast } from "@/components/ui/use-toast";
import { createCursorStore, CursorStoreContext } from "@/contexts/cursor-positions";
import { getDeviceType, type DeviceType } from "@/lib/device-type";

export type User = {
  id: string;
  socketId: string;
  name: string;
  avatar: string;
  color: string;
  isOnline: boolean;
  location: string;
  flag: string;
  deviceType?: DeviceType;
  lastSeen: string;
  createdAt: string;
  isAdmin?: boolean;
};

type SocketContextType = {
  socket: Socket | null;
  users: User[];
  followingId: string | null;
  setFollowingId: Dispatch<SetStateAction<string | null>>;
};

const INITIAL_STATE: SocketContextType = {
  socket: null,
  users: [],
  followingId: null,
  setFollowingId: () => { },
};

export const SocketContext = createContext<SocketContextType>(INITIAL_STATE);

const SESSION_ID_KEY = "portfolio-site-session-id";

const SocketContextProvider = ({ children }: { children: ReactNode }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [cursorStore] = useState(createCursorStore);
  const [followingId, setFollowingId] = useState<string | null>(null);
  const { toast } = useToast();

  // SETUP SOCKET.IO
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_WS_URL) return;
    const newSocket = io(process.env.NEXT_PUBLIC_WS_URL!, {
      // Prefer WebSocket; fall back to polling if the network blocks it.
      transports: ["websocket", "polling"],
      tryAllTransports: true,
      auth: {
        sessionId: localStorage.getItem(SESSION_ID_KEY),
        deviceType: getDeviceType(navigator.userAgent, navigator.maxTouchPoints),
      },
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelayMax: 5000,
    });
    setSocket(newSocket);
    newSocket.on("connect_error", (err) => {
      console.error("Socket connection error:", err.message);
    });
    newSocket.on("disconnect", (reason) => {
      cursorStore.reset();
      setFollowingId(null);
      setUsers([]);
      // Transport drops auto-reconnect; only a server disconnect needs a manual nudge
      if (reason === "io server disconnect") {
        newSocket.connect();
      }
    });
    newSocket.on("users-updated", (data: User[]) => {
      const onlineIds = new Set(data.filter((user) => user.isOnline).map((user) => user.socketId));
      cursorStore.retain(onlineIds);
      setFollowingId((current) => current && !onlineIds.has(current) ? null : current);
      setUsers(data);
    });
    newSocket.on("cursor-changed", (data: { pos: { x: number; y: number }; socketId: string }) => {
      cursorStore.update(data.socketId, data.pos);
    });
    newSocket.on("session", ({ sessionId }) => {
      localStorage.setItem(SESSION_ID_KEY, (sessionId));
      newSocket.auth = { ...newSocket.auth, sessionId };
    });

    newSocket.on("warning", (data: { message: string }) => {
      toast({
        variant: "destructive",
        title: "System Warning",
        description: data.message,
      });
    });

    // Kick a reconnect on wake/refocus/network-return; backoff timers can stall through sleep
    const ensureConnected = () => {
      if (!newSocket.connected) newSocket.connect();
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") ensureConnected();
    };
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("online", ensureConnected);
    window.addEventListener("focus", ensureConnected);

    return () => {
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("online", ensureConnected);
      window.removeEventListener("focus", ensureConnected);
      newSocket.removeAllListeners();
      newSocket.disconnect();
      cursorStore.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SocketContext.Provider value={{ socket, users, followingId, setFollowingId }}>
      <CursorStoreContext.Provider value={cursorStore}>{children}</CursorStoreContext.Provider>
    </SocketContext.Provider>
  );
};

export default SocketContextProvider;
