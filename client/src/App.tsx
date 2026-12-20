import React, { useEffect, useState } from 'react';
import type {
  CardType,
  ClientRoomState,
  CountryId,
  GameMode,
  ProposalTone,
  VoteChoice,
} from '@konsey/shared';
import { clearSession, emitAck, loadSession, saveSession, socket } from './socket';
import { HomeView } from './components/HomeView';
import { LobbyView } from './components/LobbyView';
import { TopBar } from './components/TopBar';
import { DelegateList } from './components/DelegateList';
import { PhaseStage } from './components/PhaseStage';
import { RightPanel } from './components/RightPanel';

function extractRoomCodeFromUrl(): string {
  const match = window.location.pathname.match(/\/room\/([A-Za-z0-9]{5})/i);
  return match ? match[1].toUpperCase() : '';
}

export const App: React.FC = () => {
  const [roomState, setRoomState] = useState<ClientRoomState | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [initialCode] = useState<string>(extractRoomCodeFromUrl);

  const showError = (msg?: string) => {
    if (!msg) return;
    setError(msg);
    setTimeout(() => setError(null), 4000);
  };

  useEffect(() => {
    const onState = (next: ClientRoomState) => {
      setRoomState(next);
      setError(null);
    };
    socket.on('room:state', onState);

    const saved = loadSession();
    if (saved) {
      const targetCode = initialCode || saved.code;
      if (targetCode === saved.code) {
        emitAck('room:reconnect', {
          code: saved.code,
          sessionToken: saved.sessionToken,
        }).then((res) => {
          if (!res.ok) {
            clearSession();
          }
        });
      }
    }

    return () => {
      socket.off('room:state', onState);
    };
  }, [initialCode]);

  const handleCreateRoom = async (name: string) => {
    const res = await emitAck('room:create', { name });
    if (!res.ok || !res.code || !res.playerId || !res.sessionToken) {
      showError(res.error ?? 'Oda kurulamadı.');
      return;
    }
    saveSession({ code: res.code, playerId: res.playerId, sessionToken: res.sessionToken });
    window.history.replaceState({}, '', `/room/${res.code}`);
  };

  const handleJoinRoom = async (code: string, name: string) => {
    const res = await emitAck('room:join', { code, name });
    if (!res.ok || !res.code || !res.playerId || !res.sessionToken) {
      showError(res.error ?? 'Odaya katılınamadı.');
      return;
    }
    saveSession({ code: res.code, playerId: res.playerId, sessionToken: res.sessionToken });
    window.history.replaceState({}, '', `/room/${res.code}`);
  };

  if (!roomState) {
    return (
      <HomeView
        initialRoomCode={initialCode}
        onCreateRoom={handleCreateRoom}
        onJoinRoom={handleJoinRoom}
        error={error}
      />
    );
  }

  const { publicState, privateState } = roomState;
  const me = publicState.players.find((p) => p.id === privateState.playerId);
  const isHost = Boolean(me?.isHost);

  if (publicState.phase === 'LOBBY') {
    return (
      <LobbyView
        publicState={publicState}
        playerId={privateState.playerId}
        error={error}
        onSelectMode={async (mode: GameMode) => {
          const res = await emitAck('room:mode', { mode });
          if (!res.ok) showError(res.error);
        }}
        onSelectCountry={async (countryId: CountryId, customName?: string) => {
          const res = await emitAck('room:country', { countryId, customName });
          if (!res.ok) showError(res.error);
        }}
        onRandomizeCountries={async () => {
          const res = await emitAck('room:randomize_countries');
          if (!res.ok) showError(res.error);
        }}
        onStartGame={async () => {
          const res = await emitAck('room:start');
          if (!res.ok) showError(res.error);
        }}
      />
    );
  }

  return (
    <div className="table-surface min-h-screen text-[#F2EAD9]">
      <TopBar
        publicState={publicState}
        isHost={isHost}
        onBonusTime={async () => {
          const res = await emitAck('host:bonus_time');
          if (!res.ok) showError(res.error);
        }}
        onNextPhase={async () => {
          const res = await emitAck('host:next_phase');
          if (!res.ok) showError(res.error);
        }}
      />

      {error && (
        <div className="mx-auto mt-3 max-w-[1440px] px-4">
          <div className="rounded border border-red-500/60 bg-red-950/70 px-4 py-2 text-xs text-red-200">
            {error}
          </div>
        </div>
      )}

      <main className="mx-auto grid max-w-[1440px] gap-4 p-4 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <DelegateList publicState={publicState} playerId={privateState.playerId} />
        </div>

        <div className="lg:col-span-6">
          <PhaseStage
            publicState={publicState}
            privateState={privateState}
            onSubmitProposal={async (text: string, tone: ProposalTone) => {
              const res = await emitAck('game:proposal', { text, tone });
              if (!res.ok) showError(res.error);
            }}
            onSubmitShortlist={async (proposalIds: string[]) => {
              const res = await emitAck('game:shortlist', { proposalIds });
              if (!res.ok) showError(res.error);
            }}
            onSubmitVote={async (proposalId: string, choice: VoteChoice) => {
              const res = await emitAck('game:vote', { proposalId, choice });
              if (!res.ok) showError(res.error);
            }}
            onSubmitAward={async (targetPlayerId: string) => {
              const res = await emitAck('game:award', { targetPlayerId });
              if (!res.ok) showError(res.error);
            }}
            onUsePower={async (targetPlayerId?: string) => {
              const res = await emitAck('game:power', { targetPlayerId });
              if (!res.ok) showError(res.error);
            }}
          />
        </div>

        <div className="lg:col-span-3">
          <RightPanel
            publicState={publicState}
            privateState={privateState}
            onPlayCard={async (
              cardId: string,
              type: CardType,
              payload: { proposalId?: string; targetPlayerId?: string; text?: string }
            ) => {
              const res = await emitAck('game:card', { cardId, type, ...payload });
              if (!res.ok) showError(res.error);
            }}
            onSendWhisper={async (toId: string, text: string) => {
              const res = await emitAck('game:whisper', { toId, text });
              if (!res.ok) showError(res.error);
            }}
            onProposePact={async (toId: string) => {
              const res = await emitAck('game:pact_propose', { toId });
              if (!res.ok) showError(res.error);
            }}
            onRespondPact={async (pactId: string, accept: boolean) => {
              const res = await emitAck('game:pact_respond', { pactId, accept });
              if (!res.ok) showError(res.error);
            }}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
