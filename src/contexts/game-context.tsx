"use client";

import dynamic from "next/dynamic";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SocketContext } from "./socketio";
import { ROOM_RE } from "@/components/game/protocol";
import { readRoomCode, roomUrl } from "@/components/game/room-url";

// three.js stays out of the main bundle until the game opens
const GameOverlay = dynamic(() => import("@/components/game/game-overlay"), { ssr: false });

type GameContextType = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  playing: number; // players in game across all rooms
};

export const GameContext = createContext<GameContextType>({
  isOpen: false,
  open: () => {},
  close: () => {},
  playing: 0,
});

export const GameContextProvider = ({ children }: { children: ReactNode }) => {
  const { socket } = useContext(SocketContext);
  const [isOpen, setIsOpen] = useState(false);
  const [room, setRoom] = useState<string | null>(null);
  const joinedRoom = useRef<string | null>(null);
  const [playing, setPlaying] = useState(0);

  useEffect(() => {
    const syncInvite = () => {
      const code = readRoomCode(window.location.href);
      // Back can revisit the same room while the match guard handles an exit.
      // Remounting the overlay here would reconnect before the guard can close it.
      if (code && code === joinedRoom.current) return;
      joinedRoom.current = null;
      setRoom(code);
      setIsOpen(code !== null);
    };
    syncInvite();
    window.addEventListener("popstate", syncInvite);
    return () => window.removeEventListener("popstate", syncInvite);
  }, []);

  const onRoomJoined = useCallback((code: string) => {
    if (!ROOM_RE.test(code)) return;
    joinedRoom.current = code;
    const url = roomUrl(window.location.href, code);
    window.history.replaceState(window.history.state, "", url);
  }, []);

  useEffect(() => {
    if (!socket) return;
    socket.on("game:count", setPlaying);
    return () => {
      socket.off("game:count", setPlaying);
    };
  }, [socket]);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => {
    joinedRoom.current = null;
    setIsOpen(false);
    setRoom(null);
    const url = roomUrl(window.location.href, null);
    // Let Next.js sync the cleared URL so section links still scroll after a match.
    window.history.replaceState(null, "", url);
  }, []);

  const value = useMemo(() => ({ isOpen, open, close, playing }), [isOpen, open, close, playing]);

  return (
    <GameContext.Provider value={value}>
      {children}
      {isOpen && socket && <GameOverlay key={room ?? "new"} socket={socket} room={room} onRoomJoined={onRoomJoined} onClose={close} />}
    </GameContext.Provider>
  );
};
