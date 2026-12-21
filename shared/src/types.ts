export type GameMode = 'short' | 'long';

export type CrisisToneMode = 'funny' | 'serious';

export type CrisisSeverityMode = 'simple' | 'normal' | 'extreme';

export type CharacterId =
  | 'ambassador-tux'
  | 'envoy-blazer'
  | 'chancellor-monocle'
  | 'minister-sash'
  | 'attache-glasses'
  | 'delegate-coat'
  | 'counsel-tie'
  | 'chair-pearl';

export interface CharacterTemplate {
  id: CharacterId;
  name: string;
  title: string;
  attire: string;
  accentColor: string;
}

export type SuitStyle = 'tuxedo' | 'navy-blazer' | 'emerald-jacket' | 'burgundy-coat' | 'charcoal-suit';
export type NeckwearStyle = 'bowtie' | 'tie' | 'sash' | 'pearl' | 'scarf';
export type EyewearStyle = 'none' | 'glasses' | 'monocle';
export type HairStyle = 'classic' | 'parted' | 'bun' | 'short';
export type PinStyle = 'gold' | 'crimson' | 'emerald' | 'none';

export interface CharacterAppearance {
  suit: SuitStyle;
  neckwear: NeckwearStyle;
  eyewear: EyewearStyle;
  hairStyle: HairStyle;
  hairColor: string;
  skinTone: string;
  pin: PinStyle;
  bgColor?: string;
}

export type Phase =
  | 'LOBBY'
  | 'WORLD_INTRO'
  | 'CRISIS_BRIEFING'
  | 'PROPOSAL'
  | 'SHORTLIST'
  | 'CAUCUS'
  | 'VOTING'
  | 'BULLETIN_AWARD'
  | 'GAME_OVER';

export type ProposalTone = 'peaceful' | 'economic' | 'chaotic';

export type CardType = 'VETO' | 'AMENDMENT' | 'POINT_OF_ORDER' | 'LOBBY_INTEL';

export type VoteChoice = 'YES' | 'NO' | 'ABSTAIN';

export type CountryId =
  | 'valoria'
  | 'alpinya'
  | 'kragonia'
  | 'meridya'
  | 'aurelia'
  | 'zenova'
  | 'montclair'
  | 'veldon'
  | 'solaris'
  | 'nordvar';

export interface WorldMeters {
  peace: number;
  economy: number;
  chaos: number;
}

export interface CountryTemplate {
  id: CountryId;
  name: string;
  flag: string;
  passiveTitle: string;
  passiveDescription: string;
  isActivePower: boolean;
  worldStatus: Record<CrisisToneMode, string[]>;
}

export interface WorldBriefing {
  eraLabel: string;
  headline: string;
  overview: string;
  highlights: string[];
}

export interface CrisisItem {
  id: string;
  code: string;
  title: string;
  briefing: string;
  isSummit: boolean;
  toneMode: CrisisToneMode;
  severity: CrisisSeverityMode;
  toneEffects: Record<ProposalTone, WorldMeters>;
  bulletinTemplates: {
    passed: string[];
    rejected: string[];
  };
}

export type AgendaCategory = 'word' | 'voting' | 'diplomacy' | 'meter';

export type AgendaConditionType =
  | 'word'
  | 'vote_own_pass'
  | 'vote_none_pass'
  | 'vote_target_fail'
  | 'pact_count'
  | 'pact_betray'
  | 'meter_target'
  | 'vote_minority'
  | 'veto_witness'
  | 'award_winner'
  | 'abstain_round'
  | 'tone_pass';

export interface AgendaTemplate {
  id: string;
  category: AgendaCategory;
  conditionType: AgendaConditionType;
  title: string;
  description: string;
  points: number;
  longModeOnly?: boolean;
  targetWord?: string;
  targetTone?: ProposalTone;
  meterKey?: keyof WorldMeters;
  meterOperator?: 'gte' | 'lte';
  meterValue?: number;
  requiredCount?: number;
}

export interface PlayerAgenda {
  id: string;
  templateId: string;
  category: AgendaCategory;
  conditionType: AgendaConditionType;
  title: string;
  description: string;
  points: number;
  targetPlayerId?: string;
  targetWord?: string;
  targetTone?: ProposalTone;
  meterKey?: keyof WorldMeters;
  meterOperator?: 'gte' | 'lte';
  meterValue?: number;
  requiredCount?: number;
  completed: boolean;
  failed?: boolean;
}

export interface CardDefinition {
  type: CardType;
  name: string;
  shortLabel: string;
  description: string;
  playablePhases: Phase[];
  longModeOnly?: boolean;
}

export interface PlayerCard {
  id: string;
  type: CardType;
  used: boolean;
}

export interface PublicPlayer {
  id: string;
  name: string;
  isHost: boolean;
  isBot?: boolean;
  connected: boolean;
  countryId: CountryId | null;
  countryName: string | null;
  countryFlag: string | null;
  characterId: CharacterId | null;
  characterAppearance?: CharacterAppearance | null;
  score: number;
  hasSubmittedProposal: boolean;
  hasVotedShortlist: boolean;
  hasVotedAllProposals: boolean;
  hasVotedAward: boolean;
  hasVotedSchemer?: boolean;
  pointOfOrderUntil: number | null;
  cardsLockedThisRound: boolean;
  activePowerUsed: boolean;
}

export interface ProposalAmendment {
  id: string;
  authorId: string;
  authorCountryName: string;
  text: string;
}

export interface ProposalItem {
  id: string;
  authorId: string;
  authorCountryName: string;
  authorFlag: string;
  text: string;
  tone: ProposalTone;
  isFallback?: boolean;
  shortlisted: boolean;
  shortlistVotesCount: number;
  amendments: ProposalAmendment[];
  vetoedBy?: {
    playerId: string;
    countryName: string;
  } | null;
  passed?: boolean | null;
  yesWeight?: number;
  noWeight?: number;
  abstainCount?: number;
  votesRevealed?: Array<{
    playerId: string;
    countryName: string;
    choice: VoteChoice;
    weight: number;
    forcedAbstain?: boolean;
    exempt?: boolean;
  }>;
}

export interface BulletinEntry {
  round: number;
  crisisCode: string;
  crisisTitle: string;
  headline: string;
  summary: string;
  passedCount: number;
  rejectedCount: number;
}

export interface AwardResult {
  round: number;
  winnerIds: string[];
  winnerNames: string[];
  votes: Record<string, number>;
  schemerWinnerIds?: string[];
  schemerWinnerNames?: string[];
}

export interface SharedNoteItem {
  id: string;
  fromId: string;
  fromName: string;
  fromCountryName: string;
  fromCountryFlag: string;
  toId: string;
  text: string;
  timestamp: number;
}

export interface WhisperMessage {
  id: string;
  fromId: string;
  toId: string;
  text: string;
  timestamp: number;
}

export interface PactRecord {
  id: string;
  fromId: string;
  toId: string;
  round: number;
  status: 'pending' | 'active' | 'rejected' | 'resolved' | 'betrayed';
  betrayerId?: string;
}

export interface IntelReveal {
  targetPlayerId: string;
  targetCountryName: string;
  categories: AgendaCategory[];
}

export interface EventLogItem {
  id: string;
  timestamp: number;
  text: string;
  tone?: 'info' | 'stamp' | 'warning' | 'success';
}

export interface RevealedPlayerEndgame {
  playerId: string;
  playerName: string;
  countryName: string;
  countryFlag: string;
  score: number;
  agendas: PlayerAgenda[];
}

export interface RoomPublicState {
  code: string;
  mode: GameMode;
  crisisTone: CrisisToneMode;
  crisisSeverity: CrisisSeverityMode;
  phase: Phase;
  round: number;
  maxRounds: number;
  phaseEndsAt: number | null;
  serverNow: number;
  worldMeters: WorldMeters | null;
  currentCrisis: CrisisItem | null;
  players: PublicPlayer[];
  proposals: ProposalItem[];
  bulletins: BulletinEntry[];
  lastAward: AwardResult | null;
  eventLog: EventLogItem[];
  passedArchive: Array<{
    round: number;
    crisisTitle: string;
    text: string;
    amendments: string[];
    authorCountryName: string;
  }>;
  extendTimeVoteCount: number;
  extendTimeNeeded: number;
  skipPhaseVoteCount: number;
  skipPhaseNeeded: number;
  voiceParticipantIds: string[];
  endgameReveal?: RevealedPlayerEndgame[];
}

export interface PlayerPrivateState {
  playerId: string;
  sessionToken: string;
  agendas: PlayerAgenda[];
  cards: PlayerCard[];
  whispers: WhisperMessage[];
  pacts: PactRecord[];
  intelReveals: IntelReveal[];
  myShortlistVotes: string[];
  myVotes: Record<string, VoteChoice>;
  myAwardVote: string | null;
  mySchemerVote: string | null;
  myExtendTimeVoted: boolean;
  mySkipPhaseVoted: boolean;
  sharedNotes: SharedNoteItem[];
  myDoubleVoteActive: boolean;
  myExemptActive: boolean;
  forcedAbstainThisRound: boolean;
}

export interface ClientRoomState {
  publicState: RoomPublicState;
  privateState: PlayerPrivateState;
}

export interface ActionResult {
  ok: boolean;
  error?: string;
  code?: string;
  playerId?: string;
  sessionToken?: string;
  peerIds?: string[];
}
