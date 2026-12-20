import { describe, expect, it } from 'vitest';
import {
  advancePhase,
  buildClientState,
  createRoom,
  joinRoom,
  playCard,
  proposePact,
  randomizeCountries,
  respondPact,
  selectCountry,
  sendWhisper,
  setGameMode,
  startGame,
  submitAwardVote,
  submitProposal,
  submitShortlistVote,
  submitVote,
  useCountryActivePower,
} from '../game/gameEngine.js';

describe('KONSEY gameEngine', () => {
  it('1. Oda kurar, ülke seçer ve Kısa/Uzun mod başlangıcını doğru kurar', () => {
    const { room, hostPlayer } = createRoom('ABCDE', 'Ahmet');
    const p2 = joinRoom(room, 'Buse').player!;
    const p3 = joinRoom(room, 'Can').player!;

    expect(selectCountry(room, hostPlayer.id, 'turkey', 'Yeni Osmanlı').ok).toBe(true);
    expect(selectCountry(room, p2.id, 'turkey').ok).toBe(false); // aynı ülke alınamaz
    expect(selectCountry(room, p2.id, 'switzerland').ok).toBe(true);
    expect(selectCountry(room, p3.id, 'usa').ok).toBe(true);

    // Kısa mod
    expect(startGame(room, hostPlayer.id).ok).toBe(true);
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

    selectCountry(room, hostPlayer.id, 'brazil');
    selectCountry(room, p2.id, 'japan');
    selectCountry(room, p3.id, 'switzerland');
    startGame(room, hostPlayer.id);
    p2.agendas = [];
    p3.agendas = [];

    // CRISIS_BRIEFING -> PROPOSAL
    advancePhase(room);
    expect(room.phase).toBe('PROPOSAL');

    submitProposal(room, hostPlayer.id, 'Penguenlere vergi ve çay verelim', 'peaceful');
    submitProposal(room, p2.id, 'Denizaltıyı müze yapalım', 'economic');

    // PROPOSAL -> CAUCUS (<=4 önerge olduğu için shortlist atlanır)
    advancePhase(room);
    expect(room.phase).toBe('CAUCUS');
    // Brezilya pasifi: kendi önergesi gündeme girdiği için +15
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
    // İsviçre 2 kez ABSTAIN bastı -> +30
    expect(p3.score).toBe(30);
    // Japonya başkasının önergesine YES dedi ve geçti -> +15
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
    advancePhase(emptyRoom); // PROPOSAL
    advancePhase(emptyRoom); // CAUCUS
    expect(emptyRoom.phase).toBe('CAUCUS');
    expect(emptyRoom.proposals).toHaveLength(1);
    expect(emptyRoom.proposals[0].isFallback).toBe(true);
  });

  it('4. Tüm 4 MUN kartı kurallara uygun çalışır', () => {
    const { room, hostPlayer } = createRoom('CARDS', 'Rus');
    const p2 = joinRoom(room, 'Ajan').player!;
    const p3 = joinRoom(room, 'Hedef').player!;
    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'russia');
    selectCountry(room, p2.id, 'turkey');
    selectCountry(room, p3.id, 'usa');
    startGame(room, hostPlayer.id);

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

    // Rusya VETO oynar ve puan kaybetmez
    const rusVeto = hostPlayer.cards.find((c) => c.type === 'VETO')!;
    expect(playCard(room, hostPlayer.id, rusVeto.id, { proposalId: prop.id }).ok).toBe(true);
    expect(prop.vetoedBy?.playerId).toBe(hostPlayer.id);
    expect(hostPlayer.score).toBe(0);
  });

  it('5. Ülke aktif ve pasif güçleri (ABD 2x, Fransa grev, İngiltere Brexit, Kuzey Kore, Vatikan) çalışır', () => {
    const { room, hostPlayer } = createRoom('POWER', 'ABD');
    const pFr = joinRoom(room, 'Fransa').player!;
    const pUk = joinRoom(room, 'İngiltere').player!;
    const pNk = joinRoom(room, 'KuzeyKore').player!;
    const pVat = joinRoom(room, 'Vatikan').player!;

    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'usa');
    selectCountry(room, pFr.id, 'france');
    selectCountry(room, pUk.id, 'uk');
    selectCountry(room, pNk.id, 'north_korea');
    selectCountry(room, pVat.id, 'vatican');

    startGame(room, hostPlayer.id);
    pVat.agendas = [];
    advancePhase(room); // PROPOSAL
    submitProposal(room, hostPlayer.id, 'Barış anlaşması', 'peaceful');
    submitProposal(room, pFr.id, 'Savaş vergisi', 'chaotic');
    advancePhase(room); // CAUCUS
    advancePhase(room); // VOTING

    const prop1 = room.proposals[0];
    const prop2 = room.proposals[1];

    // ABD 2x açar
    expect(useCountryActivePower(room, hostPlayer.id).ok).toBe(true);
    // Fransa ABD'yi greve sokar -> ABD'nin oyları ABSTAIN olur!
    expect(useCountryActivePower(room, pFr.id, hostPlayer.id).ok).toBe(true);
    // İngiltere Brexit yapar (+20 puan, muaf)
    expect(useCountryActivePower(room, pUk.id).ok).toBe(true);
    expect(pUk.score).toBe(20);

    submitVote(room, hostPlayer.id, prop1.id, 'YES'); // forced ABSTAIN!
    submitVote(room, pFr.id, prop1.id, 'NO');
    submitVote(room, pNk.id, prop1.id, 'NO');
    submitVote(room, pVat.id, prop1.id, 'NO');

    submitVote(room, pFr.id, prop2.id, 'NO');
    submitVote(room, pNk.id, prop2.id, 'NO');

    advancePhase(room); // BULLETIN_AWARD
    expect(prop1.passed).toBe(false);
    // Kuzey Kore ret olduğu için +15 ve Kaos +10
    expect(pNk.score).toBe(15);
    expect(room.worldMeters!.chaos).toBe(60);

    // Vatikan 1 ödül oyu alınca +20 (ödül) +10 (pasif) = +30 alır
    submitAwardVote(room, hostPlayer.id, pVat.id);
    advancePhase(room);
    expect(pVat.score).toBe(30);
  });

  it('6. Uzun Mod gizli pakt uyumu/ihaneti ve otomatik ajanda değerlendirmesi çalışır', () => {
    const { room, hostPlayer } = createRoom('PACTS', 'TR');
    const p2 = joinRoom(room, 'Partner').player!;
    const p3 = joinRoom(room, 'Rakip').player!;
    setGameMode(room, hostPlayer.id, 'long');
    selectCountry(room, hostPlayer.id, 'turkey');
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

    advancePhase(room); // PROPOSAL
    submitProposal(room, hostPlayer.id, 'Herkese ücretsiz çay dağıtılsın', 'peaceful');
    advancePhase(room); // CAUCUS

    expect(proposePact(room, hostPlayer.id, p2.id).ok).toBe(true);
    const pactId = room.pacts[0].id;
    expect(respondPact(room, p2.id, pactId, true).ok).toBe(true);
    // Türkiye ilk pakt bonusu +20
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
});
