import React, { useState } from 'react';
import { CheckCircle2, Eye, Handshake, Lock, MessageSquare, Send, Sparkles } from 'lucide-react';
import {
  CARDS,
  COUNTRY_MAP,
  type CardType,
  type PlayerPrivateState,
  type RoomPublicState,
} from '@konsey/shared';

interface RightPanelProps {
  publicState: RoomPublicState;
  privateState: PlayerPrivateState;
  onPlayCard: (
    cardId: string,
    type: CardType,
    payload: { proposalId?: string; targetPlayerId?: string; text?: string }
  ) => Promise<void>;
  onSendWhisper: (toId: string, text: string) => Promise<void>;
  onProposePact: (toId: string) => Promise<void>;
  onRespondPact: (pactId: string, accept: boolean) => Promise<void>;
}

const CATEGORY_TR: Record<string, string> = {
  word: 'Kelime Sızdırma',
  voting: 'Oylama Hedefi',
  diplomacy: 'Gizli Pakt/İhanet',
  meter: 'Dünya Göstergesi',
};

export const RightPanel: React.FC<RightPanelProps> = ({
  publicState,
  privateState,
  onPlayCard,
  onSendWhisper,
  onProposePact,
  onRespondPact,
}) => {
  const [tab, setTab] = useState<'dossier' | 'caucus'>('dossier');
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [cardTargetId, setCardTargetId] = useState('');
  const [cardProposalId, setCardProposalId] = useState('');
  const [cardText, setCardText] = useState('');

  const [whisperTargetId, setWhisperTargetId] = useState('');
  const [whisperText, setWhisperText] = useState('');

  const me = publicState.players.find((p) => p.id === privateState.playerId);
  const myCountry = me?.countryId ? COUNTRY_MAP[me.countryId] : null;
  const others = publicState.players.filter((p) => p.id !== privateState.playerId);
  const shortlisted = publicState.proposals.filter((p) => p.shortlisted);

  const selectedPeer = others.find((o) => o.id === whisperTargetId) ?? others[0];
  const peerId = selectedPeer?.id ?? '';

  const conversation = privateState.whispers.filter(
    (w) =>
      (w.fromId === privateState.playerId && w.toId === peerId) ||
      (w.fromId === peerId && w.toId === privateState.playerId)
  );

  const activeCard = privateState.cards.find((c) => c.id === activeCardId);
  const pendingIncomingPacts = privateState.pacts.filter(
    (pk) => pk.toId === privateState.playerId && pk.status === 'pending'
  );

  return (
    <aside className="flex flex-col rounded-lg border border-slate-700/70 bg-[#10243E] p-3.5">
      {/* Sekmeler */}
      <div className="mb-3 grid grid-cols-2 gap-1.5 rounded bg-[#0B192C] p-1">
        <button
          type="button"
          onClick={() => setTab('dossier')}
          className={`cursor-pointer rounded py-1.5 text-xs font-bold transition ${
            tab === 'dossier' ? 'bg-[#C9A227] text-[#0B192C]' : 'text-slate-300 hover:text-white'
          }`}
        >
          Gizli Dosyam
        </button>
        <button
          type="button"
          onClick={() => setTab('caucus')}
          className={`flex cursor-pointer items-center justify-center gap-1 rounded py-1.5 text-xs font-bold transition ${
            tab === 'caucus' ? 'bg-[#C9A227] text-[#0B192C]' : 'text-slate-300 hover:text-white'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Gizli Kulis
          {pendingIncomingPacts.length > 0 && (
            <span className="rounded-full bg-red-600 px-1.5 text-[10px] text-white">
              {pendingIncomingPacts.length}
            </span>
          )}
        </button>
      </div>

      {tab === 'dossier' ? (
        <div className="space-y-4">
          {myCountry && (
            <div className="rounded border border-[#C9A227]/30 bg-[#0B192C]/80 p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#C9A227]">
                Ülke Yeteneğin ({myCountry.passiveTitle})
              </div>
              <p className="mt-1 text-xs text-slate-200">{myCountry.passiveDescription}</p>
            </div>
          )}

          {/* Gizli Ajandalar */}
          <div>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C9A227]">
              Gizli Ajandaların
            </h3>
            <div className="space-y-2">
              {privateState.agendas.map((ag) => (
                <div
                  key={ag.id}
                  className={`rounded border p-2.5 text-xs ${
                    ag.completed
                      ? 'border-emerald-500/60 bg-emerald-950/50 text-emerald-100'
                      : 'border-slate-700 bg-[#0B192C]/70 text-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1">
                      {ag.completed && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                      {ag.title}
                    </span>
                    <span className="font-mono-code text-[#C9A227]">+{ag.points}p</span>
                  </div>
                  <p className="mt-1 text-slate-300">{ag.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* İstihbarat Açılımları */}
          {privateState.intelReveals.length > 0 && (
            <div>
              <h3 className="mb-1.5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-sky-300">
                <Eye className="h-3.5 w-3.5" /> Lobi İstihbaratı
              </h3>
              <div className="space-y-1.5 text-xs">
                {privateState.intelReveals.map((rev, i) => (
                  <div key={i} className="rounded border border-sky-700/50 bg-sky-950/40 p-2">
                    <span className="font-bold text-sky-200">{rev.targetCountryName}:</span>{' '}
                    <span className="text-slate-200">
                      {rev.categories.map((c) => CATEGORY_TR[c] || c).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MUN Kartları */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
                MUN Aksiyon Kartların
              </h3>
              {me?.cardsLockedThisRound && (
                <span className="flex items-center gap-1 text-[10px] text-red-400">
                  <Lock className="h-3 w-3" /> Bu Tur Kilitli
                </span>
              )}
            </div>

            <div className="space-y-2">
              {privateState.cards.map((card) => {
                const def = CARDS[card.type];
                const phaseOk = def.playablePhases.includes(publicState.phase);
                const disabled = card.used || !phaseOk || Boolean(me?.cardsLockedThisRound);

                return (
                  <div
                    key={card.id}
                    className={`rounded border p-2.5 text-xs ${
                      card.used
                        ? 'border-slate-800 bg-[#0B192C]/40 opacity-45'
                        : 'border-slate-600 bg-[#0B192C]/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#F6F1E7]">{def.name}</span>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setActiveCardId(card.id);
                          setCardProposalId(shortlisted[0]?.id ?? '');
                          setCardTargetId(others[0]?.id ?? '');
                          setCardText('');
                        }}
                        className="cursor-pointer rounded bg-[#C9A227] px-2.5 py-1 text-[11px] font-bold text-[#0B192C] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        {card.used ? 'Kullanıldı' : phaseOk ? 'Oyna' : 'Faz Bekle'}
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-slate-300">{def.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Kart Oynama Alt Formu */}
          {activeCard && (
            <div className="rounded border border-[#C9A227] bg-[#163254] p-3 text-xs space-y-2.5">
              <div className="flex items-center justify-between font-bold text-[#C9A227]">
                <span className="flex items-center gap-1">
                  <Sparkles className="h-3.5 w-3.5" /> {CARDS[activeCard.type].shortLabel} Kullan
                </span>
                <button
                  onClick={() => setActiveCardId(null)}
                  className="cursor-pointer text-slate-300 hover:text-white"
                >
                  İptal
                </button>
              </div>

              {(activeCard.type === 'VETO' || activeCard.type === 'AMENDMENT') && (
                <select
                  value={cardProposalId}
                  onChange={(e) => setCardProposalId(e.target.value)}
                  className="w-full rounded border border-slate-600 bg-[#0B192C] p-1.5 text-xs text-white"
                >
                  {shortlisted.map((pr) => (
                    <option key={pr.id} value={pr.id}>
                      {pr.authorCountryName}: {pr.text.slice(0, 40)}...
                    </option>
                  ))}
                </select>
              )}

              {activeCard.type === 'AMENDMENT' && (
                <input
                  type="text"
                  maxLength={140}
                  value={cardText}
                  onChange={(e) => setCardText(e.target.value)}
                  placeholder="Ek madde cümlesini yaz..."
                  className="w-full rounded border border-slate-600 bg-[#0B192C] p-1.5 text-xs text-white"
                />
              )}

              {(activeCard.type === 'POINT_OF_ORDER' || activeCard.type === 'LOBBY_INTEL') && (
                <select
                  value={cardTargetId}
                  onChange={(e) => setCardTargetId(e.target.value)}
                  className="w-full rounded border border-slate-600 bg-[#0B192C] p-1.5 text-xs text-white"
                >
                  {others.map((o) => (
                    <option key={o.id} value={o.id}>
                      {o.countryFlag} {o.countryName}
                    </option>
                  ))}
                </select>
              )}

              <button
                type="button"
                onClick={async () => {
                  await onPlayCard(activeCard.id, activeCard.type, {
                    proposalId: cardProposalId || undefined,
                    targetPlayerId: cardTargetId || undefined,
                    text: cardText || undefined,
                  });
                  setActiveCardId(null);
                }}
                className="w-full cursor-pointer rounded bg-[#C9A227] py-1.5 font-bold text-[#0B192C]"
              >
                Onayla ve Patlat
              </button>
            </div>
          )}
        </div>
      ) : (
        /* GİZLİ KULİS (DM + PAKT) */
        <div className="flex flex-col space-y-3">
          {pendingIncomingPacts.map((pk) => {
            const sender = publicState.players.find((p) => p.id === pk.fromId);
            return (
              <div
                key={pk.id}
                className="rounded border border-[#C9A227] bg-[#163254] p-2.5 text-xs"
              >
                <div className="font-bold text-[#C9A227]">
                  <Handshake className="mr-1 inline h-3.5 w-3.5" />
                  {sender?.countryFlag} {sender?.countryName} Gizli Pakt Teklif Etti!
                </div>
                <p className="mt-1 text-[11px] text-slate-200">
                  İkiniz de birbirinizin önergesine HAYIR basmazsanız +20 puan. İhanet edene +25!
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => onRespondPact(pk.id, true)}
                    className="flex-1 cursor-pointer rounded bg-emerald-600 py-1 font-bold text-white"
                  >
                    Kabul Et
                  </button>
                  <button
                    onClick={() => onRespondPact(pk.id, false)}
                    className="flex-1 cursor-pointer rounded bg-red-700 py-1 font-bold text-white"
                  >
                    Reddet
                  </button>
                </div>
              </div>
            );
          })}

          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase text-slate-400">
              Kulis Yapılacak Delege
            </label>
            <div className="flex gap-1.5">
              <select
                value={peerId}
                onChange={(e) => setWhisperTargetId(e.target.value)}
                className="flex-1 rounded border border-slate-600 bg-[#0B192C] px-2 py-1.5 text-xs text-white"
              >
                {others.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.countryFlag} {o.countryName}
                  </option>
                ))}
              </select>
              {publicState.mode === 'long' && publicState.phase === 'CAUCUS' && peerId && (
                <button
                  type="button"
                  onClick={() => onProposePact(peerId)}
                  title="Gizli Pakt Teklif Et"
                  className="flex cursor-pointer items-center gap-1 rounded border border-[#C9A227]/60 bg-[#0B192C] px-2.5 py-1 text-xs font-semibold text-[#C9A227] hover:bg-[#163254]"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  Pakt
                </button>
              )}
            </div>
          </div>

          <div className="h-52 space-y-2 overflow-y-auto rounded border border-slate-700/70 bg-[#0B192C]/70 p-2.5 text-xs">
            {conversation.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center text-slate-500">
                Henüz gizli mesaj yok. Buradan ittifak veya blöf çevirebilirsin.
              </div>
            ) : (
              conversation.map((m) => {
                const mine = m.fromId === privateState.playerId;
                return (
                  <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] rounded px-2.5 py-1.5 ${
                        mine ? 'bg-[#C9A227] text-[#0B192C]' : 'bg-[#163254] text-[#F6F1E7]'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!peerId || !whisperText.trim()) return;
              await onSendWhisper(peerId, whisperText);
              setWhisperText('');
            }}
            className="flex gap-1.5"
          >
            <input
              type="text"
              maxLength={240}
              value={whisperText}
              onChange={(e) => setWhisperText(e.target.value)}
              placeholder="Gizli mesaj yaz..."
              className="flex-1 rounded border border-slate-600 bg-[#0B192C] px-2.5 py-1.5 text-xs text-white outline-none focus:border-[#C9A227]"
            />
            <button
              type="submit"
              disabled={!whisperText.trim()}
              className="cursor-pointer rounded bg-[#C9A227] px-3 py-1.5 text-[#0B192C] disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};
