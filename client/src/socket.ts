import { io, type Socket } from 'socket.io-client';
import type { ActionResult, ClientRoomState } from '@konsey/shared';

const SESSION_KEY = 'konsey_session_v1';

export interface StoredSession {
  code: string;
  playerId: string;
  sessionToken: string;
}

export function loadSession(): StoredSession | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredSession;
  } catch {
    return null;
  }
}

export function saveSession(session: StoredSession): void {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}

const URL = import.meta.env.DEV ? 'http://localhost:3001' : undefined;

export const socket: Socket = io(URL, {
  autoConnect: true,
});

export function emitAck<TReq = unknown>(event: string, payload?: TReq): Promise<ActionResult> {
  return new Promise((resolve) => {
    socket.emit(event, payload ?? {}, (res: ActionResult) => {
      resolve(res ?? { ok: false, error: 'Sunucu yanıt vermedi.' });
    });
  });
}

export type RoomStateListener = (state: ClientRoomState) => void;
