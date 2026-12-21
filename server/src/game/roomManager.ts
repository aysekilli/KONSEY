import type { CharacterAppearance } from '@konsey/shared';
import {
  createRoom,
  joinRoom,
  type InternalPlayer,
  type InternalRoom,
} from './gameEngine.js';

const CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export class RoomManager {
  private rooms = new Map<string, InternalRoom>();
  private onRoomExpired?: (code: string) => void;

  constructor(onRoomExpired?: (code: string) => void) {
    this.onRoomExpired = onRoomExpired;
  }

  private generateCode(): string {
    for (let attempt = 0; attempt < 20; attempt++) {
      let code = '';
      for (let i = 0; i < 5; i++) {
        code += CHARS[Math.floor(Math.random() * CHARS.length)];
      }
      if (!this.rooms.has(code)) return code;
    }
    return Math.random().toString(36).slice(2, 7).toUpperCase();
  }

  create(
    hostName: string,
    characterAppearance?: Partial<CharacterAppearance> | null
  ): { room: InternalRoom; hostPlayer: InternalPlayer } {
    const code = this.generateCode();
    const res = createRoom(code, hostName, Date.now(), characterAppearance);
    this.rooms.set(code, res.room);
    return res;
  }

  get(code: string): InternalRoom | undefined {
    return this.rooms.get(code.trim().toUpperCase());
  }

  join(
    code: string,
    playerName: string,
    characterAppearance?: Partial<CharacterAppearance> | null
  ): { ok: boolean; error?: string; room?: InternalRoom; player?: InternalPlayer } {
    const room = this.get(code);
    if (!room) return { ok: false, error: 'Oda bulunamadı. Kodu kontrol et.' };
    const res = joinRoom(room, playerName, Date.now(), characterAppearance);
    if (!res.ok || !res.player) return { ok: false, error: res.error };
    return { ok: true, room, player: res.player };
  }

  reconnect(
    code: string,
    sessionToken: string
  ): { ok: boolean; room?: InternalRoom; player?: InternalPlayer; error?: string } {
    const room = this.get(code);
    if (!room) return { ok: false, error: 'Oda artık aktif değil.' };
    const player = room.players.find((p) => p.sessionToken === sessionToken);
    if (!player) return { ok: false, error: 'Oturum anahtarı geçersiz.' };
    player.connected = true;
    return { ok: true, room, player };
  }

  leave(code: string, playerId: string): InternalRoom | undefined {
    const room = this.get(code);
    if (!room) return undefined;
    if (room.phase !== 'LOBBY') {
      return this.markDisconnected(code, playerId);
    }
    const leaving = room.players.find((p) => p.id === playerId);
    room.players = room.players.filter((p) => p.id !== playerId);
    const hasHumans = room.players.some((p) => !p.isBot);
    if (!hasHumans) {
      this.rooms.delete(room.code);
      return undefined;
    }
    if (leaving?.isHost) {
      const nextHost =
        room.players.find((p) => !p.isBot && p.connected) ??
        room.players.find((p) => !p.isBot);
      if (nextHost) nextHost.isHost = true;
    }
    return room;
  }

  markDisconnected(code: string, playerId: string): InternalRoom | undefined {
    const room = this.get(code);
    if (!room) return undefined;
    const player = room.players.find((p) => p.id === playerId);
    if (player) {
      player.connected = false;
      if (player.isHost) {
        const nextHost = room.players.find((p) => p.id !== playerId && !p.isBot && p.connected);
        if (nextHost) {
          player.isHost = false;
          nextHost.isHost = true;
        }
      }
    }
    if (room.players.filter((p) => !p.isBot).every((p) => !p.connected)) {
      // 10 dakika sonra kimse dönmezse odayı temizle
      setTimeout(() => {
        const current = this.rooms.get(code);
        if (current && current.players.filter((p) => !p.isBot).every((p) => !p.connected)) {
          this.rooms.delete(code);
          this.onRoomExpired?.(code);
        }
      }, 10 * 60 * 1000);
    }
    return room;
  }
}
