import React, { useState } from 'react';
import { Award, Check, FileText, Flame, Handshake, Newspaper, Shield } from 'lucide-react';
import {
  COUNTRY_MAP,
  getCrisisDispatch,
  type PlayerPrivateState,
  type ProposalTone,
  type RoomPublicState,
  type VoteChoice,
} from '@konsey/shared';
import { CharacterAvatar } from './CharacterAvatar';
import { GavelSketch, LaurelMedalSketch, TelegraphSketch } from './Illustrations';
import { Stamp } from './Stamp';

interface PhaseStageProps {
  publicState: RoomPublicState;
  privateState: PlayerPrivateState;
  onSubmitProposal: (text: string, tone: ProposalTone) => Promise<void>;
  onSubmitShortlist: (proposalIds: string[]) => Promise<void>;
  onSubmitVote: (proposalId: string, choice: VoteChoice) => Promise<void>;
  onSubmitAward: (targetPlayerId: string) => Promise<void>;
  onSubmitSchemerAward: (targetPlayerId: string) => Promise<void>;
  onUsePower: (targetPlayerId?: string) => Promise<void>;
}

const TONE_LABELS: Record<ProposalTone, { label: string; color: string }> = {
  peaceful: { label: 'Barışçıl', color: 'bg-[#E3EFE6] text-[#1D5636] border-[#9EC5AC]' },
  economic: { label: 'Ekonomik', color: 'bg-[#F5ECD4] text-[#6E5116] border-[#D6BE82]' },
  chaotic: { label: 'Kaotik', color: 'bg-[#F7E3E3] text-[#7A1E1F] border-[#D49A9A]' },
};

export const PhaseStage: React.FC<PhaseStageProps> = ({
  publicState,
  privateState,
  onSubmitProposal,
  onSubmitShortlist,
  onSubmitVote,
  onSubmitAward,
  onSubmitSchemerAward,
  onUsePower,
}) => {
  const [proposalText, setProposalText] = useState('');
  const [proposalTone, setProposalTone] = useState<ProposalTone>('peaceful');
  const [shortlistPicks, setShortlistPicks] = useState<string[]>([]);
  const [strikeTarget, setStrikeTarget] = useState('');

  const me = publicState.players.find((p) => p.id === privateState.playerId);
  const myCountryTpl = me?.countryId ? COUNTRY_MAP[me.countryId] : null;
  const crisis = publicState.currentCrisis;
  const shortlisted = publicState.proposals.filter((p) => p.shortlisted);

  if (publicState.phase === 'GAME_OVER') {
    const reveal = publicState.endgameReveal ?? [];
    return (
      <div className="space-y-6">
        <div className="paper-sheet p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#C8BA9E] pb-4">
            <div className="flex items-center gap-3">
              <LaurelMedalSketch className="h-11 w-11 shrink-0 text-[#8C651E]" />
              <div>
                <span className="font-typewriter text-xs uppercase tracking-wider text-[#6B5F4D]">
                  OTURUM SONUÇ BİLDİRGESİ
                </span>
                <h2 className="font-editorial text-2xl font-bold text-[#1F1C18] sm:text-3xl">
                  Genel Kurul Sıralaması & Açılan Dosyalar
                </h2>
              </div>
            </div>
            <Stamp label="ARŞİVLENDİ" variant="gold" />
          </div>

          <div className="space-y-3">
            {reveal.map((r, idx) => {
              const playerMeta = publicState.players.find((p) => p.id === r.playerId);
              return (
              <div
                key={r.playerId}
                className={`rounded-[2px] border p-4 ${
                  idx === 0
                    ? 'border-2 border-[#8C651E] bg-[#FFF8E6]'
                    : 'border-[#C8BA9E] bg-[#FAF6EC]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-typewriter text-lg font-bold text-[#8C651E]">
                      #{idx + 1}
                    </span>
                    <CharacterAvatar
                      appearance={playerMeta?.characterAppearance}
                      characterId={playerMeta?.characterId}
                      size="sm"
                    />
                    <span className="text-2xl">{r.countryFlag}</span>
                    <div>
                      <div className="font-editorial text-lg font-bold text-[#1F1C18]">
                        {r.countryName}
                      </div>
                      <div className="text-xs text-[#5C5344]">{r.playerName}</div>
                    </div>
                  </div>
                  <span className="font-typewriter text-xl font-bold text-[#1F1C18]">
                    {r.score} puan
                  </span>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {r.agendas.map((ag) => (
                    <div
                      key={ag.id}
                      className={`rounded-[2px] border px-3 py-2 text-xs ${
                        ag.completed
                          ? 'border-[#1F6B45] bg-[#E3EFE6] text-[#153D27]'
                          : 'border-[#C8BA9E] bg-[#EAE2CF] text-[#5C5344]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{ag.title}</span>
                        <span className="font-typewriter">
                          {ag.completed ? `+${ag.points} BAŞARILI` : 'BAŞARISIZ'}
                        </span>
                      </div>
                      <p className="mt-0.5">{ag.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              );
            })}
          </div>
        </div>

        {publicState.passedArchive.length > 0 && (
          <div className="paper-sheet p-6">
            <h3 className="font-editorial mb-3 text-xl font-bold text-[#1F1C18]">
              Kabul Edilen Konsey Kararları Arşivi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {publicState.passedArchive.map((item, i) => (
                <li
                  key={i}
                  className="rounded-[2px] border border-[#C8BA9E] bg-[#FAF6EC] p-3"
                >
                  <div className="font-typewriter text-xs font-bold text-[#8C651E]">
                    TUR {item.round} • {item.authorCountryName}
                  </div>
                  <p className="mt-1 font-medium text-[#1F1C18]">{item.text}</p>
                  {item.amendments.map((am, j) => (
                    <p
                      key={j}
                      className="mt-1 border-l-2 border-[#C6973F] pl-2 text-xs italic text-[#4A4236]"
                    >
                      + Ek Madde: {am}
                    </p>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Kriz Telgrafı */}
      {crisis && (() => {
        const dispatch = getCrisisDispatch(crisis);
        return (
          <div className="paper-sheet p-5">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8BA9E] pb-2">
              <span className="font-typewriter flex items-center gap-2 text-xs font-bold tracking-wider text-[#9E2A2B]">
                <TelegraphSketch className="h-6 w-6 text-[#9E2A2B]" />
                {dispatch.urgencyLabel} • {crisis.code}
              </span>
              {crisis.isSummit ? (
                <Stamp label="BÜYÜK ZİRVE (2x PUAN)" variant="gold" />
              ) : (
                <Stamp label="ACİL TELGRAF" variant="red" />
              )}
            </div>

            <div className="mb-2 rounded-[2px] border-l-4 border-[#9E2A2B] bg-[#F7E3E3]/70 px-3 py-1.5 font-typewriter text-[11px] font-bold text-[#7A1E1F]">
              {dispatch.tickerLine}
            </div>

            <h2 className="font-editorial text-2xl font-bold text-[#1F1C18]">{crisis.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#363028]">{crisis.briefing}</p>

            {(publicState.phase === 'CRISIS_BRIEFING' || publicState.phase === 'PROPOSAL') && (
              <div className="mt-3.5 space-y-2 border-t border-[#DFD5C0] pt-3">
                <ul className="space-y-1 text-xs text-[#4A4236]">
                  {dispatch.fieldIntel.map((line, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="font-typewriter font-bold text-[#9E2A2B]">▸</span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
                <div className="rounded-[2px] bg-[#FAF6EC] px-2.5 py-1.5 text-[11px] font-semibold text-[#8C651E]">
                  {dispatch.stakesSummary}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* CRISIS_BRIEFING */}
      {publicState.phase === 'CRISIS_BRIEFING' && (
        <div className="placard-dark p-6 text-center">
          <p className="font-editorial text-lg text-[#F2EAD9]">
            Delegeler telgrafı inceliyor... Birazdan çözüm önergesi yazma aşaması başlayacak.
          </p>
          <p className="font-hand mt-1 text-xl text-[#D8CBB3]">
            İpucu: Sağdaki Gizli Dosya sekmesinden ajandanı şimdiden oku!
          </p>
        </div>
      )}

      {/* PROPOSAL */}
      {publicState.phase === 'PROPOSAL' && (
        <div className="paper-sheet p-5">
          <h3 className="font-editorial text-xl font-bold text-[#1F1C18]">
            Çözüm Önergeni Kaleme Al
          </h3>
          {me?.hasSubmittedProposal ? (
            <div className="mt-3 rounded-[2px] border border-[#1F6B45] bg-[#E3EFE6] p-4 text-sm text-[#153D27]">
              <div className="flex items-center gap-2 font-bold">
                <Check className="h-4 w-4" />
                Önergen Genel Sekreterliğe teslim edildi. Diğer delegeler bekleniyor...
              </div>
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!proposalText.trim()) return;
                await onSubmitProposal(proposalText, proposalTone);
                setProposalText('');
              }}
              className="mt-3 space-y-4"
            >
              <textarea
                rows={3}
                maxLength={220}
                value={proposalText}
                onChange={(e) => setProposalText(e.target.value)}
                placeholder="1-2 cümlelik resmi çözüm maddeni yaz (gizli ajandandaki kelimeyi sızdırmayı unutma)..."
                className="ruled-paper w-full rounded-[2px] border border-[#B5A587] p-3 text-sm text-[#1F1C18] outline-none focus:border-[#1F1C18]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-typewriter text-xs font-bold text-[#4A4236]">TON:</span>
                  {(['peaceful', 'economic', 'chaotic'] as ProposalTone[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProposalTone(t)}
                      className={`cursor-pointer rounded-[2px] border px-3 py-1 text-xs font-semibold transition ${
                        proposalTone === t
                          ? `${TONE_LABELS[t].color} ring-2 ring-[#1F1C18]`
                          : 'border-[#C8BA9E] bg-[#FAF6EC] text-[#5C5344]'
                      }`}
                    >
                      {t === 'peaceful' && <Handshake className="mr-1 inline h-3.5 w-3.5" />}
                      {t === 'economic' && <FileText className="mr-1 inline h-3.5 w-3.5" />}
                      {t === 'chaotic' && <Flame className="mr-1 inline h-3.5 w-3.5" />}
                      {TONE_LABELS[t].label}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={proposalText.trim().length < 3}
                  className="cursor-pointer rounded-[2px] bg-[#1F2F2A] px-5 py-2 text-sm font-semibold text-[#F2EAD9] hover:bg-[#2A3F38] disabled:opacity-40"
                >
                  Kürsüye Gönder
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* SHORTLIST */}
      {publicState.phase === 'SHORTLIST' && (
        <div className="paper-sheet p-5">
          <h3 className="font-editorial text-xl font-bold text-[#1F1C18]">
            Hızlı Gündem Elemesi
          </h3>
          <p className="mt-1 text-xs text-[#5C5344]">
            Çok fazla önerge geldi! Oylamaya çıkmasını istediğin en fazla 2 önergeyi seç.
          </p>

          <div className="mt-4 space-y-2.5">
            {publicState.proposals.map((pr) => {
              const selected = shortlistPicks.includes(pr.id);
              return (
                <button
                  key={pr.id}
                  type="button"
                  onClick={() => {
                    setShortlistPicks((prev) =>
                      prev.includes(pr.id)
                        ? prev.filter((id) => id !== pr.id)
                        : prev.length < 2
                        ? [...prev, pr.id]
                        : prev
                    );
                  }}
                  className={`w-full cursor-pointer rounded-[2px] border p-3 text-left transition ${
                    selected
                      ? 'border-2 border-[#1F1C18] bg-[#FFF8E6]'
                      : 'border-[#C8BA9E] bg-[#FAF6EC] hover:border-[#1F1C18]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-[#4A4236]">
                    <span>
                      {pr.authorFlag} {pr.authorCountryName}
                    </span>
                    <span className={`rounded-[2px] border px-2 py-0.5 ${TONE_LABELS[pr.tone].color}`}>
                      {TONE_LABELS[pr.tone].label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#1F1C18]">{pr.text}</p>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onSubmitShortlist(shortlistPicks)}
            disabled={shortlistPicks.length === 0 || Boolean(me?.hasVotedShortlist)}
            className="mt-4 cursor-pointer rounded-[2px] bg-[#1F2F2A] px-5 py-2 text-sm font-semibold text-[#F2EAD9] disabled:opacity-40"
          >
            {me?.hasVotedShortlist ? 'Seçimin Kaydedildi' : 'Seçimi Onayla'}
          </button>
        </div>
      )}

      {/* CAUCUS & VOTING */}
      {(publicState.phase === 'CAUCUS' || publicState.phase === 'VOTING') && (
        <div className="space-y-4">
          {publicState.phase === 'VOTING' && (
            <div className="placard-dark flex items-center justify-between px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <GavelSketch className="h-7 w-7 text-[#C6973F]" />
                <span className="font-editorial text-base font-bold text-[#F2EAD9]">
                  Genel Kurul Oylaması Açık — Pusulalar İşleniyor
                </span>
              </div>
              <span className="font-typewriter text-xs text-[#C6973F]">OYUNUZU VERİN</span>
            </div>
          )}

          {publicState.phase === 'VOTING' &&
            myCountryTpl?.isActivePower &&
            !me?.activePowerUsed && (
              <div className="placard-dark border-[#C6973F]/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#C6973F]">
                      <Shield className="h-4 w-4" />
                      Özel Ülke Gücü: {myCountryTpl.passiveTitle}
                    </div>
                    <p className="text-xs text-[#D8CBB3]">{myCountryTpl.passiveDescription}</p>
                  </div>

                  {me?.countryId === 'montclair' ? (
                    <div className="flex items-center gap-2">
                      <select
                        value={strikeTarget}
                        onChange={(e) => setStrikeTarget(e.target.value)}
                        className="rounded-[2px] border border-[#32473F] bg-[#131E1A] px-2.5 py-1.5 text-xs text-[#F2EAD9]"
                      >
                        <option value="">Hedef ülke seç...</option>
                        {publicState.players
                          .filter((p) => p.id !== privateState.playerId)
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.countryFlag} {p.countryName}
                            </option>
                          ))}
                      </select>
                      <button
                        onClick={() => strikeTarget && onUsePower(strikeTarget)}
                        disabled={!strikeTarget}
                        className="cursor-pointer rounded-[2px] bg-[#C6973F] px-3 py-1.5 text-xs font-bold text-[#1F1C18] disabled:opacity-40"
                      >
                        Grevi Başlat
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onUsePower()}
                      className="cursor-pointer rounded-[2px] bg-[#C6973F] px-4 py-1.5 text-xs font-bold text-[#1F1C18] hover:bg-[#D4A64E]"
                    >
                      Gücü Kullan
                    </button>
                  )}
                </div>
              </div>
            )}

          {privateState.forcedAbstainThisRound && publicState.phase === 'VOTING' && (
            <div className="border-l-4 border-[#C6973F] bg-[#2D2719] px-4 py-2 text-xs text-amber-200">
              Diplomatik Grev nedeniyle bu tur tüm oyların otomatik ÇEKİMSER sayılıyor!
            </div>
          )}

          {shortlisted.map((pr, idx) => {
            const myVote = privateState.myVotes[pr.id];
            return (
              <div key={pr.id} className="paper-sheet p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8BA9E] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-typewriter text-xs font-bold text-[#6B5F4D]">
                      MADDE #{idx + 1}
                    </span>
                    <span className="text-lg">{pr.authorFlag}</span>
                    <span className="font-editorial font-bold text-[#1F1C18]">
                      {pr.authorCountryName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`rounded-[2px] border px-2 py-0.5 text-xs font-semibold ${TONE_LABELS[pr.tone].color}`}
                    >
                      {TONE_LABELS[pr.tone].label}
                    </span>
                    {pr.vetoedBy && <Stamp label="VETO EDİLDİ" variant="red" />}
                  </div>
                </div>

                <p className="mt-3 text-base font-medium leading-relaxed text-[#1F1C18]">
                  {pr.text}
                </p>

                {pr.amendments.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {pr.amendments.map((am) => (
                      <div
                        key={am.id}
                        className="border-l-4 border-[#C6973F] bg-[#FBF3DF] px-3 py-1.5 text-xs text-[#363028]"
                      >
                        <span className="font-bold">{am.authorCountryName} Ek Maddesi:</span>{' '}
                        {am.text}
                      </div>
                    ))}
                  </div>
                )}

                {publicState.phase === 'VOTING' && !pr.vetoedBy && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#C8BA9E] pt-3">
                    <span className="font-typewriter mr-2 text-xs font-bold text-[#5C5344]">
                      OYUNUZ:
                    </span>
                    {(['YES', 'NO', 'ABSTAIN'] as VoteChoice[]).map((choice) => {
                      const active = myVote === choice;
                      const label =
                        choice === 'YES' ? 'EVET' : choice === 'NO' ? 'HAYIR' : 'ÇEKİMSER';
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => onSubmitVote(pr.id, choice)}
                          className={`font-typewriter cursor-pointer rounded-[2px] border px-4 py-1.5 text-xs font-bold transition ${
                            active
                              ? choice === 'YES'
                                ? 'border-[#1F6B45] bg-[#1F6B45] text-white'
                                : choice === 'NO'
                                ? 'border-[#9E2A2B] bg-[#9E2A2B] text-white'
                                : 'border-[#4A4236] bg-[#4A4236] text-white'
                              : 'border-[#B5A587] bg-[#FAF6EC] text-[#1F1C18] hover:border-[#1F1C18]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* BULLETIN_AWARD */}
      {publicState.phase === 'BULLETIN_AWARD' && (
        <div className="space-y-4">
          {publicState.bulletins[0] && (
            <div className="paper-sheet p-5">
              <div className="mb-2 flex items-center justify-between border-b border-[#C8BA9E] pb-2">
                <span className="font-typewriter flex items-center gap-1.5 text-xs font-bold text-[#1F1C18]">
                  <Newspaper className="h-4 w-4 text-[#8C651E]" />
                  KONSEY SON DAKİKA BÜLTENİ
                </span>
                <Stamp
                  label={publicState.bulletins[0].passedCount > 0 ? 'KARAR GEÇTİ' : 'KİLİTLENDİ'}
                  variant={publicState.bulletins[0].passedCount > 0 ? 'green' : 'red'}
                />
              </div>
              <h3 className="font-editorial text-xl font-bold text-[#1F1C18]">
                {publicState.bulletins[0].headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#363028]">
                {publicState.bulletins[0].summary}
              </p>
            </div>
          )}

          <div className="paper-sheet p-5">
            <h4 className="font-editorial mb-3 text-lg font-bold text-[#1F1C18]">
              Oylama Dökümü
            </h4>
            <div className="space-y-3">
              {shortlisted.map((pr) => (
                <div
                  key={pr.id}
                  className="rounded-[2px] border border-[#C8BA9E] bg-[#FAF6EC] p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2 font-bold text-[#1F1C18]">
                    <span>
                      {pr.authorFlag} {pr.authorCountryName}: {pr.text}
                    </span>
                    <Stamp
                      label={pr.vetoedBy ? 'VETO' : pr.passed ? 'KABUL' : 'RET'}
                      variant={pr.passed ? 'green' : 'red'}
                    />
                  </div>
                  {pr.votesRevealed && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {pr.votesRevealed.map((v) => (
                        <span
                          key={v.playerId}
                          className="rounded-[2px] border border-[#D4C9B2] bg-[#F2EAD9] px-2 py-0.5 text-[11px] text-[#363028]"
                        >
                          {v.countryName}:{' '}
                          <strong>
                            {v.exempt
                              ? 'MUAF'
                              : v.choice === 'YES'
                              ? 'EVET'
                              : v.choice === 'NO'
                              ? 'HAYIR'
                              : 'ÇEKİMSER'}
                          </strong>
                          {v.weight > 1 ? ' (2x)' : ''}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="placard-dark border-[#C6973F]/45 p-5">
            <div className="font-editorial flex items-center gap-2 text-lg font-bold text-[#C6973F]">
              <Award className="h-5 w-5" />
              Turun En İyi Diplomatı / En Komik Maddesi (+20 Puan)
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {publicState.players
                .filter((p) => p.id !== privateState.playerId)
                .map((p) => {
                  const picked = privateState.myAwardVote === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSubmitAward(p.id)}
                      className={`cursor-pointer rounded-[2px] border px-3.5 py-2 text-xs font-semibold transition ${
                        picked
                          ? 'border-[#C6973F] bg-[#C6973F] text-[#1F1C18]'
                          : 'border-[#32473F] bg-[#16221E] text-[#F2EAD9] hover:border-[#C6973F]'
                      }`}
                    >
                      {p.countryFlag} {p.countryName}
                    </button>
                  );
                })}
            </div>
          </div>

          <div className="placard-dark border-[#9E2A2B]/60 p-5">
            <div className="font-editorial flex items-center gap-2 text-lg font-bold text-rose-300">
              <Flame className="h-5 w-5" />
              Gecenin Kulis Kurdu — En Kurnaz Hamle (+15 Puan)
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {publicState.players
                .filter((p) => p.id !== privateState.playerId)
                .map((p) => {
                  const picked = privateState.mySchemerVote === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSubmitSchemerAward(p.id)}
                      className={`cursor-pointer rounded-[2px] border px-3.5 py-2 text-xs font-semibold transition ${
                        picked
                          ? 'border-rose-400 bg-rose-400 text-[#1F1C18]'
                          : 'border-[#32473F] bg-[#16221E] text-[#F2EAD9] hover:border-rose-400'
                      }`}
                    >
                      {p.countryFlag} {p.countryName}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
