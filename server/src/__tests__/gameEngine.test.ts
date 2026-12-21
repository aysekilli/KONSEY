import { describe, expect, it, vi } from 'vitest';
import {
  addBonusTime,
  addBot,
  advancePhase,
  buildClientState,
  createRoom,
  joinRoom,
  PHASE_DURATIONS_MS,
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
} from '../game/gameEngine.js';
import { runBotsForPhase } from '../game/botRunner.js';
import { TimerManager } from '../game/timers.js';
import {
  AGENDAS,
  CHARACTERS,
  COUNTRIES,
  CRISES,
  getCrisisDispatch,
  WORLD_BRIEFINGS,
  type CrisisSeverityMode,
  type CrisisToneMode,
} from '@konsey/shared';

describe('KONSEY gameEngine', () => {
  it('1. Oda kurar, ülke seçer ve Kısa/Uzun mod başlangıcını doğru kurar', () => {
    const { room, hostPlayer } = createRoom('ABCDE', 'Ahmet');
    const p2 = joinRoom(room, 'Buse').player!;
    const p3 = joinRoom(room, 'Can').player!;

    expect(selectCountry(room, hostPlayer.id, 'meridya', 'Yeni Meridya').ok).toBe(true);
    expect(selectCountry(room, p2.id, 'meridya').ok).toBe(false); // aynı ülke alınamaz
    expect(selectCountry(room, p2.id, 'alpinya').ok).toBe(true);
    expect(selectCountry(room, p3.id, 'valoria').ok).toBe(true);

    // Kısa mod
    expect(startGame(room, hostPlayer.id).ok).toBe(true);
    expect(room.phase).toBe('WORLD_INTRO');
    advancePhase(room);
    expect(room.phase).toBe('CRISIS_BRIEFING');
    expect(room.maxRounds).toBe(3);
    expect(room.worldMeters).toBeNull();
    expect(hostPlayer.cards).toHaveLength(2);
    expect(hostPlayer.agendas).toHaveLength(1);

    // Uzun mod testi
    const { room: longRoom, hostPlayer: lh } = createRoom('LONG1', 'Zeynep');
    joinRoom(longRoom, 'Mert');
    joinRoom(longRoom, 'Ece');
    setGameMode(longRoom, lh.id, 'long');
    startGame(longRoom, lh.id);
    expect(longRoom.maxRounds).toBe(6);
    expect(longRoom.worldMeters).toEqual({ peace: 50, economy: 50, chaos: 50 });
    expect(lh.cards).toHaveLength(4);
    expect(lh.agendas).toHaveLength(2);
  });

  it('2. Tam bir Kısa Mod turunu çalıştırır ve puanları hesaplar', () => {
    const { room, hostPlayer } = createRoom('TEST1', 'Ali');
    const p2 = joinRoom(room, 'Veli').player!;
    const p3 = joinRoom(room, 'Ayşe').player!;

    selectCountry(room, hostPlayer.id, 'solaris');
    selectCountry(room, p2.id, 'zenova');
    selectCountry(room, p3.id, 'alpinya');
    startGame(room, hostPlayer.id);
    p2.agendas = [];
    p3.agendas = [];

    // WORLD_INTRO -> CRISIS_BRIEFING -> PROPOSAL
    advancePhase(room);
    advancePhase(room);
    expect(room.phase).toBe('PROPOSAL');

    submitProposal(room, hostPlayer.id, 'Penguenlere vergi ve çay verelim', 'peaceful');
    submitProposal(room, p2.id, 'Denizaltıyı müze yapalım', 'economic');

    // PROPOSAL -> CAUCUS (<=4 önerge olduğu için shortlist atlanır)
    advancePhase(room);
    expect(room.phase).toBe('CAUCUS');
    // Solaris pasifi: kendi önergesi gündeme girdiği için +15
    expect(hostPlayer.score).toBe(15);

    // CAUCUS -> VOTING
    advancePhase(room);
    expect(room.phase).toBe('VOTING');

    const prop1 = room.proposals[0];
    const prop2 = room.proposals[1];
    submitVote(room, hostPlayer.id, prop1.id, 'YES');
    submitVote(room, p2.id, prop1.id, 'YES');
    submitVote(room, p3.id, prop1.id, 'ABSTAIN');

    submitVote(room, hostPlayer.id, prop2.id, 'NO');
    submitVote(room, p2.id, prop2.id, 'NO');
    submitVote(room, p3.id, prop2.id, 'ABSTAIN');

    // VOTING -> BULLETIN_AWARD
    advancePhase(room);
    expect(room.phase).toBe('BULLETIN_AWARD');
    expect(prop1.passed).toBe(true);
    expect(prop2.passed).toBe(false);
    expect(room.bulletins).toHaveLength(1);
    // Alpinya 2 kez ABSTAIN bastı -> +30
    expect(p3.score).toBe(30);
    // Zenova başkasının önergesine YES dedi ve geçti -> +15
    expect(p2.score).toBe(15);

    // Ödül oylaması -> Tur 2
    submitAwardVote(room, hostPlayer.id, p2.id);
    submitAwardVote(room, p3.id, p2.id);
    advancePhase(room);
    expect(room.round).toBe(2);
    expect(p2.score).toBe(35); // 15 + 20 ödül
  });

  it('3. 5+ önergede SHORTLIST elemesi yapar, 0 önergede yedek madde üretir', () => {
    const { room, hostPlayer } = createRoom('SLIST', 'P1');
    const players = [
      hostPlayer,
      joinRoom(room, 'P2').player!,
      joinRoom(room, 'P3').player!,
      joinRoom(room, 'P4').player!,
      joinRoom(room, 'P5').player!,
    ];
    startGame(room, hostPlayer.id);
    advancePhase(room); // CRISIS_BRIEFING
    advancePhase(room); // PROPOSAL

    players.forEach((p, idx) => {
      submitProposal(room, p.id, `Önerge ${idx + 1}`, 'peaceful');
    });

    advancePhase(room);
    expect(room.phase).toBe('SHORTLIST');

    // İlk 3 önergeye oy ver
    const top3 = room.proposals.slice(0, 2).map((p) => p.id);
    submitShortlistVote(room, hostPlayer.id, top3);
    submitShortlistVote(room, players[1].id, [room.proposals[2].id]);

    advancePhase(room);
    expect(room.phase).toBe('CAUCUS');
    expect(room.proposals.filter((p) => p.shortlisted)).toHaveLength(3);

    // 0 önerge senaryosu
    const { room: emptyRoom, hostPlayer: eh } = createRoom('EMPTY', 'E1');
    joinRoom(emptyRoom, 'E2');
    joinRoom(emptyRoom, 'E3');
    startGame(emptyRoom, eh.id);
    advancePhase(emptyRoom); // CRISIS_BRIEFING
    advancePhase(emptyRoom); // PROPOSAL
    advancePhase(emptyRoom); // CAUCUS
    expect(emptyRoom.phase).toBe('CAUCUS');
    expect(emptyRoom.proposals).toHaveLength(1);
    expect(emptyRoom.proposals[0].isFallback).toBe(true);
  });

  it('4. Tüm 4 Konsey kartı kurallara uygun çalışır', () => {
    const { room, hostPlayer } = createRoom('CARDS', 'Nordvar');
    const p2 = joinRoom(room, 'Ajan').player!;
    const p3 = joinRoom(room, 'Hedef').player!;
    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'nordvar');
    selectCountry(room, p2.id, 'meridya');
    selectCountry(room, p3.id, 'valoria');
    startGame(room, hostPlayer.id);

    advancePhase(room); // CRISIS_BRIEFING
    advancePhase(room); // PROPOSAL
    submitProposal(room, p3.id, 'Uzay istasyonu kuralım', 'economic');
    advancePhase(room); // CAUCUS
    const prop = room.proposals[0];

    // AMENDMENT
    const amendCard = p2.cards.find((c) => c.type === 'AMENDMENT')!;
    expect(
      playCard(room, p2.id, amendCard.id, { proposalId: prop.id, text: 'Ve çay bedava olsun' }).ok
    ).toBe(true);
    expect(prop.amendments).toHaveLength(1);

    // LOBBY_INTEL
    const intelCard = p2.cards.find((c) => c.type === 'LOBBY_INTEL')!;
    expect(playCard(room, p2.id, intelCard.id, { targetPlayerId: p3.id }).ok).toBe(true);
    expect(p2.intelReveals).toHaveLength(1);

    // POINT_OF_ORDER p3'ü kilitler
    const pooCard = p2.cards.find((c) => c.type === 'POINT_OF_ORDER')!;
    expect(playCard(room, p2.id, pooCard.id, { targetPlayerId: p3.id }).ok).toBe(true);
    expect(p3.cardsLockedThisRound).toBe(true);

    advancePhase(room); // VOTING
    // p3 kilitli olduğu için VETO oynayamaz
    const p3Veto = p3.cards.find((c) => c.type === 'VETO')!;
    expect(playCard(room, p3.id, p3Veto.id, { proposalId: prop.id }).ok).toBe(false);

    // Nordvar VETO oynar ve puan kaybetmez
    const nordvarVeto = hostPlayer.cards.find((c) => c.type === 'VETO')!;
    expect(playCard(room, hostPlayer.id, nordvarVeto.id, { proposalId: prop.id }).ok).toBe(true);
    expect(prop.vetoedBy?.playerId).toBe(hostPlayer.id);
    expect(hostPlayer.score).toBe(0);
  });

  it('5. Ülke aktif ve pasif güçleri (Valorya 2x, Montclair grev, Veldon çıkış, Kragona, Aurelia) çalışır', () => {
    const { room, hostPlayer } = createRoom('POWER', 'Valorya');
    const pMontclair = joinRoom(room, 'Montclair').player!;
    const pVeldon = joinRoom(room, 'Veldon').player!;
    const pKragona = joinRoom(room, 'Kragona').player!;
    const pAurelia = joinRoom(room, 'Aurelia').player!;

    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'valoria');
    selectCountry(room, pMontclair.id, 'montclair');
    selectCountry(room, pVeldon.id, 'veldon');
    selectCountry(room, pKragona.id, 'kragonia');
    selectCountry(room, pAurelia.id, 'aurelia');

    startGame(room, hostPlayer.id);
    pAurelia.agendas = [];
    advancePhase(room); // CRISIS_BRIEFING
    advancePhase(room); // PROPOSAL
    submitProposal(room, hostPlayer.id, 'Barış anlaşması', 'peaceful');
    submitProposal(room, pMontclair.id, 'Savaş vergisi', 'chaotic');
    advancePhase(room); // CAUCUS
    advancePhase(room); // VOTING

    const prop1 = room.proposals[0];
    const prop2 = room.proposals[1];

    // Valorya 2x açar
    expect(useCountryActivePower(room, hostPlayer.id).ok).toBe(true);
    // Montclair Valorya'yı greve sokar -> Valorya'nın oyları ABSTAIN olur!
    expect(useCountryActivePower(room, pMontclair.id, hostPlayer.id).ok).toBe(true);
    // Veldon Acil Çıkış Protokolü yapar (+20 puan, muaf)
    expect(useCountryActivePower(room, pVeldon.id).ok).toBe(true);
    expect(pVeldon.score).toBe(20);

    submitVote(room, hostPlayer.id, prop1.id, 'YES'); // forced ABSTAIN!
    submitVote(room, pMontclair.id, prop1.id, 'NO');
    submitVote(room, pKragona.id, prop1.id, 'NO');
    submitVote(room, pAurelia.id, prop1.id, 'NO');

    submitVote(room, pMontclair.id, prop2.id, 'NO');
    submitVote(room, pKragona.id, prop2.id, 'NO');

    advancePhase(room); // BULLETIN_AWARD
    expect(prop1.passed).toBe(false);
    // Kragona ret olduğu için +15 ve Kaos +10
    expect(pKragona.score).toBe(15);
    expect(room.worldMeters!.chaos).toBe(60);

    // Aurelia 1 ödül oyu alınca +20 (ödül) +10 (pasif) = +30 alır
    submitAwardVote(room, hostPlayer.id, pAurelia.id);
    advancePhase(room);
    expect(pAurelia.score).toBe(30);
  });

  it('6. Uzun Mod gizli pakt uyumu/ihaneti ve otomatik ajanda değerlendirmesi çalışır', () => {
    const { room, hostPlayer } = createRoom('PACTS', 'Meridya');
    const p2 = joinRoom(room, 'Partner').player!;
    const p3 = joinRoom(room, 'Rakip').player!;
    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'meridya');
    startGame(room, hostPlayer.id);

    // Ajandaları deterministik test için ayarla
    hostPlayer.agendas = [
      {
        id: 'a1',
        templateId: 'ag-word-cay',
        category: 'word',
        conditionType: 'word',
        title: 'Çay',
        description: 'Çay geçsin',
        targetWord: 'çay',
        points: 25,
        completed: false,
      },
    ];
    p2.agendas = [
      {
        id: 'a2',
        templateId: 'ag-pact-betray',
        category: 'diplomacy',
        conditionType: 'pact_betray',
        title: 'İhanet',
        description: 'İhanet et',
        points: 40,
        completed: false,
      },
    ];

    advancePhase(room); // CRISIS_BRIEFING
    advancePhase(room); // PROPOSAL
    submitProposal(room, hostPlayer.id, 'Herkese ücretsiz çay dağıtılsın', 'peaceful');
    advancePhase(room); // CAUCUS

    expect(proposePact(room, hostPlayer.id, p2.id).ok).toBe(true);
    const pactId = room.pacts[0].id;
    expect(respondPact(room, p2.id, pactId, true).ok).toBe(true);
    // Meridya ilk pakt bonusu +20
    expect(hostPlayer.score).toBe(20);

    advancePhase(room); // VOTING
    const prop = room.proposals[0];
    submitVote(room, hostPlayer.id, prop.id, 'YES');
    submitVote(room, p3.id, prop.id, 'YES');
    // p2 pakt ortağına HAYIR basıp ihanet eder!
    submitVote(room, p2.id, prop.id, 'NO');

    advancePhase(room); // BULLETIN_AWARD
    expect(prop.passed).toBe(true);
    expect(room.pacts[0].status).toBe('betrayed');
    expect(hostPlayer.agendas[0].completed).toBe(true); // çay kelimesi geçti (+25)
    expect(p2.agendas[0].completed).toBe(true); // ihanet ajandası (+40)
    expect(p2.score).toBe(65); // 25 ihanet + 40 ajanda
  });

  it('7. buildClientState gizli ajandaları ve başkasının fısıltılarını sızdırmaz', () => {
    const { room, hostPlayer } = createRoom('PRIV1', 'A');
    const p2 = joinRoom(room, 'B').player!;
    const p3 = joinRoom(room, 'C').player!;
    startGame(room, hostPlayer.id);
    advancePhase(room); // CRISIS_BRIEFING
    advancePhase(room); // PROPOSAL

    sendWhisper(room, p2.id, p3.id, 'Gizli planımız bu');

    const stateForA = buildClientState(room, hostPlayer.id);
    expect(stateForA.privateState.playerId).toBe(hostPlayer.id);
    expect(stateForA.privateState.whispers).toHaveLength(0);
    expect(stateForA.privateState.agendas.every((a) => hostPlayer.agendas.some((ha) => ha.id === a.id))).toBe(
      true
    );
    expect((stateForA.publicState as unknown as Record<string, unknown>).whispers).toBeUndefined();
  });

  it('8. randomizeCountries sadece host tarafından çalışır ve tüm delegelere benzersiz ülke dağıtır', () => {
    const { room, hostPlayer } = createRoom('RAND1', 'Host');
    const p2 = joinRoom(room, 'D2').player!;
    const p3 = joinRoom(room, 'D3').player!;

    expect(randomizeCountries(room, p2.id).ok).toBe(false);
    expect(randomizeCountries(room, hostPlayer.id).ok).toBe(true);

    const assigned = [hostPlayer.countryId, p2.countryId, p3.countryId];
    expect(assigned.every(Boolean)).toBe(true);
    expect(new Set(assigned).size).toBe(3);
  });

  it('9. setCrisisTone ciddi/komik kriz havuzunu ve 4. tur zirve krizlerini doğru ayırır', () => {
    const { room: seriousRoom, hostPlayer: sh } = createRoom('SRS1', 'Host');
    const sp2 = joinRoom(seriousRoom, 'D2').player!;
    joinRoom(seriousRoom, 'D3');

    expect(setCrisisTone(seriousRoom, sp2.id, 'serious').ok).toBe(false);
    expect(setCrisisTone(seriousRoom, sh.id, 'serious').ok).toBe(true);
    setGameMode(seriousRoom, sh.id, 'long');
    startGame(seriousRoom, sh.id);
    expect(seriousRoom.phase).toBe('WORLD_INTRO');
    advancePhase(seriousRoom); // CRISIS_BRIEFING (Tur 1)

    expect(seriousRoom.currentCrisis?.toneMode).toBe('serious');
    expect(seriousRoom.currentCrisis?.isSummit).toBe(false);

    // 4. tura ilerle ve ciddi zirve krizini doğrula
    while (seriousRoom.round < 4) {
      advancePhase(seriousRoom);
    }
    expect(seriousRoom.round).toBe(4);
    expect(seriousRoom.currentCrisis?.toneMode).toBe('serious');
    expect(seriousRoom.currentCrisis?.isSummit).toBe(true);

    // Komik mod varsayılan
    const { room: funnyRoom, hostPlayer: fh } = createRoom('FNY1', 'Host');
    joinRoom(funnyRoom, 'D2');
    joinRoom(funnyRoom, 'D3');
    startGame(funnyRoom, fh.id);
    advancePhase(funnyRoom);
    expect(funnyRoom.currentCrisis?.toneMode).toBe('funny');
  });

  it('10. addBot ve removeBot host yetkisi, maksimum 10 oyuncu ve benzersiz ülke atamasını korur', () => {
    const { room, hostPlayer } = createRoom('BOTS1', 'Host');
    const human2 = joinRoom(room, 'Human2').player!;

    expect(addBot(room, human2.id).ok).toBe(false);

    const b1 = addBot(room, hostPlayer.id);
    expect(b1.ok).toBe(true);
    expect(room.players).toHaveLength(3);
    const botPlayer = room.players.find((p) => p.id === b1.botId);
    expect(botPlayer?.isBot).toBe(true);
    expect(botPlayer?.countryId).not.toBeNull();

    // Bot çıkarma
    expect(removeBot(room, human2.id, b1.botId!).ok).toBe(false);
    expect(removeBot(room, hostPlayer.id, b1.botId!).ok).toBe(true);
    expect(room.players).toHaveLength(2);

    // 10 oyuncuya kadar bot ekle, 11. reddedilsin
    for (let i = 0; i < 8; i++) {
      expect(addBot(room, hostPlayer.id).ok).toBe(true);
    }
    expect(room.players).toHaveLength(10);
    expect(addBot(room, hostPlayer.id).ok).toBe(false);

    const countryIds = room.players.map((p) => p.countryId).filter(Boolean);
    expect(new Set(countryIds).size).toBe(countryIds.length);
  });

  it('11. Kriz havuzu tüm ton x seviye kombinasyonlarını içerir ve setCrisisSeverity doğru kriz seçer', () => {
    const tones: CrisisToneMode[] = ['funny', 'serious'];
    const severities: CrisisSeverityMode[] = ['simple', 'normal', 'extreme'];

    for (const tone of tones) {
      for (const sev of severities) {
        const normals = CRISES.filter((c) => c.toneMode === tone && c.severity === sev && !c.isSummit);
        const summits = CRISES.filter((c) => c.toneMode === tone && c.severity === sev && c.isSummit);
        expect(normals.length).toBeGreaterThanOrEqual(8);
        expect(summits.length).toBeGreaterThanOrEqual(2);
      }
    }

    const { room, hostPlayer } = createRoom('SEV1', 'Host');
    joinRoom(room, 'P2');
    joinRoom(room, 'P3');

    expect(setCrisisSeverity(room, hostPlayer.id, 'extreme').ok).toBe(true);
    setCrisisTone(room, hostPlayer.id, 'serious');
    setGameMode(room, hostPlayer.id, 'long');
    startGame(room, hostPlayer.id);
    advancePhase(room); // CRISIS_BRIEFING (Tur 1)

    expect(room.currentCrisis?.severity).toBe('extreme');
    expect(room.currentCrisis?.toneMode).toBe('serious');
    expect(room.currentCrisis?.isSummit).toBe(false);

    while (room.round < 4) {
      advancePhase(room);
    }
    expect(room.currentCrisis?.severity).toBe('extreme');
    expect(room.currentCrisis?.toneMode).toBe('serious');
    expect(room.currentCrisis?.isSummit).toBe(true);
  });

  it('12. 1 insan + 2 bot ile tam oyun baştan sona sorunsuz tamamlanır', () => {
    const { room, hostPlayer } = createRoom('SOLO1', 'Ayşe');
    addBot(room, hostPlayer.id);
    addBot(room, hostPlayer.id);
    setCrisisSeverity(room, hostPlayer.id, 'simple');

    expect(startGame(room, hostPlayer.id).ok).toBe(true);

    let safety = 0;
    while (room.phase !== 'GAME_OVER' && safety < 50) {
      safety++;
      if (room.phase === 'PROPOSAL') {
        submitProposal(room, hostPlayer.id, 'Ortak çözüm önergesi', 'peaceful');
        runBotsForPhase(room);
      } else if (room.phase === 'SHORTLIST') {
        submitShortlistVote(room, hostPlayer.id, [room.proposals[0].id]);
        runBotsForPhase(room);
      } else if (room.phase === 'CAUCUS') {
        runBotsForPhase(room);
      } else if (room.phase === 'VOTING') {
        for (const pr of room.proposals.filter((p) => p.shortlisted && !p.vetoedBy)) {
          submitVote(room, hostPlayer.id, pr.id, 'YES');
        }
        runBotsForPhase(room);
      } else if (room.phase === 'BULLETIN_AWARD') {
        const botTarget = room.players.find((p) => p.id !== hostPlayer.id)!;
        submitAwardVote(room, hostPlayer.id, botTarget.id);
        runBotsForPhase(room);
      }
      advancePhase(room);
    }

    expect(room.phase).toBe('GAME_OVER');
    expect(room.bulletins).toHaveLength(3);
    expect(room.endgameReveal).toHaveLength(3);
  });

  it('13. Gerçek ülke isimleri, ülke durum maddeleri ve 6 dünya brifingi eksiksiz tanımlıdır', () => {
    expect(COUNTRIES).toHaveLength(10);
    for (const c of COUNTRIES) {
      expect(c.name.length).toBeGreaterThan(2);
      expect(c.worldStatus.funny.length).toBeGreaterThanOrEqual(2);
      expect(c.worldStatus.serious.length).toBeGreaterThanOrEqual(2);
    }

    const tones: CrisisToneMode[] = ['funny', 'serious'];
    const severities: CrisisSeverityMode[] = ['simple', 'normal', 'extreme'];
    for (const t of tones) {
      for (const s of severities) {
        const wb = WORLD_BRIEFINGS[t][s];
        expect(wb.headline.length).toBeGreaterThan(5);
        expect(wb.overview.length).toBeGreaterThan(20);
        expect(wb.highlights.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('14. addBonusTime, serverNow ve TimerManager bayat zamanlayıcı koruması doğru çalışır', () => {
    vi.useFakeTimers();
    try {
      const base = 1_700_000_000_000;
      vi.setSystemTime(base);

      const { room, hostPlayer } = createRoom('TIME1', 'Host');
      addBot(room, hostPlayer.id);
      addBot(room, hostPlayer.id);
      startGame(room, hostPlayer.id, base);

      const clientState = buildClientState(room, hostPlayer.id, base + 123);
      expect(clientState.publicState.serverNow).toBe(base + 123);

      // Süre dolmuşken addBonusTime geçmişe değil şimdiye eklemeli
      room.phaseEndsAt = base - 5000;
      expect(addBonusTime(room, hostPlayer.id, 30, base).ok).toBe(true);
      expect(room.phaseEndsAt).toBe(base + 30_000);

      // TimerManager bayat fazı ilerletmemeli
      const tm = new TimerManager();
      let expiredCalls = 0;
      tm.sync(room, () => {
        expiredCalls++;
      });

      // Süre dolmadan host fazı manuel geçerse eski timer tetiklenmemeli
      advancePhase(room, base + 1000);
      expect(room.phase).toBe('CRISIS_BRIEFING');
      vi.advanceTimersByTime(35_000);
      expect(expiredCalls).toBe(0);
      tm.clear(room.code);
    } finally {
      vi.useRealTimers();
    }
  });

  it('15. Karakter seçimi, 5 dk CAUCUS süresi, demokratik süre/geçiş oylaması, 2. ödül, genişletilmiş ajandalar ve ittifak not paylaşımı çalışır', () => {
    const base = 1_700_000_000_000;
    const { room, hostPlayer } = createRoom('FEAT1', 'Ayşe', base);
    const p2 = joinRoom(room, 'Mert', base).player!;
    const p3 = joinRoom(room, 'Ece', base).player!;

    expect(CHARACTERS.length).toBeGreaterThanOrEqual(8);
    expect(selectCharacter(room, hostPlayer.id, 'chair-pearl').ok).toBe(true);
    expect(hostPlayer.characterId).toBe('chair-pearl');

    // CAUCUS süresi 5 dakika (300_000 ms)
    expect(PHASE_DURATIONS_MS.short.CAUCUS).toBe(300_000);
    expect(PHASE_DURATIONS_MS.long.CAUCUS).toBe(300_000);

    // Genişletilmiş ajanda havuzu (>= 38)
    expect(AGENDAS.length).toBeGreaterThanOrEqual(38);

    setGameMode(room, hostPlayer.id, 'long');
    startGame(room, hostPlayer.id, base);

    // WORLD_INTRO -> sadece host süre ekleyebilir
    const beforeEnds = room.phaseEndsAt!;
    expect(voteExtendTime(room, p2.id, base).ok).toBe(false);
    expect(addBonusTime(room, p2.id, 30, base).ok).toBe(false);
    expect(voteExtendTime(room, hostPlayer.id, base).extended).toBe(true);
    expect(room.phaseEndsAt).toBe(beforeEnds + 60_000);

    // Çoğunluk oyuyla faz geçişi
    expect(voteSkipPhase(room, hostPlayer.id, base).skipped).toBe(false);
    expect(voteSkipPhase(room, p2.id, base).skipped).toBe(true);
    expect(room.phase).toBe('CRISIS_BRIEFING');

    // Kriz detayı kontrolü
    const dispatch = getCrisisDispatch(room.currentCrisis!);
    expect(dispatch.fieldIntel).toHaveLength(3);
    expect(dispatch.tickerLine.length).toBeGreaterThan(10);

    advancePhase(room, base); // PROPOSAL
    submitProposal(room, hostPlayer.id, 'Ortak barış anlaşması imzalansın', 'peaceful');
    advancePhase(room, base); // CAUCUS

    // Uzun modda pakt olmadan not paylaşılamaz
    expect(shareNoteWithAlly(room, hostPlayer.id, p2.id, 'Gizli strateji').ok).toBe(false);
    proposePact(room, hostPlayer.id, p2.id);
    respondPact(room, p2.id, room.pacts[0].id, true);
    expect(shareNoteWithAlly(room, hostPlayer.id, p2.id, 'Gizli strateji', base).ok).toBe(true);
    expect(buildClientState(room, p2.id).privateState.sharedNotes).toHaveLength(1);
    expect(buildClientState(room, p3.id).privateState.sharedNotes).toHaveLength(0);

    // Yeni ajanda tipi: tone_pass (peaceful)
    hostPlayer.agendas = [
      {
        id: 'ag-test-tone',
        templateId: 'ag-tone-peaceful',
        category: 'voting',
        conditionType: 'tone_pass',
        title: 'Güvercin',
        description: 'Barışçıl geçsin',
        targetTone: 'peaceful',
        points: 35,
        completed: false,
      },
    ];

    advancePhase(room, base); // VOTING
    submitVote(room, hostPlayer.id, room.proposals[0].id, 'YES');
    submitVote(room, p2.id, room.proposals[0].id, 'YES');
    advancePhase(room, base); // BULLETIN_AWARD

    expect(hostPlayer.agendas[0].completed).toBe(true);
    // 2. ödül oylaması (Kulis Kurdu)
    expect(submitSchemerVote(room, hostPlayer.id, p2.id).ok).toBe(true);
    expect(submitSchemerVote(room, p3.id, p2.id).ok).toBe(true);
    advancePhase(room, base); // Tur 2
    expect(p2.score).toBeGreaterThanOrEqual(15);
  });

  it('16. Ana menü karakter görünümü createRoom, joinRoom ve addBot içinde doğrulanır ve saklanır', () => {
    const base = 1_700_000_000_000;
    const { room, hostPlayer } = createRoom('CHAR1', 'Ayşe', base, {
      suit: 'emerald-jacket',
      neckwear: 'pearl',
      eyewear: 'monocle',
      hairStyle: 'bun',
      pin: 'emerald',
    });
    expect(hostPlayer.characterAppearance.suit).toBe('emerald-jacket');
    expect(hostPlayer.characterAppearance.eyewear).toBe('monocle');

    const p2 = joinRoom(room, 'Mert', base, {
      suit: 'burgundy-coat',
      neckwear: 'sash',
      eyewear: 'glasses',
    }).player!;
    expect(p2.characterAppearance.suit).toBe('burgundy-coat');
    expect(p2.characterAppearance.neckwear).toBe('sash');

    const b1 = addBot(room, hostPlayer.id, base);
    const bot = room.players.find((p) => p.id === b1.botId)!;
    expect(bot.characterAppearance.suit).toBeTruthy();

    const state = buildClientState(room, hostPlayer.id, base);
    const hostPub = state.publicState.players.find((p) => p.id === hostPlayer.id)!;
    expect(hostPub.characterAppearance?.suit).toBe('emerald-jacket');

    // Oyun başladığında her oyuncuya benzersiz arkaplan rengi atanır
    startGame(room, hostPlayer.id, base);
    const bgColors = room.players.map((p) => p.characterAppearance.bgColor);
    expect(bgColors.every(Boolean)).toBe(true);
    expect(new Set(bgColors).size).toBe(room.players.length);
  });
});
