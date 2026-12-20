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

  sync(room: InternalRoom, onAdvance: (room: InternalRoom) => void): void {
    this.clear(room.code);
    if (!room.phaseEndsAt) return;

    const delay = Math.max(250, room.phaseEndsAt - Date.now());
    const handle = setTimeout(() => {
      this.timers.delete(room.code);
      advancePhase(room, Date.now());
      onAdvance(room);
      this.sync(room, onAdvance);
    }, delay);

    this.timers.set(room.code, handle);
  }
}
