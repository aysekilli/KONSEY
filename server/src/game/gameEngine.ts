import { randomUUID } from 'node:crypto';
import {
  AGENDAS,
  AVATAR_BG_COLORS,
  CARDS,
  CHARACTERS,
  CHARACTER_MAP,
  COUNTRIES,
  COUNTRY_MAP,
  CRISES,
  createRandomAppearance,
  sanitizeAppearance,
  type ActionResult,
  type AgendaCategory,
  type AwardResult,
  type BulletinEntry,
  type CardType,
  type CharacterAppearance,
  type CharacterId,
  type ClientRoomState,
  type CountryId,
  type CrisisItem,
  type CrisisSeverityMode,
  type CrisisToneMode,
  type EventLogItem,
  type GameMode,
  type IntelReveal,
  type PactRecord,
  type Phase,
  type PlayerAgenda,
  type PlayerCard,
  type ProposalItem,
  type ProposalTone,
  type PublicPlayer,
  type RevealedPlayerEndgame,
  type RoomPublicState,
  type SharedNoteItem,
  type VoteChoice,
  type WhisperMessage,
  type WorldMeters,
} from '@konsey/shared';

export interface InternalPlayer {
  id: string;
  sessionToken: string;
  name: string;
  isHost: boolean;
  isBot: boolean;
  connected: boolean;
  countryId: CountryId | null;
  customCountryName: string | null;
  characterId: CharacterId | null;
  characterAppearance: CharacterAppearance;
  score: number;
  agendas: PlayerAgenda[];
  cards: PlayerCard[];
  intelReveals: IntelReveal[];
  pointOfOrderUntil: number | null;
  cardsLockedThisRound: boolean;
  activePowerUsed: boolean;
  doubleVoteActive: boolean;
  exemptActive: boolean;
  forcedAbstainThisRound: boolean;
  firstPactBonusUsedRound: number;
}

export interface InternalProposal {
  id: string;
  authorId: string;
  authorCountryName: string;
  authorFlag: string;
  text: string;
  tone: ProposalTone;
  isFallback?: boolean;
  shortlisted: boolean;
  shortlistVoterIds: string[];
  amendments: Array<{
    id: string;
    authorId: string;
    authorCountryName: string;
    text: string;
  }>;
  votes: Record<string, VoteChoice>;
  vetoedBy: { playerId: string; countryName: string } | null;
  passed: boolean | null;
  yesWeight: number;
  noWeight: number;
  abstainCount: number;
  votesRevealed?: ProposalItem['votesRevealed'];
}

export interface InternalRoom {
  code: string;
  mode: GameMode;
  crisisTone: CrisisToneMode;
  crisisSeverity: CrisisSeverityMode;
  phase: Phase;
  round: number;
  maxRounds: number;
  phaseEndsAt: number | null;
  worldMeters: WorldMeters | null;
  usedCrisisIds: string[];
  currentCrisis: CrisisItem | null;
  players: InternalPlayer[];
  proposals: InternalProposal[];
  shortlistSelections: Record<string, string[]>;
  awardVotes: Record<string, string>;
  schemerVotes: Record<string, string>;
  extendTimeVotes: string[];
  skipPhaseVotes: string[];
  bulletins: BulletinEntry[];
  lastAward: AwardResult | null;
  whispers: WhisperMessage[];
  pacts: PactRecord[];
  sharedNotes: SharedNoteItem[];
  voiceParticipantIds: string[];
  eventLog: EventLogItem[];
  passedArchive: RoomPublicState['passedArchive'];
  endgameReveal?: RevealedPlayerEndgame[];
}

export const PHASE_DURATIONS_MS: Record<GameMode, Partial<Record<Phase, number>>> = {
  short: {
    WORLD_INTRO: 60_000,
    CRISIS_BRIEFING: 30_000,
    PROPOSAL: 90_000,
    SHORTLIST: 30_000,
    CAUCUS: 300_000,
    VOTING: 60_000,
    BULLETIN_AWARD: 40_000,
  },
  long: {
    WORLD_INTRO: 90_000,
    CRISIS_BRIEFING: 35_000,
    PROPOSAL: 120_000,
    SHORTLIST: 35_000,
    CAUCUS: 300_000,
    VOTING: 75_000,
    BULLETIN_AWARD: 45_000,
  },
};

function clampMeter(val: number): number {
  return Math.max(0, Math.min(100, val));
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getDisplayCountry(p: InternalPlayer): { name: string; flag: string } {
  if (!p.countryId) return { name: 'Ülke Seçilmedi', flag: '🏳️' };
  const tpl = COUNTRY_MAP[p.countryId];
  return {
    name: p.customCountryName?.trim() || tpl.name,
    flag: tpl.flag,
  };
}

function addLog(
  room: InternalRoom,
  text: string,
  tone: EventLogItem['tone'] = 'info',
  now = Date.now()
): void {
  room.eventLog.unshift({
    id: randomUUID(),
    timestamp: now,
    text,
    tone,
  });
  if (room.eventLog.length > 40) {
    room.eventLog.length = 40;
  }
}

export function createRoom(
  code: string,
  hostName: string,
  now = Date.now(),
  characterAppearance?: Partial<CharacterAppearance> | null
): {
  room: InternalRoom;
  hostPlayer: InternalPlayer;
} {
  const trimmed = hostName.trim().slice(0, 24) || 'Başkan';
  const hostPlayer: InternalPlayer = {
    id: randomUUID(),
    sessionToken: randomUUID(),
    name: trimmed,
    isHost: true,
    isBot: false,
    connected: true,
    countryId: null,
    customCountryName: null,
    characterId: CHARACTERS[0].id,
    characterAppearance: sanitizeAppearance(characterAppearance),
    score: 0,
    agendas: [],
    cards: [],
    intelReveals: [],
    pointOfOrderUntil: null,
    cardsLockedThisRound: false,
    activePowerUsed: false,
    doubleVoteActive: false,
    exemptActive: false,
    forcedAbstainThisRound: false,
    firstPactBonusUsedRound: 0,
  };

  const room: InternalRoom = {
    code: code.toUpperCase(),
    mode: 'short',
    crisisTone: 'funny',
    crisisSeverity: 'normal',
    phase: 'LOBBY',
    round: 0,
    maxRounds: 3,
    phaseEndsAt: null,
    worldMeters: null,
    usedCrisisIds: [],
    currentCrisis: null,
    players: [hostPlayer],
    proposals: [],
    shortlistSelections: {},
    awardVotes: {},
    schemerVotes: {},
    extendTimeVotes: [],
    skipPhaseVotes: [],
    bulletins: [],
    lastAward: null,
    whispers: [],
    pacts: [],
    sharedNotes: [],
    voiceParticipantIds: [],
    eventLog: [],
    passedArchive: [],
  };

  addLog(room, `${trimmed} Genel Kurul oturumunu açtı.`, 'info', now);
  return { room, hostPlayer };
}

export function joinRoom(
  room: InternalRoom,
  playerName: string,
  now = Date.now(),
  characterAppearance?: Partial<CharacterAppearance> | null
): { ok: boolean; error?: string; player?: InternalPlayer } {
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Oturum çoktan başladı.' };
  }
  if (room.players.length >= 10) {
    return { ok: false, error: 'Oda dolu (maksimum 10 delege).' };
  }
  const trimmed = playerName.trim().slice(0, 24) || `Delege ${room.players.length + 1}`;
  const player: InternalPlayer = {
    id: randomUUID(),
    sessionToken: randomUUID(),
    name: trimmed,
    isHost: false,
    isBot: false,
    connected: true,
    countryId: null,
    customCountryName: null,
    characterId: CHARACTERS[room.players.length % CHARACTERS.length].id,
    characterAppearance: sanitizeAppearance(characterAppearance),
    score: 0,
    agendas: [],
    cards: [],
    intelReveals: [],
    pointOfOrderUntil: null,
    cardsLockedThisRound: false,
    activePowerUsed: false,
    doubleVoteActive: false,
    exemptActive: false,
    forcedAbstainThisRound: false,
    firstPactBonusUsedRound: 0,
  };
  room.players.push(player);
  addLog(room, `${trimmed} salona katıldı.`, 'info', now);
  return { ok: true, player };
}

export function setGameMode(room: InternalRoom, playerId: string, mode: GameMode): ActionResult {
  const player = room.players.find((p) => p.id === playerId);
  if (!player?.isHost) return { ok: false, error: 'Sadece host modu değiştirebilir.' };
  if (room.phase !== 'LOBBY') return { ok: false, error: 'Oyun başladıktan sonra mod değişmez.' };
  room.mode = mode;
  room.maxRounds = mode === 'short' ? 3 : 6;
  return { ok: true };
}

export function setCrisisTone(
  room: InternalRoom,
  playerId: string,
  crisisTone: CrisisToneMode
): ActionResult {
  const player = room.players.find((p) => p.id === playerId);
  if (!player?.isHost) return { ok: false, error: 'Sadece host kriz modunu değiştirebilir.' };
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Oyun başladıktan sonra kriz modu değişmez.' };
  }
  if (crisisTone !== 'funny' && crisisTone !== 'serious') {
    return { ok: false, error: 'Geçersiz kriz modu.' };
  }
  room.crisisTone = crisisTone;
  return { ok: true };
}

export function setCrisisSeverity(
  room: InternalRoom,
  playerId: string,
  crisisSeverity: CrisisSeverityMode
): ActionResult {
  const player = room.players.find((p) => p.id === playerId);
  if (!player?.isHost) return { ok: false, error: 'Sadece host kriz seviyesini değiştirebilir.' };
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Oyun başladıktan sonra kriz seviyesi değişmez.' };
  }
  if (crisisSeverity !== 'simple' && crisisSeverity !== 'normal' && crisisSeverity !== 'extreme') {
    return { ok: false, error: 'Geçersiz kriz seviyesi.' };
  }
  room.crisisSeverity = crisisSeverity;
  return { ok: true };
}

const BOT_NAMES = [
  'Büyükelçi Atlas',
  'Müsteşar Defne',
  'Ataşe Poyraz',
  'Konsolos Mira',
  'Elçi Kaan',
  'Sefir Selin',
  'Delege Bora',
  'Başkatip İrem',
  'Temsilci Arda',
  'Sözcü Deniz',
];

export function addBot(
  room: InternalRoom,
  playerId: string,
  now = Date.now()
): ActionResult & { botId?: string } {
  const host = room.players.find((p) => p.id === playerId);
  if (!host?.isHost) return { ok: false, error: 'Sadece host bot ekleyebilir.' };
  if (room.phase !== 'LOBBY') return { ok: false, error: 'Sadece lobide bot eklenebilir.' };
  if (room.players.length >= 10) {
    return { ok: false, error: 'Oda dolu (maksimum 10 delege).' };
  }

  const usedNames = new Set(room.players.map((p) => p.name));
  const botName =
    BOT_NAMES.find((n) => !usedNames.has(n)) ?? `Bot Delege ${room.players.length + 1}`;

  const usedCountries = new Set(room.players.map((p) => p.countryId).filter(Boolean));
  const freeCountries = shuffle(COUNTRIES.map((c) => c.id).filter((id) => !usedCountries.has(id)));
  const countryId = freeCountries[0] ?? null;

  const usedChars = new Set(room.players.map((p) => p.characterId).filter(Boolean));
  const freeChars = shuffle(CHARACTERS.map((c) => c.id).filter((id) => !usedChars.has(id)));
  const characterId = freeChars[0] ?? CHARACTERS[room.players.length % CHARACTERS.length].id;

  const bot: InternalPlayer = {
    id: randomUUID(),
    sessionToken: randomUUID(),
    name: botName,
    isHost: false,
    isBot: true,
    connected: true,
    countryId,
    customCountryName: null,
    characterId,
    characterAppearance: createRandomAppearance(),
    score: 0,
    agendas: [],
    cards: [],
    intelReveals: [],
    pointOfOrderUntil: null,
    cardsLockedThisRound: false,
    activePowerUsed: false,
    doubleVoteActive: false,
    exemptActive: false,
    forcedAbstainThisRound: false,
    firstPactBonusUsedRound: 0,
  };

  room.players.push(bot);
  const c = getDisplayCountry(bot);
  addLog(room, `${bot.name} (${c.flag} ${c.name}) bot olarak salona katıldı.`, 'info', now);
  return { ok: true, botId: bot.id };
}

export function removeBot(
  room: InternalRoom,
  playerId: string,
  botId: string,
  now = Date.now()
): ActionResult {
  const host = room.players.find((p) => p.id === playerId);
  if (!host?.isHost) return { ok: false, error: 'Sadece host bot çıkarabilir.' };
  if (room.phase !== 'LOBBY') return { ok: false, error: 'Oyun başladıktan sonra bot çıkarılamaz.' };

  const target = room.players.find((p) => p.id === botId && p.isBot);
  if (!target) return { ok: false, error: 'Bot bulunamadı.' };

  room.players = room.players.filter((p) => p.id !== botId);
  addLog(room, `${target.name} salondan çıkarıldı.`, 'info', now);
  return { ok: true };
}

export function selectCountry(
  room: InternalRoom,
  playerId: string,
  countryId: CountryId,
  customName?: string
): ActionResult {
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Ülke seçimi sadece lobide yapılabilir.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (!COUNTRY_MAP[countryId]) return { ok: false, error: 'Geçersiz ülke.' };

  const takenByOther = room.players.some(
    (p) => p.id !== playerId && p.countryId === countryId
  );
  if (takenByOther) {
    return { ok: false, error: 'Bu ülke başka bir delege tarafından seçildi.' };
  }

  player.countryId = countryId;
  const cleanedCustom = customName?.trim().slice(0, 32);
  player.customCountryName = cleanedCustom ? cleanedCustom : null;
  return { ok: true };
}

export function selectCharacter(
  room: InternalRoom,
  playerId: string,
  characterId: CharacterId
): ActionResult {
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Karakter seçimi sadece lobide yapılabilir.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (!CHARACTER_MAP[characterId]) return { ok: false, error: 'Geçersiz karakter.' };
  player.characterId = characterId;
  return { ok: true };
}

export function randomizeCountries(
  room: InternalRoom,
  playerId: string,
  now = Date.now()
): ActionResult {
  if (room.phase !== 'LOBBY') {
    return { ok: false, error: 'Ülkeler sadece lobide rastgele dağıtılabilir.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player?.isHost) {
    return { ok: false, error: 'Sadece host ülkeleri rastgele dağıtabilir.' };
  }

  const pool = shuffle(COUNTRIES.map((c) => c.id));
  for (let i = 0; i < room.players.length; i++) {
    room.players[i].countryId = pool[i % pool.length];
    room.players[i].customCountryName = null;
  }
  addLog(room, 'Ülkeler tüm delegelere rastgele dağıtıldı.', 'info', now);
  return { ok: true };
}

function dealCardsForPlayer(mode: GameMode): PlayerCard[] {
  if (mode === 'short') {
    const pool: CardType[] = ['VETO', 'AMENDMENT', 'POINT_OF_ORDER'];
    const picked = shuffle(pool).slice(0, 2);
    return picked.map((type) => ({ id: randomUUID(), type, used: false }));
  }
  return [
    { id: randomUUID(), type: 'VETO', used: false },
    { id: randomUUID(), type: 'AMENDMENT', used: false },
    { id: randomUUID(), type: 'POINT_OF_ORDER', used: false },
    { id: randomUUID(), type: 'LOBBY_INTEL', used: false },
  ];
}

function dealAgendasForGame(room: InternalRoom): void {
  const isLong = room.mode === 'long';
  const eligible = AGENDAS.filter((a) => isLong || !a.longModeOnly);
  const countPerPlayer = isLong ? 2 : 1;

  for (const player of room.players) {
    const others = room.players.filter((p) => p.id !== player.id);
    const chosen = shuffle(eligible).slice(0, countPerPlayer);
    player.agendas = chosen.map((tpl) => {
      let targetPlayerId: string | undefined;
      let description = tpl.description;
      if (tpl.conditionType === 'vote_target_fail' && others.length > 0) {
        const target = others[Math.floor(Math.random() * others.length)];
        targetPlayerId = target.id;
        const c = getDisplayCountry(target);
        description = `${c.flag} ${c.name} ülkesinin bir önergesi oylamada reddedilsin veya vetolansın.`;
      }
      return {
        id: randomUUID(),
        templateId: tpl.id,
        category: tpl.category,
        conditionType: tpl.conditionType,
        title: tpl.title,
        description,
        points: tpl.points,
        targetPlayerId,
        targetWord: tpl.targetWord,
        targetTone: tpl.targetTone,
        meterKey: tpl.meterKey,
        meterOperator: tpl.meterOperator,
        meterValue: tpl.meterValue,
        requiredCount: tpl.requiredCount,
        completed: false,
      };
    });
  }
}

function pickNextCrisis(room: InternalRoom): CrisisItem {
  const wantSummit = room.mode === 'long' && room.round === 4;
  let pool = CRISES.filter(
    (c) =>
      c.toneMode === room.crisisTone &&
      c.severity === room.crisisSeverity &&
      c.isSummit === wantSummit &&
      !room.usedCrisisIds.includes(c.id)
  );
  if (pool.length === 0) {
    pool = CRISES.filter(
      (c) =>
        c.toneMode === room.crisisTone &&
        c.severity === room.crisisSeverity &&
        c.isSummit === wantSummit
    );
  }
  if (pool.length === 0) {
    pool = CRISES.filter(
      (c) =>
        c.toneMode === room.crisisTone &&
        c.severity === room.crisisSeverity &&
        !room.usedCrisisIds.includes(c.id)
    );
  }
  if (pool.length === 0) {
    pool = CRISES.filter((c) => c.toneMode === room.crisisTone && c.isSummit === wantSummit);
  }
  const picked = pool[Math.floor(Math.random() * pool.length)];
  room.usedCrisisIds.push(picked.id);
  return picked;
}

function startRound(room: InternalRoom, now: number): void {
  room.round += 1;
  room.proposals = [];
  room.shortlistSelections = {};
  room.awardVotes = {};
  room.schemerVotes = {};
  room.extendTimeVotes = [];
  room.skipPhaseVotes = [];
  room.lastAward = null;

  for (const p of room.players) {
    p.pointOfOrderUntil = null;
    p.cardsLockedThisRound = false;
    p.doubleVoteActive = false;
    p.exemptActive = false;
    p.forcedAbstainThisRound = false;
  }

  room.currentCrisis = pickNextCrisis(room);
  room.phase = 'CRISIS_BRIEFING';
  room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].CRISIS_BRIEFING ?? 15_000);
  addLog(
    room,
    `Tur ${room.round}/${room.maxRounds}: ${room.currentCrisis.code} — ${room.currentCrisis.title}`,
    room.currentCrisis.isSummit ? 'stamp' : 'info',
    now
  );
}

export function startGame(room: InternalRoom, playerId: string, now = Date.now()): ActionResult {
  const host = room.players.find((p) => p.id === playerId);
  if (!host?.isHost) return { ok: false, error: 'Sadece host oturumu başlatabilir.' };
  if (room.phase !== 'LOBBY') return { ok: false, error: 'Oyun zaten başladı.' };
  if (room.players.length < 3) {
    return { ok: false, error: 'Başlamak için en az 3 delege gerekir.' };
  }

  // Ülke seçmeyenlere boşta kalan ülkelerden otomatik ata
  const usedIds = new Set(room.players.map((p) => p.countryId).filter(Boolean));
  const available = shuffle(COUNTRIES.map((c) => c.id).filter((id) => !usedIds.has(id)));
  const bgPool = shuffle(AVATAR_BG_COLORS);
  for (let i = 0; i < room.players.length; i++) {
    const p = room.players[i];
    if (!p.countryId) {
      p.countryId = available.pop() ?? 'alpinya';
    }
    if (!p.characterId) {
      p.characterId = CHARACTERS[0].id;
    }
    p.characterAppearance = {
      ...p.characterAppearance,
      bgColor: bgPool[i % bgPool.length],
    };
    p.score = 0;
    p.cards = dealCardsForPlayer(room.mode);
    p.intelReveals = [];
    p.activePowerUsed = false;
    p.firstPactBonusUsedRound = 0;
  }

  room.maxRounds = room.mode === 'short' ? 3 : 6;
  room.round = 0;
  room.worldMeters = room.mode === 'long' ? { peace: 50, economy: 50, chaos: 50 } : null;
  room.usedCrisisIds = [];
  room.bulletins = [];
  room.whispers = [];
  room.pacts = [];
  room.sharedNotes = [];
  room.passedArchive = [];
  room.extendTimeVotes = [];
  room.skipPhaseVotes = [];
  room.endgameReveal = undefined;

  dealAgendasForGame(room);
  room.currentCrisis = null;
  room.phase = 'WORLD_INTRO';
  room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].WORLD_INTRO ?? 45_000);
  addLog(
    room,
    'Dünya Durum Brifingi açıldı. Delegeler ülkelerin güncel hallerini inceliyor.',
    'info',
    now
  );
  return { ok: true };
}

export function submitProposal(
  room: InternalRoom,
  playerId: string,
  text: string,
  tone: ProposalTone
): ActionResult {
  if (room.phase !== 'PROPOSAL') {
    return { ok: false, error: 'Şu an önerge yazma aşamasında değiliz.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (room.proposals.some((pr) => pr.authorId === playerId)) {
    return { ok: false, error: 'Bu tur zaten bir önerge sundun.' };
  }
  const cleaned = text.trim().slice(0, 220);
  if (cleaned.length < 3) {
    return { ok: false, error: 'Önerge en az 3 karakter olmalı.' };
  }
  const c = getDisplayCountry(player);
  room.proposals.push({
    id: randomUUID(),
    authorId: player.id,
    authorCountryName: c.name,
    authorFlag: c.flag,
    text: cleaned,
    tone,
    shortlisted: false,
    shortlistVoterIds: [],
    amendments: [],
    votes: {},
    vetoedBy: null,
    passed: null,
    yesWeight: 0,
    noWeight: 0,
    abstainCount: 0,
  });
  return { ok: true };
}

export function submitShortlistVote(
  room: InternalRoom,
  playerId: string,
  proposalIds: string[]
): ActionResult {
  if (room.phase !== 'SHORTLIST') {
    return { ok: false, error: 'Eleme oylaması aktif değil.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };

  const unique = Array.from(new Set(proposalIds)).filter((id) =>
    room.proposals.some((p) => p.id === id)
  );
  if (unique.length === 0 || unique.length > 2) {
    return { ok: false, error: '1 veya 2 önerge seçmelisin.' };
  }
  room.shortlistSelections[playerId] = unique;
  return { ok: true };
}

export function submitVote(
  room: InternalRoom,
  playerId: string,
  proposalId: string,
  choice: VoteChoice
): ActionResult {
  if (room.phase !== 'VOTING') {
    return { ok: false, error: 'Oylama aşamasında değiliz.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  const proposal = room.proposals.find((p) => p.id === proposalId && p.shortlisted);
  if (!proposal) return { ok: false, error: 'Gündem önergesi bulunamadı.' };
  if (proposal.vetoedBy) return { ok: false, error: 'Bu önerge VETO edildi.' };

  proposal.votes[playerId] = player.forcedAbstainThisRound ? 'ABSTAIN' : choice;
  return { ok: true };
}

export function submitAwardVote(
  room: InternalRoom,
  playerId: string,
  targetPlayerId: string
): ActionResult {
  if (room.phase !== 'BULLETIN_AWARD') {
    return { ok: false, error: 'Ödül oylaması şu an açık değil.' };
  }
  if (playerId === targetPlayerId) {
    return { ok: false, error: 'Kendine oy veremezsin.' };
  }
  const target = room.players.find((p) => p.id === targetPlayerId);
  if (!target) return { ok: false, error: 'Hedef delege bulunamadı.' };
  room.awardVotes[playerId] = targetPlayerId;
  return { ok: true };
}

export function submitSchemerVote(
  room: InternalRoom,
  playerId: string,
  targetPlayerId: string
): ActionResult {
  if (room.phase !== 'BULLETIN_AWARD') {
    return { ok: false, error: 'Ödül oylaması şu an açık değil.' };
  }
  if (playerId === targetPlayerId) {
    return { ok: false, error: 'Kendine oy veremezsin.' };
  }
  const target = room.players.find((p) => p.id === targetPlayerId);
  if (!target) return { ok: false, error: 'Hedef delege bulunamadı.' };
  room.schemerVotes[playerId] = targetPlayerId;
  return { ok: true };
}

function getHumanVoteThreshold(room: InternalRoom): number {
  const connectedHumans = room.players.filter((p) => !p.isBot && p.connected);
  return Math.max(1, Math.ceil(connectedHumans.length / 2));
}

export function voteExtendTime(
  room: InternalRoom,
  playerId: string,
  now = Date.now()
): ActionResult & { extended?: boolean } {
  if (!room.phaseEndsAt || room.phase === 'LOBBY' || room.phase === 'GAME_OVER') {
    return { ok: false, error: 'Bu fazda süre oylaması yapılamaz.' };
  }
  const player = room.players.find((p) => p.id === playerId && !p.isBot);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (!player.isHost) {
    return { ok: false, error: 'Sadece host süre ekleyebilir.' };
  }

  room.phaseEndsAt = Math.max(now, room.phaseEndsAt) + 60_000;
  room.extendTimeVotes = [];
  addLog(room, 'HOST KARARI: Süreye +60 sn eklendi!', 'success', now);
  return { ok: true, extended: true };
}

export function voteSkipPhase(
  room: InternalRoom,
  playerId: string,
  now = Date.now()
): ActionResult & { skipped?: boolean } {
  if (
    room.phase !== 'WORLD_INTRO' &&
    room.phase !== 'CRISIS_BRIEFING' &&
    room.phase !== 'CAUCUS'
  ) {
    return { ok: false, error: 'Bu fazda erken geçiş oylaması yapılamaz.' };
  }
  const player = room.players.find((p) => p.id === playerId && !p.isBot);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };

  if (room.skipPhaseVotes.includes(playerId)) {
    room.skipPhaseVotes = room.skipPhaseVotes.filter((id) => id !== playerId);
    return { ok: true, skipped: false };
  }

  room.skipPhaseVotes.push(playerId);
  const needed = getHumanVoteThreshold(room);
  if (room.skipPhaseVotes.length >= needed) {
    addLog(room, 'OYLAMA KABUL EDİLDİ: Bir sonraki aşamaya geçiliyor.', 'info', now);
    advancePhase(room, now);
    return { ok: true, skipped: true };
  }
  return { ok: true, skipped: false };
}

export function shareNoteWithAlly(
  room: InternalRoom,
  fromId: string,
  toId: string,
  text: string,
  now = Date.now()
): ActionResult {
  if (room.phase === 'LOBBY' || room.phase === 'GAME_OVER') {
    return { ok: false, error: 'Not paylaşımı sadece oyun sırasında açıktır.' };
  }
  const from = room.players.find((p) => p.id === fromId);
  const to = room.players.find((p) => p.id === toId);
  if (!from || !to || fromId === toId) {
    return { ok: false, error: 'Geçersiz ittifak ortağı.' };
  }
  if (room.mode === 'long') {
    const hasPact = room.pacts.some(
      (pk) =>
        (pk.status === 'active' || pk.status === 'resolved') &&
        ((pk.fromId === fromId && pk.toId === toId) || (pk.fromId === toId && pk.toId === fromId))
    );
    if (!hasPact) {
      return {
        ok: false,
        error: 'Uzun modda not paylaşmak için önce Gizli Kulis üzerinden aktif bir pakt kurmalısın.',
      };
    }
  }
  const cleaned = text.trim().slice(0, 1000);
  if (cleaned.length < 2) {
    return { ok: false, error: 'Paylaşılacak not en az 2 karakter olmalı.' };
  }
  const c = getDisplayCountry(from);
  room.sharedNotes.unshift({
    id: randomUUID(),
    fromId,
    fromName: from.name,
    fromCountryName: c.name,
    fromCountryFlag: c.flag,
    toId,
    text: cleaned,
    timestamp: now,
  });
  if (room.sharedNotes.length > 50) {
    room.sharedNotes.length = 50;
  }
  return { ok: true };
}

export function playCard(
  room: InternalRoom,
  playerId: string,
  cardId: string,
  payload: { proposalId?: string; targetPlayerId?: string; text?: string },
  now = Date.now()
): ActionResult {
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (player.cardsLockedThisRound) {
    return { ok: false, error: 'Bu tur Usul İtirazı yediğin için kart kullanamazsın!' };
  }
  const card = player.cards.find((c) => c.id === cardId && !c.used);
  if (!card) return { ok: false, error: 'Kullanılabilir kart bulunamadı.' };

  const def = CARDS[card.type];
  if (def.longModeOnly && room.mode !== 'long') {
    return { ok: false, error: 'Bu kart sadece Uzun Modda oynanabilir.' };
  }
  if (!def.playablePhases.includes(room.phase)) {
    return { ok: false, error: `${def.name} bu fazda oynanamaz.` };
  }

  const actorCountry = getDisplayCountry(player);

  if (card.type === 'VETO') {
    const prop = room.proposals.find((p) => p.id === payload.proposalId && p.shortlisted);
    if (!prop) return { ok: false, error: 'Geçerli bir önerge seçmelisin.' };
    if (prop.vetoedBy) return { ok: false, error: 'Bu önerge zaten veto edilmiş.' };

    card.used = true;
    prop.vetoedBy = { playerId: player.id, countryName: actorCountry.name };
    prop.passed = false;
    if (player.countryId !== 'nordvar') {
      player.score -= 10;
    }
    addLog(
      room,
      `${actorCountry.flag} ${actorCountry.name}, "${prop.authorCountryName}" önergesini VETO etti!`,
      'stamp',
      now
    );
    return { ok: true };
  }

  if (card.type === 'AMENDMENT') {
    const prop = room.proposals.find((p) => p.id === payload.proposalId && p.shortlisted);
    if (!prop) return { ok: false, error: 'Geçerli bir önerge seçmelisin.' };
    const cleaned = payload.text?.trim().slice(0, 140) || '';
    if (cleaned.length < 3) return { ok: false, error: 'Ek madde en az 3 karakter olmalı.' };

    card.used = true;
    prop.amendments.push({
      id: randomUUID(),
      authorId: player.id,
      authorCountryName: actorCountry.name,
      text: cleaned,
    });
    addLog(
      room,
      `${actorCountry.flag} ${actorCountry.name}, "${prop.authorCountryName}" önergesine EK MADDE yapıştırdı.`,
      'warning',
      now
    );
    return { ok: true };
  }

  if (card.type === 'POINT_OF_ORDER') {
    const target = room.players.find((p) => p.id === payload.targetPlayerId);
    if (!target || target.id === player.id) {
      return { ok: false, error: 'Başka bir delege seçmelisin.' };
    }
    card.used = true;
    target.pointOfOrderUntil = now + 20_000;
    target.cardsLockedThisRound = true;
    const targetCountry = getDisplayCountry(target);
    addLog(
      room,
      `USUL İTİRAZI! ${actorCountry.flag} ${actorCountry.name} → ${targetCountry.flag} ${targetCountry.name} (20 sn savunma & kart kilidi)`,
      'stamp',
      now
    );
    return { ok: true };
  }

  if (card.type === 'LOBBY_INTEL') {
    const target = room.players.find((p) => p.id === payload.targetPlayerId);
    if (!target || target.id === player.id) {
      return { ok: false, error: 'Başka bir delege seçmelisin.' };
    }
    card.used = true;
    const targetCountry = getDisplayCountry(target);
    const categories: AgendaCategory[] = target.agendas.map((a) => a.category);
    player.intelReveals.push({
      targetPlayerId: target.id,
      targetCountryName: targetCountry.name,
      categories,
    });
    return { ok: true };
  }

  return { ok: false, error: 'Bilinmeyen kart tipi.' };
}

export function useCountryActivePower(
  room: InternalRoom,
  playerId: string,
  targetPlayerId?: string,
  now = Date.now()
): ActionResult {
  if (room.phase !== 'VOTING') {
    return { ok: false, error: 'Ülke özel gücü sadece Oylama fazında kullanılır.' };
  }
  const player = room.players.find((p) => p.id === playerId);
  if (!player) return { ok: false, error: 'Oyuncu bulunamadı.' };
  if (player.activePowerUsed) {
    return { ok: false, error: 'Özel gücünü bu oyunda zaten kullandın.' };
  }

  const c = getDisplayCountry(player);

  if (player.countryId === 'valoria') {
    player.activePowerUsed = true;
    player.doubleVoteActive = true;
    addLog(room, `${c.flag} ${c.name} Süper Güç Ağırlığını açtı (bu tur 2x oy)!`, 'warning', now);
    return { ok: true };
  }

  if (player.countryId === 'veldon') {
    player.activePowerUsed = true;
    player.exemptActive = true;
    player.score += 20;
    addLog(room, `${c.flag} ${c.name} Acil Çıkış Protokolü ilan etti (+20 puan, oylamadan muaf)!`, 'stamp', now);
    return { ok: true };
  }

  if (player.countryId === 'montclair') {
    const target = room.players.find((p) => p.id === targetPlayerId && p.id !== player.id);
    if (!target) return { ok: false, error: 'Hedef bir ülke seçmelisin.' };
    player.activePowerUsed = true;
    target.forcedAbstainThisRound = true;
    for (const prop of room.proposals) {
      if (prop.shortlisted && prop.votes[target.id]) {
        prop.votes[target.id] = 'ABSTAIN';
      }
    }
    const tc = getDisplayCountry(target);
    addLog(
      room,
      `${c.flag} ${c.name} Diplomatik Grev başlattı: ${tc.flag} ${tc.name} bu tur Çekimser!`,
      'stamp',
      now
    );
    return { ok: true };
  }

  return { ok: false, error: 'Ülkenin aktif bir gücü yok (pasif yetenek otomatik işler).' };
}

export function sendWhisper(
  room: InternalRoom,
  fromId: string,
  toId: string,
  text: string,
  now = Date.now()
): ActionResult {
  if (room.phase === 'LOBBY' || room.phase === 'GAME_OVER') {
    return { ok: false, error: 'Kulis sadece oyun sırasında açıktır.' };
  }
  const from = room.players.find((p) => p.id === fromId);
  const to = room.players.find((p) => p.id === toId);
  if (!from || !to || fromId === toId) {
    return { ok: false, error: 'Geçersiz alıcı.' };
  }
  const cleaned = text.trim().slice(0, 240);
  if (!cleaned) return { ok: false, error: 'Boş mesaj gönderilemez.' };

  room.whispers.push({
    id: randomUUID(),
    fromId,
    toId,
    text: cleaned,
    timestamp: now,
  });
  return { ok: true };
}

export function proposePact(room: InternalRoom, fromId: string, toId: string): ActionResult {
  if (room.mode !== 'long') {
    return { ok: false, error: 'Gizli Pakt sadece Uzun Modda mevcuttur.' };
  }
  if (room.phase !== 'CAUCUS') {
    return { ok: false, error: 'Pakt teklifleri Kulis aşamasında yapılır.' };
  }
  if (fromId === toId) return { ok: false, error: 'Kendinle pakt kuramazsın.' };
  const exists = room.pacts.some(
    (p) =>
      p.round === room.round &&
      (p.status === 'pending' || p.status === 'active') &&
      ((p.fromId === fromId && p.toId === toId) || (p.fromId === toId && p.toId === fromId))
  );
  if (exists) return { ok: false, error: 'Bu tura ait zaten bir pakt teklifiniz var.' };

  room.pacts.push({
    id: randomUUID(),
    fromId,
    toId,
    round: room.round,
    status: 'pending',
  });
  return { ok: true };
}

export function respondPact(
  room: InternalRoom,
  playerId: string,
  pactId: string,
  accept: boolean
): ActionResult {
  const pact = room.pacts.find((p) => p.id === pactId);
  if (!pact || pact.toId !== playerId || pact.status !== 'pending') {
    return { ok: false, error: 'Geçerli bir pakt teklifi bulunamadı.' };
  }
  pact.status = accept ? 'active' : 'rejected';

  if (accept) {
    for (const pid of [pact.fromId, pact.toId]) {
      const p = room.players.find((pl) => pl.id === pid);
      if (p && p.countryId === 'meridya' && p.firstPactBonusUsedRound !== room.round) {
        p.firstPactBonusUsedRound = room.round;
        p.score += 20;
      }
    }
  }
  return { ok: true };
}

function finalizeProposalsToCaucus(room: InternalRoom, now: number): void {
  if (room.proposals.length === 0) {
    room.proposals.push({
      id: randomUUID(),
      authorId: 'system',
      authorCountryName: 'Genel Sekreterlik',
      authorFlag: '🏛️',
      text: 'Hiçbir şey yapmayalım; kriz belki kendiliğinden çözülür.',
      tone: 'chaotic',
      isFallback: true,
      shortlisted: true,
      shortlistVoterIds: [],
      amendments: [],
      votes: {},
      vetoedBy: null,
      passed: null,
      yesWeight: 0,
      noWeight: 0,
      abstainCount: 0,
    });
  } else if (room.proposals.length <= 3) {
    for (const pr of room.proposals) {
      pr.shortlisted = true;
    }
  } else {
    // Kısa liste oylarını say
    const counts = new Map<string, number>();
    for (const pr of room.proposals) counts.set(pr.id, 0);
    for (const picks of Object.values(room.shortlistSelections)) {
      for (const id of picks) {
        counts.set(id, (counts.get(id) ?? 0) + 1);
      }
    }
    const sorted = [...room.proposals].sort(
      (a, b) => (counts.get(b.id) ?? 0) - (counts.get(a.id) ?? 0)
    );
    for (let i = 0; i < sorted.length; i++) {
      sorted[i].shortlisted = i < 3;
      sorted[i].shortlistVoterIds = Array.from({ length: counts.get(sorted[i].id) ?? 0 }, (_, idx) =>
        String(idx)
      );
    }
  }

  // Solaris pasifi: kendi önergesi gündeme girerse +15 puan
  for (const pr of room.proposals) {
    if (!pr.shortlisted || pr.isFallback) continue;
    const author = room.players.find((p) => p.id === pr.authorId);
    if (author && author.countryId === 'solaris') {
      author.score += 15;
    }
  }

  room.phase = 'CAUCUS';
  room.extendTimeVotes = [];
  room.skipPhaseVotes = [];
  room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].CAUCUS ?? 300_000);
}

function resolveVotingAndBuildBulletin(room: InternalRoom, now: number): void {
  const shortlisted = room.proposals.filter((p) => p.shortlisted);
  const summitMult = room.currentCrisis?.isSummit ? 2 : 1;
  let anyPassed = false;
  let anyRejected = false;

  const japanEarnedThisRound = new Map<string, number>();

  for (const prop of shortlisted) {
    if (prop.vetoedBy) {
      prop.passed = false;
      anyRejected = true;
      continue;
    }

    let yesW = 0;
    let noW = 0;
    let absC = 0;
    const revealed: ProposalItem['votesRevealed'] = [];

    for (const p of room.players) {
      const c = getDisplayCountry(p);
      if (p.exemptActive) {
        revealed.push({
          playerId: p.id,
          countryName: c.name,
          choice: 'ABSTAIN',
          weight: 0,
          exempt: true,
        });
        continue;
      }

      const rawChoice: VoteChoice = p.forcedAbstainThisRound
        ? 'ABSTAIN'
        : prop.votes[p.id] ?? 'ABSTAIN';
      const weight = p.doubleVoteActive ? 2 : 1;

      if (rawChoice === 'YES') yesW += weight;
      else if (rawChoice === 'NO') noW += weight;
      else {
        absC += 1;
        if (p.countryId === 'alpinya') {
          p.score += 15;
        }
      }

      revealed.push({
        playerId: p.id,
        countryName: c.name,
        choice: rawChoice,
        weight,
        forcedAbstain: p.forcedAbstainThisRound || undefined,
      });
    }

    prop.yesWeight = yesW;
    prop.noWeight = noW;
    prop.abstainCount = absC;
    prop.votesRevealed = revealed;
    prop.passed = yesW > noW;

    if (prop.passed) {
      anyPassed = true;
      const author = room.players.find((p) => p.id === prop.authorId);
      if (author) {
        author.score += 25 * summitMult;
      }
      // Zenova pasifi
      for (const p of room.players) {
        if (
          p.countryId === 'zenova' &&
          p.id !== prop.authorId &&
          !p.exemptActive &&
          prop.votes[p.id] === 'YES'
        ) {
          const cur = japanEarnedThisRound.get(p.id) ?? 0;
          if (cur < 30) {
            p.score += 15;
            japanEarnedThisRound.set(p.id, cur + 15);
          }
        }
      }
      // Arşive ekle
      room.passedArchive.push({
        round: room.round,
        crisisTitle: room.currentCrisis?.title ?? '',
        text: prop.text,
        amendments: prop.amendments.map((a) => a.text),
        authorCountryName: prop.authorCountryName,
      });
      // Uzun mod dünya göstergeleri
      if (room.worldMeters && room.currentCrisis) {
        const eff = room.currentCrisis.toneEffects[prop.tone];
        room.worldMeters.peace = clampMeter(room.worldMeters.peace + eff.peace * summitMult);
        room.worldMeters.economy = clampMeter(room.worldMeters.economy + eff.economy * summitMult);
        room.worldMeters.chaos = clampMeter(room.worldMeters.chaos + eff.chaos * summitMult);
      }
    } else {
      anyRejected = true;
    }
  }

  // Kragona pasifi
  if (anyRejected) {
    for (const p of room.players) {
      if (p.countryId === 'kragonia') {
        p.score += 15;
        if (room.worldMeters) {
          room.worldMeters.chaos = clampMeter(room.worldMeters.chaos + 10);
        }
      }
    }
  }

  // Uzun mod Gizli Pakt çözümü
  if (room.mode === 'long') {
    const activePacts = room.pacts.filter(
      (pk) => pk.round === room.round && pk.status === 'active'
    );
    for (const pact of activePacts) {
      const p1 = room.players.find((p) => p.id === pact.fromId);
      const p2 = room.players.find((p) => p.id === pact.toId);
      if (!p1 || !p2) continue;

      let betrayerId: string | undefined;
      for (const prop of shortlisted) {
        if (prop.authorId === p1.id && prop.votes[p2.id] === 'NO') {
          betrayerId = p2.id;
          break;
        }
        if (prop.authorId === p2.id && prop.votes[p1.id] === 'NO') {
          betrayerId = p1.id;
          break;
        }
      }

      if (betrayerId) {
        pact.status = 'betrayed';
        pact.betrayerId = betrayerId;
        const betrayer = room.players.find((p) => p.id === betrayerId);
        if (betrayer) {
          betrayer.score += 25;
          for (const ag of betrayer.agendas) {
            if (ag.conditionType === 'pact_betray' && !ag.completed) {
              ag.completed = true;
              betrayer.score += ag.points;
            }
          }
        }
        addLog(room, `İHANET! Bir gizli pakt oylamada bozuldu.`, 'stamp', now);
      } else {
        pact.status = 'resolved';
        p1.score += 20;
        p2.score += 20;
      }
    }
  }

  // Tur sonu Gizli Ajandaları değerlendir
  for (const player of room.players) {
    for (const ag of player.agendas) {
      if (ag.completed) continue;

      if (ag.conditionType === 'word' && ag.targetWord) {
        const needle = ag.targetWord.toLocaleLowerCase('tr-TR');
        const hit = shortlisted.some((prop) => {
          if (!prop.passed) return false;
          const fullText = [prop.text, ...prop.amendments.map((a) => a.text)]
            .join(' ')
            .toLocaleLowerCase('tr-TR');
          return fullText.includes(needle);
        });
        if (hit) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'vote_own_pass') {
        if (shortlisted.some((prop) => prop.passed && prop.authorId === player.id)) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'vote_none_pass') {
        if (!anyPassed) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'vote_target_fail' && ag.targetPlayerId) {
        if (
          shortlisted.some(
            (prop) => prop.authorId === ag.targetPlayerId && prop.passed === false
          )
        ) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'pact_count' && ag.requiredCount) {
        const partners = new Set<string>();
        for (const pk of room.pacts) {
          if (pk.status === 'resolved' || pk.status === 'betrayed' || pk.status === 'active') {
            if (pk.fromId === player.id) partners.add(pk.toId);
            if (pk.toId === player.id) partners.add(pk.fromId);
          }
        }
        if (partners.size >= ag.requiredCount) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'vote_minority') {
        const hit = shortlisted.some((prop) => {
          if (prop.vetoedBy || prop.passed === null) return false;
          const myVote = prop.votes[player.id];
          return (prop.passed && myVote === 'NO') || (!prop.passed && myVote === 'YES');
        });
        if (hit) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'veto_witness') {
        if (shortlisted.some((prop) => Boolean(prop.vetoedBy))) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'abstain_round') {
        const nonVetoed = shortlisted.filter((prop) => !prop.vetoedBy);
        if (
          nonVetoed.length > 0 &&
          !player.exemptActive &&
          nonVetoed.every((prop) => (prop.votes[player.id] ?? 'ABSTAIN') === 'ABSTAIN')
        ) {
          ag.completed = true;
          player.score += ag.points;
        }
      } else if (ag.conditionType === 'tone_pass' && ag.targetTone) {
        if (
          shortlisted.some(
            (prop) => prop.passed && prop.authorId === player.id && prop.tone === ag.targetTone
          )
        ) {
          ag.completed = true;
          player.score += ag.points;
        }
      }
    }
  }

  // Konsey Bülteni üret
  const crisis = room.currentCrisis;
  const passedCount = shortlisted.filter((p) => p.passed).length;
  const rejectedCount = shortlisted.length - passedCount;
  const pool =
    passedCount > 0
      ? crisis?.bulletinTemplates.passed ?? ['Genel Kurul yeni bir karar kabul etti.']
      : crisis?.bulletinTemplates.rejected ?? ['Genel Kurul hiçbir maddede uzlaşamadı.'];
  const summary = pool[Math.floor(Math.random() * pool.length)];

  room.bulletins.unshift({
    round: room.round,
    crisisCode: crisis?.code ?? 'KK-000',
    crisisTitle: crisis?.title ?? 'Genel Kurul',
    headline:
      passedCount > 0
        ? `KONSEY KARARI KABUL EDİLDİ (${passedCount} Madde)`
        : 'GENEL KURUL KİLİTLENDİ — KARAR ÇIKMADI',
    summary,
    passedCount,
    rejectedCount,
  });

  room.phase = 'BULLETIN_AWARD';
  room.extendTimeVotes = [];
  room.skipPhaseVotes = [];
  room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].BULLETIN_AWARD ?? 40_000);
}

function finalizeAwardAndEndRound(room: InternalRoom, now: number): void {
  const tally: Record<string, number> = {};
  for (const targetId of Object.values(room.awardVotes)) {
    tally[targetId] = (tally[targetId] ?? 0) + 1;
  }

  let maxVotes = 0;
  for (const count of Object.values(tally)) {
    if (count > maxVotes) maxVotes = count;
  }

  const winnerIds =
    maxVotes > 0
      ? Object.entries(tally)
          .filter(([, c]) => c === maxVotes)
          .map(([id]) => id)
      : [];

  for (const wId of winnerIds) {
    const p = room.players.find((pl) => pl.id === wId);
    if (p) p.score += 20;
  }

  // Aurelia pasifi: aldığı her oy ekstra +10 puan
  for (const p of room.players) {
    if (p.countryId === 'aurelia' && tally[p.id]) {
      p.score += tally[p.id] * 10;
    }
  }

  room.lastAward = {
    round: room.round,
    winnerIds,
    winnerNames: winnerIds.map((id) => {
      const p = room.players.find((pl) => pl.id === id);
      return p ? getDisplayCountry(p).name : '';
    }),
    votes: tally,
  };

  // İkinci ödül oylaması: Gecenin Kulis Kurdu (+15 puan)
  const schemerTally: Record<string, number> = {};
  for (const targetId of Object.values(room.schemerVotes)) {
    schemerTally[targetId] = (schemerTally[targetId] ?? 0) + 1;
  }
  let maxSchemerVotes = 0;
  for (const c of Object.values(schemerTally)) {
    if (c > maxSchemerVotes) maxSchemerVotes = c;
  }
  const schemerWinnerIds =
    maxSchemerVotes > 0
      ? Object.entries(schemerTally)
          .filter(([, c]) => c === maxSchemerVotes)
          .map(([id]) => id)
      : [];
  for (const sId of schemerWinnerIds) {
    const p = room.players.find((pl) => pl.id === sId);
    if (p) p.score += 15;
  }
  room.lastAward.schemerWinnerIds = schemerWinnerIds;
  room.lastAward.schemerWinnerNames = schemerWinnerIds.map((id) => {
    const p = room.players.find((pl) => pl.id === id);
    return p ? getDisplayCountry(p).name : '';
  });

  // Ödül kazananı ajandaları
  const allAwardWinners = new Set([...winnerIds, ...schemerWinnerIds]);
  for (const wId of allAwardWinners) {
    const p = room.players.find((pl) => pl.id === wId);
    if (!p) continue;
    for (const ag of p.agendas) {
      if (!ag.completed && ag.conditionType === 'award_winner') {
        ag.completed = true;
        p.score += ag.points;
      }
    }
  }

  if (room.round >= room.maxRounds) {
    // Oyun sonu gösterge ajandalarını değerlendir
    if (room.worldMeters) {
      for (const player of room.players) {
        for (const ag of player.agendas) {
          if (ag.completed || ag.conditionType !== 'meter_target' || !ag.meterKey) continue;
          const val = room.worldMeters[ag.meterKey];
          const target = ag.meterValue ?? 50;
          const ok = ag.meterOperator === 'gte' ? val >= target : val <= target;
          if (ok) {
            ag.completed = true;
            player.score += ag.points;
          }
        }
      }
    }

    room.phase = 'GAME_OVER';
    room.phaseEndsAt = null;
    room.endgameReveal = [...room.players]
      .sort((a, b) => b.score - a.score)
      .map((p) => {
        const c = getDisplayCountry(p);
        return {
          playerId: p.id,
          playerName: p.name,
          countryName: c.name,
          countryFlag: c.flag,
          score: p.score,
          agendas: p.agendas,
        };
      });
    addLog(room, 'Büyük Zirve sona erdi. Tüm gizli dosyalar açıldı!', 'stamp', now);
  } else {
    startRound(room, now);
  }
}

export function advancePhase(room: InternalRoom, now = Date.now()): void {
  room.extendTimeVotes = [];
  room.skipPhaseVotes = [];
  switch (room.phase) {
    case 'WORLD_INTRO':
      startRound(room, now);
      break;
    case 'CRISIS_BRIEFING':
      room.phase = 'PROPOSAL';
      room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].PROPOSAL ?? 90_000);
      break;
    case 'PROPOSAL':
      if (room.proposals.length > 3) {
        room.phase = 'SHORTLIST';
        room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].SHORTLIST ?? 30_000);
      } else {
        finalizeProposalsToCaucus(room, now);
      }
      break;
    case 'SHORTLIST':
      finalizeProposalsToCaucus(room, now);
      break;
    case 'CAUCUS':
      room.phase = 'VOTING';
      room.phaseEndsAt = now + (PHASE_DURATIONS_MS[room.mode].VOTING ?? 60_000);
      break;
    case 'VOTING':
      resolveVotingAndBuildBulletin(room, now);
      break;
    case 'BULLETIN_AWARD':
      finalizeAwardAndEndRound(room, now);
      break;
    default:
      break;
  }
}

export function addBonusTime(
  room: InternalRoom,
  playerId: string,
  seconds = 30,
  now = Date.now()
): ActionResult {
  const host = room.players.find((p) => p.id === playerId);
  if (!host?.isHost) return { ok: false, error: 'Sadece host süre ekleyebilir.' };
  if (!room.phaseEndsAt) return { ok: false, error: 'Bu fazda zamanlayıcı yok.' };
  room.phaseEndsAt = Math.max(now, room.phaseEndsAt) + seconds * 1000;
  return { ok: true };
}

export function buildClientState(
  room: InternalRoom,
  viewerId: string,
  now = Date.now()
): ClientRoomState {
  const viewer = room.players.find((p) => p.id === viewerId);
  const shortlistedIds = room.proposals.filter((p) => p.shortlisted).map((p) => p.id);

  const publicPlayers: PublicPlayer[] = room.players.map((p) => {
    const c = p.countryId ? getDisplayCountry(p) : null;
    const hasVotedAll =
      shortlistedIds.length > 0 &&
      shortlistedIds.every((id) => {
        const prop = room.proposals.find((pr) => pr.id === id);
        return Boolean(prop?.vetoedBy || prop?.votes[p.id]);
      });

    return {
      id: p.id,
      name: p.name,
      isHost: p.isHost,
      isBot: p.isBot,
      connected: p.connected,
      countryId: p.countryId,
      countryName: c?.name ?? null,
      countryFlag: c?.flag ?? null,
      characterId: p.characterId,
      characterAppearance: p.characterAppearance,
      score: p.score,
      hasSubmittedProposal: room.proposals.some((pr) => pr.authorId === p.id),
      hasVotedShortlist: Boolean(room.shortlistSelections[p.id]?.length),
      hasVotedAllProposals: hasVotedAll,
      hasVotedAward: Boolean(room.awardVotes[p.id]),
      hasVotedSchemer: Boolean(room.schemerVotes[p.id]),
      pointOfOrderUntil: p.pointOfOrderUntil,
      cardsLockedThisRound: p.cardsLockedThisRound,
      activePowerUsed: p.activePowerUsed,
    };
  });

  const publicProposals: ProposalItem[] = room.proposals.map((pr) => ({
    id: pr.id,
    authorId: pr.authorId,
    authorCountryName: pr.authorCountryName,
    authorFlag: pr.authorFlag,
    text: pr.text,
    tone: pr.tone,
    isFallback: pr.isFallback,
    shortlisted: pr.shortlisted,
    shortlistVotesCount: pr.shortlistVoterIds.length,
    amendments: pr.amendments,
    vetoedBy: pr.vetoedBy,
    passed: pr.passed,
    yesWeight: pr.yesWeight,
    noWeight: pr.noWeight,
    abstainCount: pr.abstainCount,
    votesRevealed: pr.votesRevealed,
  }));

  const publicState: RoomPublicState = {
    code: room.code,
    mode: room.mode,
    crisisTone: room.crisisTone,
    crisisSeverity: room.crisisSeverity,
    phase: room.phase,
    round: room.round,
    maxRounds: room.maxRounds,
    phaseEndsAt: room.phaseEndsAt,
    serverNow: now,
    worldMeters: room.worldMeters ? { ...room.worldMeters } : null,
    currentCrisis: room.currentCrisis,
    players: publicPlayers,
    proposals: publicProposals,
    bulletins: room.bulletins,
    lastAward: room.lastAward,
    eventLog: room.eventLog,
    passedArchive: room.passedArchive,
    extendTimeVoteCount: room.extendTimeVotes.length,
    extendTimeNeeded: getHumanVoteThreshold(room),
    skipPhaseVoteCount: room.skipPhaseVotes.length,
    skipPhaseNeeded: getHumanVoteThreshold(room),
    voiceParticipantIds: room.voiceParticipantIds,
    endgameReveal: room.endgameReveal,
  };

  const myVotes: Record<string, VoteChoice> = {};
  for (const pr of room.proposals) {
    if (pr.votes[viewerId]) {
      myVotes[pr.id] = pr.votes[viewerId];
    }
  }

  return {
    publicState,
    privateState: {
      playerId: viewerId,
      sessionToken: viewer?.sessionToken ?? '',
      agendas: viewer?.agendas ?? [],
      cards: viewer?.cards ?? [],
      whispers: room.whispers.filter((w) => w.fromId === viewerId || w.toId === viewerId),
      pacts: room.pacts.filter((pk) => pk.fromId === viewerId || pk.toId === viewerId),
      intelReveals: viewer?.intelReveals ?? [],
      myShortlistVotes: room.shortlistSelections[viewerId] ?? [],
      myVotes,
      myAwardVote: room.awardVotes[viewerId] ?? null,
      mySchemerVote: room.schemerVotes[viewerId] ?? null,
      myExtendTimeVoted: room.extendTimeVotes.includes(viewerId),
      mySkipPhaseVoted: room.skipPhaseVotes.includes(viewerId),
      sharedNotes: room.sharedNotes.filter((n) => n.fromId === viewerId || n.toId === viewerId),
      myDoubleVoteActive: viewer?.doubleVoteActive ?? false,
      myExemptActive: viewer?.exemptActive ?? false,
      forcedAbstainThisRound: viewer?.forcedAbstainThisRound ?? false,
    },
  };
}
