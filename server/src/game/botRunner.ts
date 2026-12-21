import type { ProposalTone, VoteChoice } from '@konsey/shared';
import {
  playCard,
  proposePact,
  respondPact,
  submitAwardVote,
  submitProposal,
  submitSchemerVote,
  submitShortlistVote,
  submitVote,
  type InternalPlayer,
  type InternalRoom,
} from './gameEngine.js';

const PROPOSAL_TEMPLATES: Record<'funny' | 'serious', Record<ProposalTone, string[]>> = {
  funny: {
    peaceful: [
      'Taraflara sınırsız çay ve kurabiye ikram edilerek ortak barış masası kurulsun.',
      'Krizin tarafları arasında zorunlu çay molası ve iyi niyet protokolü imzalansın.',
      'Bölgeye arabulucu heyet ile birlikte ücretsiz baklava konvoyu gönderilsin.',
    ],
    economic: [
      'Krizden doğan zararlar ortak konsey fonu ve ticari vergi indirimiyle karşılansın.',
      'Tüm tarafların katılacağı özel bir ekonomik teşvik paketi ve gümrük kolaylığı sağlansın.',
      'Sorun turizm ve ticaret fırsatına çevrilsin; gelirler üye ülkelere paylaştırılsın.',
    ],
    chaotic: [
      'Her şey akışına bırakılsın; kriz kendi kendini çözene kadar acil tatil ilan edilsin.',
      'Kararlar yazı-tura ve sürpriz kura ile alınsın; bürokrasi tamamen askıya alınsın.',
      'Bölgeye dev bir hoparlör kurulup herkes sakinleşene kadar klasik müzik çalınsın.',
    ],
  },
  serious: {
    peaceful: [
      'Taraflar arasında derhal ateşkes ve tarafsız uluslararası gözlem misyonu devreye alınsın.',
      'Diplomatik çözüm için ortak arabuluculuk komisyonu ve insani güvenlik koridoru kurulsun.',
      'Gerilimi düşürmek adına karşılıklı geri çekilme ve şeffaf denetim takvimi onaylansın.',
    ],
    economic: [
      'Kritik tedarik hatlarını korumak için ortak acil finansman ve ticaret güvencesi sağlansın.',
      'Üye ülkelerin katkısıyla acil istikrar fonu oluşturularak piyasa şokları dengelensin.',
      'Stratejik kaynaklarda şeffaf kota paylaşımı ve gümrük muafiyeti protokolü imzalansın.',
    ],
    chaotic: [
      'Tek taraflı sert yaptırımlar ve sınır güvenliği önlemleri derhal yürürlüğe konulsun.',
      'Uyum sağlamayan taraflara karşı ticari abluka ve acil müdahale yetkisi tanınsın.',
      'Mevcut anlaşmalar askıya alınıp tüm ülkeler ulusal acil durum statüsüne geçsin.',
    ],
  },
};

const AMENDMENT_SNIPPETS = [
  'Uygulama 24 saat içinde şeffaf biçimde raporlansın.',
  'Maliyetler tüm üye ülkeler arasında eşit bölüşülsün.',
  'Kapsam dışı kalan taraflara ek süre tanınsın.',
];

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function chooseBotProposalTone(bot: InternalPlayer): ProposalTone {
  const meterAgenda = bot.agendas.find((a) => !a.completed && a.conditionType === 'meter_target');
  if (meterAgenda) {
    if (meterAgenda.meterKey === 'peace') {
      return meterAgenda.meterOperator === 'gte' ? 'peaceful' : 'chaotic';
    }
    if (meterAgenda.meterKey === 'economy') {
      return meterAgenda.meterOperator === 'gte' ? 'economic' : 'chaotic';
    }
    if (meterAgenda.meterKey === 'chaos') {
      return meterAgenda.meterOperator === 'gte' ? 'chaotic' : 'peaceful';
    }
  }
  const tones: ProposalTone[] = ['peaceful', 'economic', 'chaotic'];
  return pickRandom(tones);
}

function buildBotProposalText(room: InternalRoom, bot: InternalPlayer, tone: ProposalTone): string {
  const pool = PROPOSAL_TEMPLATES[room.crisisTone][tone];
  let text = pickRandom(pool);

  const wordAgenda = bot.agendas.find(
    (a) => !a.completed && a.conditionType === 'word' && a.targetWord
  );
  if (wordAgenda?.targetWord) {
    const word = wordAgenda.targetWord;
    if (!text.toLocaleLowerCase('tr-TR').includes(word.toLocaleLowerCase('tr-TR'))) {
      text = `${text.replace(/\.$/, '')}; bu kapsamda "${word}" ilkesi esas alınsın.`;
    }
  }
  return text.slice(0, 220);
}

function runBotCaucus(room: InternalRoom, bot: InternalPlayer, now: number): boolean {
  let acted = false;

  if (room.mode === 'long') {
    const pendingForMe = room.pacts.filter(
      (pk) => pk.round === room.round && pk.toId === bot.id && pk.status === 'pending'
    );
    for (const pk of pendingForMe) {
      const accept = Math.random() < 0.75;
      if (respondPact(room, bot.id, pk.id, accept).ok) {
        acted = true;
      }
    }

    const hasPactThisRound = room.pacts.some(
      (pk) =>
        pk.round === room.round &&
        (pk.fromId === bot.id || pk.toId === bot.id) &&
        (pk.status === 'pending' || pk.status === 'active')
    );
    if (!hasPactThisRound && Math.random() < 0.45) {
      const others = room.players.filter((p) => p.id !== bot.id);
      if (others.length > 0) {
        const target = pickRandom(others);
        if (proposePact(room, bot.id, target.id).ok) {
          acted = true;
        }
      }
    }
  }

  if (!bot.cardsLockedThisRound) {
    const intelCard = bot.cards.find((c) => !c.used && c.type === 'LOBBY_INTEL');
    if (intelCard && room.mode === 'long' && Math.random() < 0.4) {
      const others = room.players.filter((p) => p.id !== bot.id);
      if (others.length > 0) {
        const target = pickRandom(others);
        if (playCard(room, bot.id, intelCard.id, { targetPlayerId: target.id }, now).ok) {
          acted = true;
        }
      }
    }

    const amendCard = bot.cards.find((c) => !c.used && c.type === 'AMENDMENT');
    const shortlisted = room.proposals.filter((p) => p.shortlisted && !p.vetoedBy);
    if (amendCard && shortlisted.length > 0 && Math.random() < 0.35) {
      const targetProp = shortlisted.find((p) => p.authorId === bot.id) ?? pickRandom(shortlisted);
      let snippet = pickRandom(AMENDMENT_SNIPPETS);
      const wordAgenda = bot.agendas.find(
        (a) => !a.completed && a.conditionType === 'word' && a.targetWord
      );
      if (wordAgenda?.targetWord) {
        snippet = `${wordAgenda.targetWord} şartı tutanağa eklensin.`;
      }
      if (playCard(room, bot.id, amendCard.id, { proposalId: targetProp.id, text: snippet }, now).ok) {
        acted = true;
      }
    }
  }

  return acted;
}

function chooseBotVote(
  room: InternalRoom,
  bot: InternalPlayer,
  propId: string,
  authorId: string
): VoteChoice {
  if (bot.forcedAbstainThisRound) return 'ABSTAIN';

  const wantNonePass = bot.agendas.some((a) => !a.completed && a.conditionType === 'vote_none_pass');
  if (wantNonePass) return 'NO';

  const targetFail = bot.agendas.find(
    (a) => !a.completed && a.conditionType === 'vote_target_fail' && a.targetPlayerId === authorId
  );
  if (targetFail) return 'NO';

  if (authorId === bot.id) return 'YES';

  const activePactWithAuthor = room.pacts.find(
    (pk) =>
      pk.round === room.round &&
      pk.status === 'active' &&
      ((pk.fromId === bot.id && pk.toId === authorId) ||
        (pk.toId === bot.id && pk.fromId === authorId))
  );
  if (activePactWithAuthor) {
    const wantBetray = bot.agendas.some((a) => !a.completed && a.conditionType === 'pact_betray');
    return wantBetray ? 'NO' : 'YES';
  }

  if (bot.countryId === 'alpinya' && Math.random() < 0.65) {
    return 'ABSTAIN';
  }

  if (bot.countryId === 'zenova' && Math.random() < 0.7) {
    return 'YES';
  }

  const r = Math.random();
  if (r < 0.5) return 'YES';
  if (r < 0.85) return 'NO';
  return 'ABSTAIN';
}

export function runBotForPhase(room: InternalRoom, botId: string, now = Date.now()): boolean {
  const bot = room.players.find((p) => p.id === botId && p.isBot);
  if (!bot) return false;

  if (room.phase === 'PROPOSAL') {
    if (room.proposals.some((pr) => pr.authorId === bot.id)) return false;
    const tone = chooseBotProposalTone(bot);
    const text = buildBotProposalText(room, bot, tone);
    return submitProposal(room, bot.id, text, tone).ok;
  }

  if (room.phase === 'SHORTLIST') {
    if (room.shortlistSelections[bot.id]?.length) return false;
    const picks: string[] = [];
    const own = room.proposals.find((p) => p.authorId === bot.id);
    if (own) picks.push(own.id);
    const others = room.proposals.filter((p) => p.authorId !== bot.id);
    if (others.length > 0 && picks.length < 2) {
      picks.push(pickRandom(others).id);
    }
    if (picks.length === 0 && room.proposals.length > 0) {
      picks.push(room.proposals[0].id);
    }
    if (picks.length === 0) return false;
    return submitShortlistVote(room, bot.id, picks).ok;
  }

  if (room.phase === 'CAUCUS') {
    return runBotCaucus(room, bot, now);
  }

  if (room.phase === 'VOTING') {
    const shortlisted = room.proposals.filter((p) => p.shortlisted && !p.vetoedBy);
    let votedAny = false;
    for (const prop of shortlisted) {
      if (!prop.votes[bot.id]) {
        const choice = chooseBotVote(room, bot, prop.id, prop.authorId);
        if (submitVote(room, bot.id, prop.id, choice).ok) {
          votedAny = true;
        }
      }
    }
    return votedAny;
  }

  if (room.phase === 'BULLETIN_AWARD') {
    let acted = false;
    const candidates = room.players.filter((p) => p.id !== bot.id);
    if (candidates.length === 0) return false;
    if (!room.awardVotes[bot.id]) {
      const passedAuthors = new Set(
        room.proposals.filter((p) => p.shortlisted && p.passed).map((p) => p.authorId)
      );
      const preferred = candidates.filter((c) => passedAuthors.has(c.id));
      const target = preferred.length > 0 ? pickRandom(preferred) : pickRandom(candidates);
      if (submitAwardVote(room, bot.id, target.id).ok) acted = true;
    }
    if (!room.schemerVotes[bot.id]) {
      const target = pickRandom(candidates);
      if (submitSchemerVote(room, bot.id, target.id).ok) acted = true;
    }
    return acted;
  }

  return false;
}

export function runBotsForPhase(room: InternalRoom, now = Date.now()): boolean {
  let anyActed = false;
  for (const p of room.players) {
    if (p.isBot && runBotForPhase(room, p.id, now)) {
      anyActed = true;
    }
  }
  return anyActed;
}

export class BotManager {
  private timers = new Map<string, ReturnType<typeof setTimeout>[]>();
  private scheduledKeys = new Map<string, string>();

  clear(code: string): void {
    const list = this.timers.get(code);
    if (list) {
      for (const h of list) clearTimeout(h);
      this.timers.delete(code);
    }
    this.scheduledKeys.delete(code);
  }

  schedule(room: InternalRoom, onBotActed: (room: InternalRoom) => void): void {
    const bots = room.players.filter((p) => p.isBot);
    if (
      bots.length === 0 ||
      room.phase === 'LOBBY' ||
      room.phase === 'WORLD_INTRO' ||
      room.phase === 'GAME_OVER'
    ) {
      this.clear(room.code);
      return;
    }

    const phaseKey = `${room.round}:${room.phase}`;
    if (this.scheduledKeys.get(room.code) === phaseKey) {
      return;
    }

    this.clear(room.code);
    this.scheduledKeys.set(room.code, phaseKey);

    const expectedRound = room.round;
    const expectedPhase = room.phase;
    const handles: ReturnType<typeof setTimeout>[] = [];
    bots.forEach((bot, idx) => {
      const delay = 900 + idx * 550 + Math.floor(Math.random() * 450);
      const handle = setTimeout(() => {
        if (room.round !== expectedRound || room.phase !== expectedPhase) return;
        const acted = runBotForPhase(room, bot.id, Date.now());
        if (acted) {
          onBotActed(room);
        }
      }, delay);
      handles.push(handle);
    });

    this.timers.set(room.code, handles);
  }
}
