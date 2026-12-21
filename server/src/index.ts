import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';
import { Server, type Socket } from 'socket.io';
import type {
  ActionResult,
  CardType,
  CharacterAppearance,
  CharacterId,
  CountryId,
  CrisisSeverityMode,
  CrisisToneMode,
  GameMode,
  ProposalTone,
  VoteChoice,
} from '@konsey/shared';
import {
  addBonusTime,
  addBot,
  advancePhase,
  buildClientState,
  playCard,
  proposePact,
  randomizeCountries,
  removeBot,
  respondPact,
  selectCharacter,
  selectCountry,
  sendWhisper,
  setCrisisSeverity,
  setCrisisTone,
  setGameMode,
  shareNoteWithAlly,
  startGame,
  submitAwardVote,
  submitProposal,
  submitSchemerVote,
  submitShortlistVote,
  submitVote,
  useCountryActivePower,
  voteExtendTime,
  voteSkipPhase,
  type InternalRoom,
} from './game/gameEngine.js';
import { BotManager } from './game/botRunner.js';
import { RoomManager } from './game/roomManager.js';
import { TimerManager } from './game/timers.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3001);

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'konsey-server' });
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

const timerManager = new TimerManager();
const botManager = new BotManager();
const roomManager = new RoomManager((code) => {
  timerManager.clear(code);
  botManager.clear(code);
});

interface SocketMeta {
  roomCode?: string;
  playerId?: string;
}

const socketMetaMap = new Map<string, SocketMeta>();

function broadcastRoomState(room: InternalRoom): void {
  for (const [socketId, meta] of socketMetaMap.entries()) {
    if (meta.roomCode === room.code && meta.playerId) {
      io.to(socketId).emit('room:state', buildClientState(room, meta.playerId));
    }
  }
}

function syncRoomAutomation(room: InternalRoom): void {
  timerManager.sync(room, (r) => {
    syncRoomAutomation(r);
    broadcastRoomState(r);
  });
  botManager.schedule(room, (botRoom) => {
    maybeAutoAdvance(botRoom);
    broadcastRoomState(botRoom);
  });
}

function maybeAutoAdvance(room: InternalRoom): void {
  if (room.phase === 'PROPOSAL') {
    const allSubmitted = room.players.every((p) =>
      room.proposals.some((pr) => pr.authorId === p.id)
    );
    if (allSubmitted) {
      advancePhase(room, Date.now());
      syncRoomAutomation(room);
    }
  } else if (room.phase === 'SHORTLIST') {
    const allVoted = room.players.every((p) => Boolean(room.shortlistSelections[p.id]?.length));
    if (allVoted) {
      advancePhase(room, Date.now());
      syncRoomAutomation(room);
    }
  } else if (room.phase === 'VOTING') {
    const shortlisted = room.proposals.filter((p) => p.shortlisted && !p.vetoedBy);
    const allVoted = room.players.every((p) =>
      shortlisted.every((pr) => Boolean(pr.votes[p.id]) || p.exemptActive)
    );
    if (allVoted) {
      advancePhase(room, Date.now());
      syncRoomAutomation(room);
    }
  } else if (room.phase === 'BULLETIN_AWARD') {
    const allVoted = room.players.every(
      (p) => Boolean(room.awardVotes[p.id]) && Boolean(room.schemerVotes[p.id])
    );
    if (allVoted) {
      advancePhase(room, Date.now());
      syncRoomAutomation(room);
    }
  }
}

function bindSocket(socket: Socket, roomCode: string, playerId: string): void {
  socketMetaMap.set(socket.id, { roomCode, playerId });
  socket.join(roomCode);
}

io.on('connection', (socket) => {
  socket.on(
    'room:create',
    (
      payload: { name: string; characterAppearance?: Partial<CharacterAppearance> },
      cb?: (res: ActionResult) => void
    ) => {
      const { room, hostPlayer } = roomManager.create(
        payload?.name || 'Başkan',
        payload?.characterAppearance
      );
      bindSocket(socket, room.code, hostPlayer.id);
      broadcastRoomState(room);
      cb?.({
        ok: true,
        code: room.code,
        playerId: hostPlayer.id,
        sessionToken: hostPlayer.sessionToken,
      });
    }
  );

  socket.on(
    'room:join',
    (
      payload: { code: string; name: string; characterAppearance?: Partial<CharacterAppearance> },
      cb?: (res: ActionResult) => void
    ) => {
      const res = roomManager.join(
        payload?.code || '',
        payload?.name || 'Delege',
        payload?.characterAppearance
      );
      if (!res.ok || !res.room || !res.player) {
        cb?.({ ok: false, error: res.error });
        return;
      }
      bindSocket(socket, res.room.code, res.player.id);
      broadcastRoomState(res.room);
      cb?.({
        ok: true,
        code: res.room.code,
        playerId: res.player.id,
        sessionToken: res.player.sessionToken,
      });
    }
  );

  socket.on(
    'room:reconnect',
    (payload: { code: string; sessionToken: string }, cb?: (res: ActionResult) => void) => {
      const res = roomManager.reconnect(payload?.code || '', payload?.sessionToken || '');
      if (!res.ok || !res.room || !res.player) {
        cb?.({ ok: false, error: res.error });
        return;
      }
      bindSocket(socket, res.room.code, res.player.id);
      broadcastRoomState(res.room);
      cb?.({
        ok: true,
        code: res.room.code,
        playerId: res.player.id,
        sessionToken: res.player.sessionToken,
      });
    }
  );

  socket.on('room:mode', (payload: { mode: GameMode }, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = setGameMode(room, meta.playerId, payload.mode);
    if (res.ok) broadcastRoomState(room);
    cb?.(res);
  });

  socket.on(
    'room:crisis_tone',
    (payload: { crisisTone: CrisisToneMode }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = setCrisisTone(room, meta.playerId, payload.crisisTone);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on(
    'room:crisis_severity',
    (payload: { crisisSeverity: CrisisSeverityMode }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = setCrisisSeverity(room, meta.playerId, payload.crisisSeverity);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on('room:add_bot', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = addBot(room, meta.playerId, Date.now());
    if (res.ok) broadcastRoomState(room);
    cb?.(res);
  });

  socket.on(
    'room:remove_bot',
    (payload: { botId: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = removeBot(room, meta.playerId, payload?.botId || '', Date.now());
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on('room:leave', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    socketMetaMap.delete(socket.id);
    if (meta?.roomCode && meta?.playerId) {
      socket.leave(meta.roomCode);
      const existing = roomManager.get(meta.roomCode);
      if (existing) {
        existing.voiceParticipantIds = existing.voiceParticipantIds.filter(
          (id) => id !== meta.playerId
        );
        socket.to(meta.roomCode).emit('voice:peer_left', { playerId: meta.playerId });
      }
      const room = roomManager.leave(meta.roomCode, meta.playerId);
      if (room) {
        broadcastRoomState(room);
      } else {
        timerManager.clear(meta.roomCode);
        botManager.clear(meta.roomCode);
      }
    }
    cb?.({ ok: true });
  });

  socket.on(
    'room:country',
    (
      payload: { countryId: CountryId; customName?: string },
      cb?: (res: ActionResult) => void
    ) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = selectCountry(room, meta.playerId, payload.countryId, payload.customName);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on(
    'room:character',
    (payload: { characterId: CharacterId }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = selectCharacter(room, meta.playerId, payload.characterId);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on('room:randomize_countries', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = randomizeCountries(room, meta.playerId, Date.now());
    if (res.ok) broadcastRoomState(room);
    cb?.(res);
  });

  socket.on('room:start', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = startGame(room, meta.playerId, Date.now());
    if (res.ok) {
      syncRoomAutomation(room);
      broadcastRoomState(room);
    }
    cb?.(res);
  });

  socket.on(
    'game:proposal',
    (payload: { text: string; tone: ProposalTone }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = submitProposal(room, meta.playerId, payload.text, payload.tone);
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:shortlist',
    (payload: { proposalIds: string[] }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = submitShortlistVote(room, meta.playerId, payload.proposalIds);
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:vote',
    (payload: { proposalId: string; choice: VoteChoice }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = submitVote(room, meta.playerId, payload.proposalId, payload.choice);
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:award',
    (payload: { targetPlayerId: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = submitAwardVote(room, meta.playerId, payload.targetPlayerId);
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:schemer_award',
    (payload: { targetPlayerId: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = submitSchemerVote(room, meta.playerId, payload.targetPlayerId);
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on('game:vote_extend_time', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = voteExtendTime(room, meta.playerId, Date.now());
    if (res.ok) {
      if (res.extended) syncRoomAutomation(room);
      broadcastRoomState(room);
    }
    cb?.(res);
  });

  socket.on('game:vote_skip_phase', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = voteSkipPhase(room, meta.playerId, Date.now());
    if (res.ok) {
      if (res.skipped) syncRoomAutomation(room);
      broadcastRoomState(room);
    }
    cb?.(res);
  });

  socket.on(
    'game:share_note',
    (payload: { toId: string; text: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = shareNoteWithAlly(room, meta.playerId, payload.toId, payload.text, Date.now());
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  // WebRTC Sesli Konuşma Sinyalleme
  socket.on('voice:join', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    if (!room.voiceParticipantIds.includes(meta.playerId)) {
      room.voiceParticipantIds.push(meta.playerId);
    }
    const peerIds = room.voiceParticipantIds.filter((id) => id !== meta.playerId);
    socket.to(room.code).emit('voice:peer_joined', { playerId: meta.playerId });
    broadcastRoomState(room);
    cb?.({ ok: true, peerIds });
  });

  socket.on('voice:leave', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    room.voiceParticipantIds = room.voiceParticipantIds.filter((id) => id !== meta.playerId);
    socket.to(room.code).emit('voice:peer_left', { playerId: meta.playerId });
    broadcastRoomState(room);
    cb?.({ ok: true });
  });

  socket.on(
    'voice:signal',
    (payload: { toPlayerId: string; signal: unknown }) => {
      const meta = socketMetaMap.get(socket.id);
      if (!meta?.roomCode || !meta?.playerId || !payload?.toPlayerId) return;
      for (const [targetSocketId, targetMeta] of socketMetaMap.entries()) {
        if (targetMeta.roomCode === meta.roomCode && targetMeta.playerId === payload.toPlayerId) {
          io.to(targetSocketId).emit('voice:signal', {
            fromPlayerId: meta.playerId,
            signal: payload.signal,
          });
        }
      }
    }
  );

  socket.on(
    'game:card',
    (
      payload: {
        cardId: string;
        type?: CardType;
        proposalId?: string;
        targetPlayerId?: string;
        text?: string;
      },
      cb?: (res: ActionResult) => void
    ) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = playCard(room, meta.playerId, payload.cardId, payload, Date.now());
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:power',
    (payload: { targetPlayerId?: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = useCountryActivePower(room, meta.playerId, payload?.targetPlayerId, Date.now());
      if (res.ok) {
        maybeAutoAdvance(room);
        broadcastRoomState(room);
      }
      cb?.(res);
    }
  );

  socket.on(
    'game:whisper',
    (payload: { toId: string; text: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = sendWhisper(room, meta.playerId, payload.toId, payload.text, Date.now());
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on(
    'game:pact_propose',
    (payload: { toId: string }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = proposePact(room, meta.playerId, payload.toId);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on(
    'game:pact_respond',
    (payload: { pactId: string; accept: boolean }, cb?: (res: ActionResult) => void) => {
      const meta = socketMetaMap.get(socket.id);
      const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
      if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
      const res = respondPact(room, meta.playerId, payload.pactId, payload.accept);
      if (res.ok) broadcastRoomState(room);
      cb?.(res);
    }
  );

  socket.on('host:bonus_time', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const res = addBonusTime(room, meta.playerId, 30, Date.now());
    if (res.ok) {
      syncRoomAutomation(room);
      broadcastRoomState(room);
    }
    cb?.(res);
  });

  socket.on('host:next_phase', (_payload: unknown, cb?: (res: ActionResult) => void) => {
    const meta = socketMetaMap.get(socket.id);
    const room = meta?.roomCode ? roomManager.get(meta.roomCode) : undefined;
    if (!room || !meta?.playerId) return cb?.({ ok: false, error: 'Oda bulunamadı.' });
    const player = room.players.find((p) => p.id === meta.playerId);
    if (!player?.isHost) return cb?.({ ok: false, error: 'Sadece host fazı geçebilir.' });
    advancePhase(room, Date.now());
    syncRoomAutomation(room);
    broadcastRoomState(room);
    cb?.({ ok: true });
  });

  socket.on('disconnect', () => {
    const meta = socketMetaMap.get(socket.id);
    socketMetaMap.delete(socket.id);
    if (meta?.roomCode && meta?.playerId) {
      const room = roomManager.markDisconnected(meta.roomCode, meta.playerId);
      if (room) {
        room.voiceParticipantIds = room.voiceParticipantIds.filter(
          (id) => id !== meta.playerId
        );
        socket.to(room.code).emit('voice:peer_left', { playerId: meta.playerId });
        broadcastRoomState(room);
      }
    }
  });
});

// Production'da client/dist statik dosyalarını sun
const clientDistPath = path.resolve(__dirname, '../../client/dist');
if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
      return next();
    }
    res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

server.listen(PORT, () => {
  console.log(`KONSEY sunucusu http://localhost:${PORT} adresinde hazır.`);
});
