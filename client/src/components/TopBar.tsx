import React, { useEffect, useState } from 'react';
import { Clock, FastForward, Plus } from 'lucide-react';
import type { Phase, RoomPublicState } from '@konsey/shared';

const PHASE_LABELS: Record<Phase, string> = {
  LOBBY: 'Lobi',
  CRISIS_BRIEFING: 'Kriz Brifingi',
  PROPOSAL: 'Önerge Yazımı',
  SHORTLIST: 'Gündem Elemesi',
  CAUCUS: 'Kulis & Tartışma',
  VOTING: 'Genel Kurul Oylaması',
  BULLETIN_AWARD: 'BM Bülteni & Ödül',
  GAME_OVER: 'Zirve Sonucu',
};

interface TopBarProps {
  publicState: RoomPublicState;
  isHost: boolean;
  onBonusTime: () => void;
  onNextPhase: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  publicState,
  isHost,
  onBonusTime,
  onNextPhase,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!publicState.phaseEndsAt) {
        setSecondsLeft(0);
        return;
      }
      setSecondsLeft(Math.max(0, Math.ceil((publicState.phaseEndsAt - Date.now()) / 1000)));
    };
    update();
    const id = setInterval(update, 300);
    return () => clearInterval(id);
  }, [publicState.phaseEndsAt]);

  const meters = publicState.worldMeters;

  return (
    <header className="border-b border-[#C9A227]/30 bg-[#10243E] px-4 py-2.5">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="font-serif-official text-xl font-extrabold tracking-wide text-[#C9A227]">
            KONSEY
          </span>
          <span className="rounded bg-[#0B192C] px-2.5 py-0.5 font-mono-code text-xs text-slate-300 border border-slate-700">
            ODA: {publicState.code}
          </span>
          <span className="rounded bg-[#163254] px-2.5 py-0.5 font-mono-code text-xs font-semibold text-[#F6F1E7]">
            TUR {publicState.round}/{publicState.maxRounds}
          </span>
          <span className="text-sm font-semibold text-[#F6F1E7]">
            {PHASE_LABELS[publicState.phase]}
          </span>
        </div>

        {meters && (
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-emerald-300 font-medium">Barış</span>
              <div className="h-2 w-16 overflow-hidden rounded-full bg-[#0B192C]">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{ width: `${meters.peace}%` }}
                />
              </div>
              <span className="font-mono-code text-slate-200">{meters.peace}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-amber-300 font-medium">Ekonomi</span>
              <div className="h-2 w-16 overflow-hidden rounded-full bg-[#0B192C]">
                <div
                  className="h-full bg-amber-400 transition-all"
                  style={{ width: `${meters.economy}%` }}
                />
              </div>
              <span className="font-mono-code text-slate-200">{meters.economy}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-red-300 font-medium">Kaos</span>
              <div className="h-2 w-16 overflow-hidden rounded-full bg-[#0B192C]">
                <div
                  className="h-full bg-red-500 transition-all"
                  style={{ width: `${meters.chaos}%` }}
                />
              </div>
              <span className="font-mono-code text-slate-200">{meters.chaos}</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {publicState.phaseEndsAt && (
            <div
              className={`flex items-center gap-1.5 rounded px-3 py-1 font-mono-code text-sm font-bold ${
                secondsLeft <= 10
                  ? 'bg-red-900/70 text-red-200 border border-red-500/60'
                  : 'bg-[#0B192C] text-[#C9A227] border border-[#C9A227]/40'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {secondsLeft}s
            </div>
          )}

          {isHost && publicState.phase !== 'GAME_OVER' && (
            <>
              {publicState.phaseEndsAt && (
                <button
                  onClick={onBonusTime}
                  title="Süreye +30 sn ekle"
                  className="flex cursor-pointer items-center gap-1 rounded border border-slate-600 bg-[#0B192C] px-2.5 py-1 text-xs font-medium text-slate-200 hover:border-[#C9A227]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  30s
                </button>
              )}
              <button
                onClick={onNextPhase}
                className="flex cursor-pointer items-center gap-1 rounded bg-[#C9A227] px-3 py-1 text-xs font-bold text-[#0B192C] hover:bg-[#D8B43C]"
              >
                <FastForward className="h-3.5 w-3.5" />
                Sonraki Faz
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
