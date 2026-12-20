import React, { useState } from 'react';
import { Check, Eye, Handshake, Lock, MessageSquare, Send } from 'lucide-react';
import {
  CARDS,
  COUNTRY_MAP,
  type CardType,
  type PlayerPrivateState,
  type RoomPublicState,
} from '@konsey/shared';
import { FolderClipSketch, PassedNoteSketch } from './Illustrations';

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
    <aside className="placard-dark flex flex-col p-3.5">
      {/* Dosya Sekmeleri */}
      <div className="mb-3 grid grid-cols-2 gap-1.5 rounded-[2px] border border-[#32473F] bg-[#131E1A] p-1">
        <button
          type="button"
          onClick={() => setTab('dossier')}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-[2px] py-1.5 text-xs font-bold transition ${
            tab === 'dossier' ? 'bg-[#C6973F] text-[#1F1C18]' : 'text-[#C7BEB0] hover:text-white'
          }`}
        >
          <FolderClipSketch className="h-4 w-4" />
          Gizli Dosyam
        </button>
        <button
          type="button"
          onClick={() => setTab('caucus')}
          className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-[2px] py-1.5 text-xs font-bold transition ${
            tab === 'caucus' ? 'bg-[#C6973F] text-[#1F1C18]' : 'text-[#C7BEB0] hover:text-white'
          }`}
        >
          <MessageSquare className="h-3.5 w-3.5" />
          Gizli Kulis
          {pendingIncomingPacts.length > 0 && (
            <span className="font-typewriter rounded-full bg-[#9E2A2B] px-1.5 text-[10px] text-white">
              {pendingIncomingPacts.length}
            </span>
          )}
        </button>
      </div>

      {tab === 'dossier' ? (
        <div className="space-y-4">
          {myCountry && (
            <div className="rounded-[2px] border border-[#C6973F]/40 bg-[#16221E] p-3">
              <div className="font-typewriter text-[11px] font-bold uppercase tracking-wider text-[#C6973F]">
                {myCountry.passiveTitle}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#E5DEC9]">
                {myCountry.passiveDescription}
              </p>
            </div>
          )}

          <div>
            <h3 className="font-typewriter mb-2 text-xs font-bold uppercase tracking-wider text-[#C6973F]">
              Gizli Ajandaların
            </h3>
            <div className="space-y-2">
              {privateState.agendas.map((ag) => (
                <div
                  key={ag.id}
                  className={`rounded-[2px] border p-2.5 text-xs ${
                    ag.completed
                      ? 'border-[#2E8B57] bg-[#193326] text-emerald-100'
                      : 'border-[#32473F] bg-[#16221E]/85 text-[#E5DEC9]'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span className="flex items-center gap-1">
                      {ag.completed && <Check className="h-3.5 w-3.5 text-emerald-400" />}
                      {ag.title}
                    </span>
                    <span className="font-typewriter text-[#C6973F]">+{ag.points}p</span>
                  </div>
                  <p className="mt-1 text-[#C7BEB0]">{ag.description}</p>
                </div>
              ))}
            </div>
          </div>

          {privateState.intelReveals.length > 0 && (
            <div>
              <h3 className="font-typewriter mb-1.5 flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-[#C6973F]">
                <Eye className="h-3.5 w-3.5" /> Lobi İstihbaratı
              </h3>
              <div className="space-y-1.5 text-xs">
                {privateState.intelReveals.map((rev, i) => (
                  <div
                    key={i}
                    className="rounded-[2px] border border-[#C6973F]/40 bg-[#16221E] p-2"
                  >
                    <span className="font-bold text-[#F2EAD9]">{rev.targetCountryName}:</span>{' '}
                    <span className="text-[#C7BEB0]">
                      {rev.categories.map((c) => CATEGORY_TR[c] || c).join(', ')}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-typewriter text-xs font-bold uppercase tracking-wider text-[#C6973F]">
                Konsey Aksiyon Kartların
              </h3>
              {me?.cardsLockedThisRound && (
                <span className="flex items-center gap-1 text-[10px] text-rose-300">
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
                    className={`rounded-[2px] border p-2.5 text-xs ${
                      card.used
                        ? 'border-[#273731] bg-[#141E1B] opacity-45'
                        : 'border-[#C8BA9E]/40 bg-[#16221E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial font-bold text-[#F2EAD9]">{def.name}</span>
                      <button
                        type="button"
                        disabled={disabled}
                        onClick={() => {
                          setActiveCardId(card.id);
                          setCardProposalId(shortlisted[0]?.id ?? '');
                          setCardTargetId(others[0]?.id ?? '');
                          setCardText('');
                        }}
                        className="font-typewriter cursor-pointer rounded-[2px] bg-[#C6973F] px-2.5 py-1 text-[11px] font-bold text-[#1F1C18] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        {card.used ? 'Kullanıldı' : phaseOk ? 'Oyna' : 'Bekle'}
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#C7BEB0]">
                      {def.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {activeCard && (
            <div className="space-y-2.5 rounded-[2px] border border-[#C6973F] bg-[#253831] p-3 text-xs">
              <div className="flex items-center justify-between font-bold text-[#C6973F]">
                <span className="font-typewriter">{CARDS[activeCard.type].shortLabel} KULLAN</span>
                <button
                  onClick={() => setActiveCardId(null)}
                  className="cursor-pointer text-[#C7BEB0] hover:text-white"
                >
                  İptal
                </button>
              </div>

              {(activeCard.type === 'VETO' || activeCard.type === 'AMENDMENT') && (
                <select
                  value={cardProposalId}
                  onChange={(e) => setCardProposalId(e.target.value)}
                  className="w-full rounded-[2px] border border-[#32473F] bg-[#131E1A] p-1.5 text-xs text-[#F2EAD9]"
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
                  className="w-full rounded-[2px] border border-[#32473F] bg-[#131E1A] p-1.5 text-xs text-[#F2EAD9]"
                />
              )}

              {(activeCard.type === 'POINT_OF_ORDER' || activeCard.type === 'LOBBY_INTEL') && (
                <select
                  value={cardTargetId}
                  onChange={(e) => setCardTargetId(e.target.value)}
                  className="w-full rounded-[2px] border border-[#32473F] bg-[#131E1A] p-1.5 text-xs text-[#F2EAD9]"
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
                className="w-full cursor-pointer rounded-[2px] bg-[#C6973F] py-1.5 font-bold text-[#1F1C18]"
              >
                Onayla ve Uygula
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col space-y-3">
          {pendingIncomingPacts.map((pk) => {
            const sender = publicState.players.find((p) => p.id === pk.fromId);
            return (
              <div
                key={pk.id}
                className="rounded-[2px] border border-[#C6973F] bg-[#253831] p-2.5 text-xs"
              >
                <div className="font-bold text-[#C6973F]">
                  <Handshake className="mr-1 inline h-3.5 w-3.5" />
                  {sender?.countryFlag} {sender?.countryName} Gizli Pakt Teklif Etti!
                </div>
                <p className="mt-1 text-[11px] text-[#E5DEC9]">
                  İkiniz de birbirinizin önergesine HAYIR basmazsanız +20 puan. İhanet edene +25!
                </p>
                <div className="mt-2 flex gap-2">
                  <button
                    onClick={() => onRespondPact(pk.id, true)}
                    className="flex-1 cursor-pointer rounded-[2px] bg-[#1F6B45] py-1 font-bold text-white"
                  >
                    Kabul Et
                  </button>
                  <button
                    onClick={() => onRespondPact(pk.id, false)}
                    className="flex-1 cursor-pointer rounded-[2px] bg-[#9E2A2B] py-1 font-bold text-white"
                  >
                    Reddet
                  </button>
                </div>
              </div>
            );
          })}

          <div>
            <label className="font-typewriter mb-1 block text-[11px] font-bold uppercase text-[#A89F91]">
              Kulis Notu Gönderilecek Delege
            </label>
            <div className="flex gap-1.5">
              <select
                value={peerId}
                onChange={(e) => setWhisperTargetId(e.target.value)}
                className="flex-1 rounded-[2px] border border-[#32473F] bg-[#131E1A] px-2 py-1.5 text-xs text-[#F2EAD9]"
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
                  className="flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#C6973F]/60 bg-[#131E1A] px-2.5 py-1 text-xs font-semibold text-[#C6973F] hover:bg-[#253831]"
                >
                  <Handshake className="h-3.5 w-3.5" />
                  Pakt
                </button>
              )}
            </div>
          </div>

          <div className="ruled-paper h-52 space-y-2 overflow-y-auto rounded-[2px] border border-[#C8BA9E] p-2.5 text-xs text-[#1F1C18]">
            {conversation.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-1 text-center text-[#6B5F4D]">
                <PassedNoteSketch className="h-10 w-10 text-[#8A795D]" />
                <span className="font-hand text-lg">
                  Masadan gizlice bir not uzat...
                </span>
              </div>
            ) : (
              conversation.map((m) => {
                const mine = m.fromId === privateState.playerId;
                return (
                  <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] rounded-[2px] border px-2.5 py-1 leading-snug ${
                        mine
                          ? 'border-[#8C651E] bg-[#FFF8E6] text-[#1F1C18]'
                          : 'border-[#C8BA9E] bg-white text-[#1F1C18]'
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
              placeholder="Gizli kulis notu yaz..."
              className="flex-1 rounded-[2px] border border-[#32473F] bg-[#131E1A] px-2.5 py-1.5 text-xs text-[#F2EAD9] outline-none focus:border-[#C6973F]"
            />
            <button
              type="submit"
              disabled={!whisperText.trim()}
              className="cursor-pointer rounded-[2px] bg-[#C6973F] px-3 py-1.5 text-[#1F1C18] disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </div>
      )}
    </aside>
  );
};
