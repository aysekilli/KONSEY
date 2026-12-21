import React, { useEffect, useState } from 'react';
import { Check, Crown, Lock } from 'lucide-react';
import { COUNTRY_MAP, type RoomPublicState } from '@konsey/shared';
import { CharacterAvatar } from './CharacterAvatar';
import { InkUnderline } from './Illustrations';
import { Stamp } from './Stamp';

interface DelegateListProps {
  publicState: RoomPublicState;
  playerId: string;
}

export const DelegateList: React.FC<DelegateListProps> = ({ publicState, playerId }) => {
  const sorted = [...publicState.players].sort((a, b) => b.score - a.score);
  const [now, setNow] = useState(() => publicState.serverNow ?? Date.now());

  useEffect(() => {
    const offset = (publicState.serverNow ?? Date.now()) - Date.now();
    setNow(Date.now() + offset);
    if (!publicState.players.some((p) => Boolean(p.pointOfOrderUntil))) {
      return;
    }
    const id = setInterval(() => {
      setNow(Date.now() + offset);
    }, 1000);
    return () => clearInterval(id);
  }, [publicState.serverNow, publicState.players]);

  return (
    <aside className="placard-dark flex flex-col gap-3 p-3.5">
      <div className="border-b border-[#32473F] pb-2">
        <div className="flex items-center justify-between">
          <h2 className="font-editorial text-base font-bold text-[#C6973F]">
            Masadaki Delegeler
          </h2>
          <span className="font-typewriter text-xs text-[#A89F91]">{sorted.length} Üye</span>
        </div>
        <InkUnderline className="mt-0.5 h-1.5 w-28 text-[#C6973F]/45" />
      </div>

      <ul className="space-y-2">
        {sorted.map((p) => {
          const tpl = p.countryId ? COUNTRY_MAP[p.countryId] : null;
          const hasPointOfOrder = Boolean(p.pointOfOrderUntil && p.pointOfOrderUntil > now);
          const doneThisPhase =
            (publicState.phase === 'PROPOSAL' && p.hasSubmittedProposal) ||
            (publicState.phase === 'SHORTLIST' && p.hasVotedShortlist) ||
            (publicState.phase === 'VOTING' && p.hasVotedAllProposals) ||
            (publicState.phase === 'BULLETIN_AWARD' && p.hasVotedAward);

          return (
            <li
              key={p.id}
              title={tpl ? `${tpl.passiveTitle}: ${tpl.passiveDescription}` : ''}
              className={`rounded-[2px] border p-2.5 transition ${
                p.id === playerId
                  ? 'border-[#C6973F]/80 bg-[#253831]'
                  : 'border-[#32473F] bg-[#16221E]/75'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <CharacterAvatar
                    appearance={p.characterAppearance}
                    characterId={p.characterId}
                    size="sm"
                  />
                  <span className="text-xl leading-none">{p.countryFlag ?? '🏳️'}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 truncate text-sm font-semibold text-[#F2EAD9]">
                      <span className="truncate">{p.countryName ?? p.name}</span>
                      {p.isHost && <Crown className="h-3.5 w-3.5 shrink-0 text-[#C6973F]" />}
                      {p.isBot && (
                        <span className="font-typewriter shrink-0 rounded-[2px] border border-[#32473F] bg-[#121C19] px-1 py-0.2 text-[9px] font-bold text-[#C6973F]">
                          BOT
                        </span>
                      )}
                    </div>
                    <div className="truncate text-[11px] text-[#A89F91]">
                      {p.name} {p.id === playerId ? '• (sen)' : ''}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-typewriter text-sm font-bold text-[#C6973F]">
                    {p.score} p
                  </div>
                  {doneThisPhase && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-300">
                      <Check className="h-3 w-3" /> Hazır
                    </span>
                  )}
                </div>
              </div>

              {(hasPointOfOrder || p.cardsLockedThisRound) && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {hasPointOfOrder && <Stamp label="USUL İTİRAZI!" variant="red" />}
                  {p.cardsLockedThisRound && (
                    <span className="inline-flex items-center gap-1 rounded-[2px] bg-[#3A1B1B] px-1.5 py-0.5 text-[10px] text-rose-200">
                      <Lock className="h-2.5 w-2.5" /> Kart Kilitli
                    </span>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {publicState.eventLog.length > 0 && (
        <div className="mt-1 border-t border-[#32473F] pt-2.5">
          <div className="font-typewriter mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#A89F91]">
            Tutanak Defteri
          </div>
          <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs">
            {publicState.eventLog.slice(0, 8).map((ev) => (
              <div
                key={ev.id}
                className={`rounded-[2px] px-2 py-1 ${
                  ev.tone === 'stamp'
                    ? 'border-l-2 border-[#B03A3A] bg-[#331919] text-rose-200'
                    : ev.tone === 'warning'
                    ? 'border-l-2 border-[#C6973F] bg-[#2D2719] text-amber-200'
                    : 'bg-[#131E1A] text-[#C7BEB0]'
                }`}
              >
                {ev.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
};
