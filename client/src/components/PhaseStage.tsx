import React, { useState } from 'react';
import { Award, Check, FileText, Flame, Handshake, Newspaper, Shield, Trophy } from 'lucide-react';
import {
  COUNTRY_MAP,
  type PlayerPrivateState,
  type ProposalTone,
  type RoomPublicState,
  type VoteChoice,
} from '@konsey/shared';
import { Stamp } from './Stamp';

interface PhaseStageProps {
  publicState: RoomPublicState;
  privateState: PlayerPrivateState;
  onSubmitProposal: (text: string, tone: ProposalTone) => Promise<void>;
  onSubmitShortlist: (proposalIds: string[]) => Promise<void>;
  onSubmitVote: (proposalId: string, choice: VoteChoice) => Promise<void>;
  onSubmitAward: (targetPlayerId: string) => Promise<void>;
  onUsePower: (targetPlayerId?: string) => Promise<void>;
}

const TONE_LABELS: Record<ProposalTone, { label: string; color: string }> = {
  peaceful: { label: 'Barışçıl', color: 'bg-emerald-100 text-emerald-900 border-emerald-300' },
  economic: { label: 'Ekonomik', color: 'bg-amber-100 text-amber-900 border-amber-300' },
  chaotic: { label: 'Kaotik', color: 'bg-red-100 text-red-900 border-red-300' },
};

export const PhaseStage: React.FC<PhaseStageProps> = ({
  publicState,
  privateState,
  onSubmitProposal,
  onSubmitShortlist,
  onSubmitVote,
  onSubmitAward,
  onUsePower,
}) => {
  const [proposalText, setProposalText] = useState('');
  const [proposalTone, setProposalTone] = useState<ProposalTone>('peaceful');
  const [shortlistPicks, setShortlistPicks] = useState<string[]>([]);
  const [franceTarget, setFranceTarget] = useState('');

  const me = publicState.players.find((p) => p.id === privateState.playerId);
  const myCountryTpl = me?.countryId ? COUNTRY_MAP[me.countryId] : null;
  const crisis = publicState.currentCrisis;
  const shortlisted = publicState.proposals.filter((p) => p.shortlisted);

  // GAME_OVER
  if (publicState.phase === 'GAME_OVER') {
    const reveal = publicState.endgameReveal ?? [];
    return (
      <div className="space-y-6">
        <div className="dossier-card rounded-lg p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#D9CFB8] pb-4">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-slate-500">
                OTURUM SONUÇ BİLDİRGESİ
              </span>
              <h2 className="font-serif-official text-3xl font-bold text-[#1A202C]">
                Genel Kurul Sıralaması & Açılan Dosyalar
              </h2>
            </div>
            <Stamp label="ARŞİVLENDİ" variant="gold" />
          </div>

          <div className="space-y-3">
            {reveal.map((r, idx) => (
              <div
                key={r.playerId}
                className={`rounded border p-4 ${
                  idx === 0
                    ? 'border-[#C9A227] bg-[#FFFBEB]'
                    : 'border-[#D9CFB8] bg-white/80'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-code text-lg font-bold text-[#9A7B16]">
                      #{idx + 1}
                    </span>
                    <span className="text-2xl">{r.countryFlag}</span>
                    <div>
                      <div className="font-serif-official text-lg font-bold text-[#1A202C]">
                        {r.countryName}
                      </div>
                      <div className="text-xs text-slate-600">{r.playerName}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {idx === 0 && <Trophy className="h-5 w-5 text-[#C9A227]" />}
                    <span className="font-mono-code text-xl font-bold text-[#0B192C]">
                      {r.score} puan
                    </span>
                  </div>
                </div>

                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {r.agendas.map((ag) => (
                    <div
                      key={ag.id}
                      className={`rounded border px-3 py-2 text-xs ${
                        ag.completed
                          ? 'border-emerald-400 bg-emerald-50 text-emerald-950'
                          : 'border-slate-300 bg-slate-100 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span>{ag.title}</span>
                        <span>{ag.completed ? `+${ag.points} BAŞARILI` : 'BAŞARISIZ'}</span>
                      </div>
                      <p className="mt-0.5">{ag.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {publicState.passedArchive.length > 0 && (
          <div className="dossier-card rounded-lg p-6">
            <h3 className="mb-3 font-serif-official text-xl font-bold text-[#1A202C]">
              Kabul Edilen BM Kararları Arşivi
            </h3>
            <ul className="space-y-2.5 text-sm">
              {publicState.passedArchive.map((item, i) => (
                <li key={i} className="rounded border border-[#D9CFB8] bg-white/80 p-3">
                  <div className="text-xs font-semibold text-[#9A7B16]">
                    Tur {item.round} • {item.authorCountryName}
                  </div>
                  <p className="mt-1 font-medium text-[#1A202C]">{item.text}</p>
                  {item.amendments.map((am, j) => (
                    <p key={j} className="mt-1 border-l-2 border-[#C9A227] pl-2 text-xs italic text-slate-700">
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
      {crisis && (
        <div className="dossier-card rounded-lg p-5">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 border-b border-[#D9CFB8] pb-2">
            <span className="font-mono-code text-xs font-bold tracking-wider text-[#B91C1C]">
              ACİL BM TELGRAFI • {crisis.code}
            </span>
            {crisis.isSummit ? (
              <Stamp label="BÜYÜK ZİRVE (2x PUAN)" variant="gold" />
            ) : (
              <Stamp label="GÜNDEM KRİZİ" variant="red" />
            )}
          </div>
          <h2 className="font-serif-official text-2xl font-bold text-[#1A202C]">{crisis.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-800">{crisis.briefing}</p>
        </div>
      )}

      {/* CRISIS_BRIEFING */}
      {publicState.phase === 'CRISIS_BRIEFING' && (
        <div className="rounded-lg border border-[#C9A227]/30 bg-[#10243E] p-6 text-center">
          <p className="font-serif-official text-lg text-[#F6F1E7]">
            Delegeler krizi inceliyor... Birazdan çözüm önergesi yazma aşaması başlayacak.
          </p>
          <p className="mt-1 text-xs text-slate-300">
            İpucu: Sağdaki panelden gizli ajandanı şimdiden kontrol et!
          </p>
        </div>
      )}

      {/* PROPOSAL */}
      {publicState.phase === 'PROPOSAL' && (
        <div className="dossier-card rounded-lg p-5">
          <h3 className="font-serif-official text-xl font-bold text-[#1A202C]">
            Çözüm Önergeni Sun
          </h3>
          {me?.hasSubmittedProposal ? (
            <div className="mt-3 rounded border border-emerald-400 bg-emerald-50 p-4 text-sm text-emerald-900">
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
                className="w-full rounded border border-[#C7BCA3] bg-white p-3 text-sm text-[#1A202C] outline-none focus:border-[#0B192C]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-700">Madde Tonu:</span>
                  {(['peaceful', 'economic', 'chaotic'] as ProposalTone[]).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setProposalTone(t)}
                      className={`cursor-pointer rounded border px-3 py-1 text-xs font-semibold transition ${
                        proposalTone === t
                          ? `${TONE_LABELS[t].color} ring-2 ring-[#0B192C]`
                          : 'border-slate-300 bg-white text-slate-600'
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
                  className="cursor-pointer rounded bg-[#0B192C] px-5 py-2 text-sm font-semibold text-[#F6F1E7] hover:bg-[#163254] disabled:opacity-40"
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
        <div className="dossier-card rounded-lg p-5">
          <h3 className="font-serif-official text-xl font-bold text-[#1A202C]">
            Hızlı Gündem Elemesi
          </h3>
          <p className="mt-1 text-xs text-slate-600">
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
                  className={`w-full cursor-pointer rounded border p-3 text-left transition ${
                    selected
                      ? 'border-[#0B192C] bg-[#FFFBEB] ring-2 ring-[#C9A227]'
                      : 'border-[#D9CFB8] bg-white hover:border-[#0B192C]'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span>
                      {pr.authorFlag} {pr.authorCountryName}
                    </span>
                    <span className={`rounded border px-2 py-0.5 ${TONE_LABELS[pr.tone].color}`}>
                      {TONE_LABELS[pr.tone].label}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#1A202C]">{pr.text}</p>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => onSubmitShortlist(shortlistPicks)}
            disabled={shortlistPicks.length === 0 || Boolean(me?.hasVotedShortlist)}
            className="mt-4 cursor-pointer rounded bg-[#0B192C] px-5 py-2 text-sm font-semibold text-[#F6F1E7] disabled:opacity-40"
          >
            {me?.hasVotedShortlist ? 'Seçimin Kaydedildi' : 'Seçimi Onayla'}
          </button>
        </div>
      )}

      {/* CAUCUS & VOTING */}
      {(publicState.phase === 'CAUCUS' || publicState.phase === 'VOTING') && (
        <div className="space-y-4">
          {/* Ülke Aktif Gücü (Sadece VOTING fazında ABD / Fransa / İngiltere için) */}
          {publicState.phase === 'VOTING' &&
            myCountryTpl?.isActivePower &&
            !me?.activePowerUsed && (
              <div className="rounded-lg border border-[#C9A227] bg-[#10243E] p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-bold text-[#C9A227]">
                      <Shield className="h-4 w-4" />
                      Özel Ülke Gücü: {myCountryTpl.passiveTitle}
                    </div>
                    <p className="text-xs text-slate-300">{myCountryTpl.passiveDescription}</p>
                  </div>

                  {me?.countryId === 'france' ? (
                    <div className="flex items-center gap-2">
                      <select
                        value={franceTarget}
                        onChange={(e) => setFranceTarget(e.target.value)}
                        className="rounded border border-slate-600 bg-[#0B192C] px-2.5 py-1.5 text-xs text-[#F6F1E7]"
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
                        onClick={() => franceTarget && onUsePower(franceTarget)}
                        disabled={!franceTarget}
                        className="cursor-pointer rounded bg-[#C9A227] px-3 py-1.5 text-xs font-bold text-[#0B192C] disabled:opacity-40"
                      >
                        Grevi Başlat
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onUsePower()}
                      className="cursor-pointer rounded bg-[#C9A227] px-4 py-1.5 text-xs font-bold text-[#0B192C] hover:bg-[#D8B43C]"
                    >
                      Gücü Kullan
                    </button>
                  )}
                </div>
              </div>
            )}

          {privateState.forcedAbstainThisRound && publicState.phase === 'VOTING' && (
            <div className="rounded border border-amber-500/60 bg-amber-950/60 px-4 py-2 text-xs text-amber-200">
              Fransa Diplomatik Grevi nedeniyle bu tur tüm oyların otomatik ÇEKİMSER sayılıyor!
            </div>
          )}

          {shortlisted.map((pr, idx) => {
            const myVote = privateState.myVotes[pr.id];
            return (
              <div key={pr.id} className="dossier-card rounded-lg p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D9CFB8] pb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono-code text-xs font-bold text-slate-500">
                      MADDE #{idx + 1}
                    </span>
                    <span className="text-lg">{pr.authorFlag}</span>
                    <span className="font-bold text-[#1A202C]">{pr.authorCountryName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`rounded border px-2 py-0.5 text-xs font-semibold ${TONE_LABELS[pr.tone].color}`}>
                      {TONE_LABELS[pr.tone].label}
                    </span>
                    {pr.vetoedBy && <Stamp label="VETO EDİLDİ" variant="red" />}
                  </div>
                </div>

                <p className="mt-3 text-base font-medium text-[#1A202C]">{pr.text}</p>

                {pr.amendments.length > 0 && (
                  <div className="mt-3 space-y-1.5">
                    {pr.amendments.map((am) => (
                      <div
                        key={am.id}
                        className="rounded border-l-4 border-[#C9A227] bg-amber-50 px-3 py-1.5 text-xs text-slate-800"
                      >
                        <span className="font-bold">{am.authorCountryName} Ek Maddesi:</span>{' '}
                        {am.text}
                      </div>
                    ))}
                  </div>
                )}

                {publicState.phase === 'VOTING' && !pr.vetoedBy && (
                  <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#D9CFB8] pt-3">
                    <span className="mr-2 text-xs font-semibold text-slate-600">Oyun:</span>
                    {(['YES', 'NO', 'ABSTAIN'] as VoteChoice[]).map((choice) => {
                      const active = myVote === choice;
                      const label =
                        choice === 'YES' ? 'EVET' : choice === 'NO' ? 'HAYIR' : 'ÇEKİMSER';
                      return (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => onSubmitVote(pr.id, choice)}
                          className={`cursor-pointer rounded border px-4 py-1.5 text-xs font-bold transition ${
                            active
                              ? choice === 'YES'
                                ? 'border-emerald-700 bg-emerald-700 text-white'
                                : choice === 'NO'
                                ? 'border-red-700 bg-red-700 text-white'
                                : 'border-slate-700 bg-slate-700 text-white'
                              : 'border-[#C7BCA3] bg-white text-[#1A202C] hover:border-[#0B192C]'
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
            <div className="dossier-card rounded-lg p-5">
              <div className="mb-2 flex items-center justify-between border-b border-[#D9CFB8] pb-2">
                <span className="flex items-center gap-1.5 font-mono-code text-xs font-bold text-[#0B192C]">
                  <Newspaper className="h-4 w-4 text-[#9A7B16]" />
                  BM SON DAKİKA BÜLTENİ
                </span>
                <Stamp
                  label={publicState.bulletins[0].passedCount > 0 ? 'KARAR GEÇTİ' : 'KİLİTLENDİ'}
                  variant={publicState.bulletins[0].passedCount > 0 ? 'green' : 'red'}
                />
              </div>
              <h3 className="font-serif-official text-xl font-bold text-[#1A202C]">
                {publicState.bulletins[0].headline}
              </h3>
              <p className="mt-2 text-sm text-slate-800">{publicState.bulletins[0].summary}</p>
            </div>
          )}

          {/* Oylama dökümü */}
          <div className="dossier-card rounded-lg p-5">
            <h4 className="mb-3 font-serif-official text-lg font-bold text-[#1A202C]">
              Oylama Sonuçları
            </h4>
            <div className="space-y-3">
              {shortlisted.map((pr) => (
                <div key={pr.id} className="rounded border border-[#D9CFB8] bg-white/80 p-3 text-xs">
                  <div className="flex items-center justify-between font-bold text-[#1A202C]">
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
                          className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-700"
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

          {/* En İyi Diplomat Oylaması */}
          <div className="rounded-lg border border-[#C9A227]/40 bg-[#10243E] p-5">
            <div className="flex items-center gap-2 font-serif-official text-lg font-bold text-[#C9A227]">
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
                      className={`cursor-pointer rounded border px-3.5 py-2 text-xs font-semibold transition ${
                        picked
                          ? 'border-[#C9A227] bg-[#C9A227] text-[#0B192C]'
                          : 'border-slate-600 bg-[#0B192C] text-[#F6F1E7] hover:border-[#C9A227]'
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
