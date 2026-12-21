import { advancePhase, type InternalRoom } from './gameEngine.js';

export class TimerManager {
  private timers = new Map<string, ReturnType<typeof setTimeout>>();

  clear(code: string): void {
    const existing = this.timers.get(code);
    if (existing) {
      clearTimeout(existing);
      this.timers.delete(code);
    }
  }

  sync(room: InternalRoom, onExpire: (room: InternalRoom) => void): void {
    this.clear(room.code);
    if (!room.phaseEndsAt || room.phase === 'LOBBY' || room.phase === 'GAME_OVER') {
      return;
    }

    const expectedPhase = room.phase;
    const expectedRound = room.round;
    const expectedEndsAt = room.phaseEndsAt;
    const delay = Math.max(250, expectedEndsAt - Date.now());

    const handle = setTimeout(() => {
      this.timers.delete(room.code);
      if (
        room.phase !== expectedPhase ||
        room.round !== expectedRound ||
        room.phaseEndsAt !== expectedEndsAt
      ) {
        return;
      }
      advancePhase(room, Date.now());
      onExpire(room);
    }, delay);

    this.timers.set(room.code, handle);
  }
}
