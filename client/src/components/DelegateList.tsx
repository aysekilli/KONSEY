import React from 'react';
import { CheckCircle2, Crown, Lock } from 'lucide-react';
import { COUNTRY_MAP, type RoomPublicState } from '@konsey/shared';
import { Stamp } from './Stamp';

interface DelegateListProps {
  publicState: RoomPublicState;
  playerId: string;
}

export const DelegateList: React.FC<DelegateListProps> = ({ publicState, playerId }) => {
  const sorted = [...publicState.players].sort((a, b) => b.score - a.score);
  const now = Date.now();

  return (
    <aside className="flex flex-col gap-3 rounded-lg border border-slate-700/70 bg-[#10243E] p-3.5">
      <div className="flex items-center justify-between border-b border-slate-700/70 pb-2">
        <h2 className="font-serif-official text-base font-bold text-[#C9A227]">
          Genel Kurul Delegeleri
        </h2>
        <span className="font-mono-code text-xs text-slate-400">{sorted.length} Üye</span>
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
              className={`rounded border p-2.5 transition ${
                p.id === playerId
                  ? 'border-[#C9A227]/70 bg-[#163254]'
                  : 'border-slate-700/60 bg-[#0B192C]/65'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xl leading-none">{p.countryFlag ?? '🏳️'}</span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 truncate text-sm font-semibold text-[#F6F1E7]">
                      <span className="truncate">{p.countryName ?? p.name}</span>
                      {p.isHost && <Crown className="h-3.5 w-3.5 shrink-0 text-[#C9A227]" />}
                    </div>
                    <div className="truncate text-[11px] text-slate-400">
                      {p.name} {p.id === playerId ? '• (Sen)' : ''}
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-mono-code text-sm font-bold text-[#C9A227]">
                    {p.score} p
                  </div>
                  {doneThisPhase && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> Hazır
                    </span>
                  )}
                </div>
              </div>

              {(hasPointOfOrder || p.cardsLockedThisRound) && (
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  {hasPointOfOrder && <Stamp label="USUL İTİRAZI!" variant="red" />}
                  {p.cardsLockedThisRound && (
                    <span className="inline-flex items-center gap-1 rounded bg-red-950/70 px-1.5 py-0.5 text-[10px] text-red-300">
                      <Lock className="h-2.5 w-2.5" /> Kart Kilitli
                    </span>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Canlı Olay Kaydı */}
      {publicState.eventLog.length > 0 && (
        <div className="mt-2 border-t border-slate-700/70 pt-2.5">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Kurul Tutanağı
          </div>
          <div className="max-h-40 space-y-1.5 overflow-y-auto pr-1 text-xs">
            {publicState.eventLog.slice(0, 8).map((ev) => (
              <div
                key={ev.id}
                className={`rounded px-2 py-1 ${
                  ev.tone === 'stamp'
                    ? 'bg-red-950/50 text-red-200 border-l-2 border-red-500'
                    : ev.tone === 'warning'
                    ? 'bg-amber-950/40 text-amber-200 border-l-2 border-amber-400'
                    : 'bg-[#0B192C]/50 text-slate-300'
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
