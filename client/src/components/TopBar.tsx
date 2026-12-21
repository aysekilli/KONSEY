import React, { useEffect, useRef, useState } from 'react';
import { Clock, FastForward, Plus } from 'lucide-react';
import type { CrisisSeverityMode, Phase, RoomPublicState } from '@konsey/shared';
import { VoiceBar } from './VoiceBar';

const SEVERITY_BADGES: Record<CrisisSeverityMode, { label: string; cls: string }> = {
  simple: {
    label: 'BASİT KRİZ',
    cls: 'border-[#4EA874]/60 bg-[#182B22] text-emerald-300',
  },
  normal: {
    label: 'NORMAL KRİZ',
    cls: 'border-[#C6973F]/50 bg-[#252418] text-[#E5B85C]',
  },
  extreme: {
    label: 'EKSTREM KRİZ',
    cls: 'border-[#C94C4C]/70 bg-[#361818] text-rose-300',
  },
};

const PHASE_LABELS: Record<Phase, string> = {
  LOBBY: 'Lobi',
  WORLD_INTRO: 'Dünya Brifingi',
  CRISIS_BRIEFING: 'Kriz Brifingi',
  PROPOSAL: 'Önerge Yazımı',
  SHORTLIST: 'Gündem Elemesi',
  CAUCUS: 'Kulis & Tartışma',
  VOTING: 'Genel Kurul Oylaması',
  BULLETIN_AWARD: 'Konsey Bülteni & Ödül',
  GAME_OVER: 'Zirve Sonucu',
};

interface TopBarProps {
  publicState: RoomPublicState;
  playerId: string;
  isHost: boolean;
  mySkipPhaseVoted: boolean;
  onGoHome: () => void;
  onBonusTime: () => void;
  onNextPhase: () => void;
  onVoteSkipPhase: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  publicState,
  playerId,
  isHost,
  mySkipPhaseVoted,
  onGoHome,
  onBonusTime,
  onNextPhase,
  onVoteSkipPhase,
}) => {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const clockOffsetRef = useRef(0);

  useEffect(() => {
    if (typeof publicState.serverNow === 'number') {
      clockOffsetRef.current = publicState.serverNow - Date.now();
    }
  }, [publicState.serverNow]);

  useEffect(() => {
    const update = () => {
      if (!publicState.phaseEndsAt) {
        setSecondsLeft(0);
        return;
      }
      const syncedNow = Date.now() + clockOffsetRef.current;
      setSecondsLeft(Math.max(0, Math.ceil((publicState.phaseEndsAt - syncedNow) / 1000)));
    };
    update();
    const id = setInterval(update, 200);
    return () => clearInterval(id);
  }, [publicState.phaseEndsAt, publicState.serverNow]);

  const formatRemaining = (secs: number): string => {
    if (secs >= 60) {
      const m = Math.floor(secs / 60);
      const s = secs % 60;
      return `${m}:${String(s).padStart(2, '0')}`;
    }
    return `${secs}s`;
  };

  const meters = publicState.worldMeters;

  return (
    <header className="border-b border-[#C6973F]/35 bg-[#121C19] px-4 py-2.5">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGoHome}
            title="Ana menüye dön"
            className="font-editorial cursor-pointer text-xl font-extrabold tracking-wide text-[#C6973F] transition hover:text-[#E5B85C]"
          >
            KONSEY
          </button>
          <span className="font-typewriter rounded-[2px] border border-[#32473F] bg-[#1A2823] px-2.5 py-0.5 text-xs text-[#D8CBB3]">
            ODA {publicState.code}
          </span>
          <span className="font-typewriter rounded-[2px] bg-[#24362F] px-2.5 py-0.5 text-xs font-bold text-[#F2EAD9]">
            {publicState.round > 0 ? `TUR ${publicState.round}/${publicState.maxRounds}` : 'ÖN BRİFİNG'}
          </span>
          <span className="font-editorial text-sm font-semibold text-[#F2EAD9]">
            {PHASE_LABELS[publicState.phase]}
          </span>
          <span
            className={`font-typewriter rounded-[2px] border px-2 py-0.5 text-[10px] font-bold ${
              SEVERITY_BADGES[publicState.crisisSeverity].cls
            }`}
          >
            {SEVERITY_BADGES[publicState.crisisSeverity].label}
          </span>
        </div>

        {meters && (
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-emerald-300">Barış</span>
              <div className="h-2 w-16 overflow-hidden rounded-[1px] bg-[#0E1513] border border-[#32473F]">
                <div
                  className="h-full bg-[#2E8B57] transition-all"
                  style={{ width: `${meters.peace}%` }}
                />
              </div>
              <span className="font-typewriter text-[#F2EAD9]">{meters.peace}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-[#E5B85C]">Ekonomi</span>
              <div className="h-2 w-16 overflow-hidden rounded-[1px] bg-[#0E1513] border border-[#32473F]">
                <div
                  className="h-full bg-[#C6973F] transition-all"
                  style={{ width: `${meters.economy}%` }}
                />
              </div>
              <span className="font-typewriter text-[#F2EAD9]">{meters.economy}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-medium text-rose-300">Kaos</span>
              <div className="h-2 w-16 overflow-hidden rounded-[1px] bg-[#0E1513] border border-[#32473F]">
                <div
                  className="h-full bg-[#B03A3A] transition-all"
                  style={{ width: `${meters.chaos}%` }}
                />
              </div>
              <span className="font-typewriter text-[#F2EAD9]">{meters.chaos}</span>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <VoiceBar
            playerId={playerId}
            voiceParticipantIds={publicState.voiceParticipantIds}
          />

          {publicState.phaseEndsAt && (
            <div
              className={`font-typewriter flex items-center gap-1.5 rounded-[2px] px-3 py-1 text-sm font-bold ${
                secondsLeft <= 10
                  ? 'border border-[#B03A3A] bg-[#3E1818] text-rose-200'
                  : 'border border-[#C6973F]/45 bg-[#1A2823] text-[#C6973F]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatRemaining(secondsLeft)}
            </div>
          )}

          {(publicState.phase === 'WORLD_INTRO' ||
            publicState.phase === 'CRISIS_BRIEFING' ||
            publicState.phase === 'CAUCUS') && (
            <button
              type="button"
              onClick={onVoteSkipPhase}
              title="Çoğunluk oyuyla sonraki aşamaya geç"
              className={`flex cursor-pointer items-center gap-1 rounded-[2px] border px-2.5 py-1 text-xs font-semibold transition ${
                mySkipPhaseVoted
                  ? 'border-emerald-400 bg-[#193B2A] text-emerald-200'
                  : 'border-[#32473F] bg-[#1A2823] text-[#F2EAD9] hover:border-emerald-400'
              }`}
            >
              Fazı Geç ({publicState.skipPhaseVoteCount}/{publicState.skipPhaseNeeded})
            </button>
          )}

          {isHost && publicState.phase !== 'GAME_OVER' && (
            <>
              {publicState.phaseEndsAt && (
                <button
                  onClick={onBonusTime}
                  title="Süreye +30 sn ekle"
                  className="flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#32473F] bg-[#1A2823] px-2.5 py-1 text-xs font-medium text-[#F2EAD9] hover:border-[#C6973F]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  30s
                </button>
              )}
              <button
                onClick={onNextPhase}
                className="flex cursor-pointer items-center gap-1 rounded-[2px] bg-[#C6973F] px-3 py-1 text-xs font-bold text-[#1F1C18] hover:bg-[#D4A64E]"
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
