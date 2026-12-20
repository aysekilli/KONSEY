import React, { useState } from 'react';
import { Check, Copy, Crown, Play, Shuffle, Sparkles, Zap } from 'lucide-react';
import { COUNTRIES, type CountryId, type GameMode, type RoomPublicState } from '@konsey/shared';
import { Stamp } from './Stamp';

interface LobbyViewProps {
  publicState: RoomPublicState;
  playerId: string;
  onSelectMode: (mode: GameMode) => Promise<void>;
  onSelectCountry: (countryId: CountryId, customName?: string) => Promise<void>;
  onRandomizeCountries: () => Promise<void>;
  onStartGame: () => Promise<void>;
  error: string | null;
}

export const LobbyView: React.FC<LobbyViewProps> = ({
  publicState,
  playerId,
  onSelectMode,
  onSelectCountry,
  onRandomizeCountries,
  onStartGame,
  error,
}) => {
  const me = publicState.players.find((p) => p.id === playerId);
  const isHost = Boolean(me?.isHost);
  const [customName, setCustomName] = useState('');
  const [copied, setCopied] = useState(false);

  const inviteUrl = `${window.location.origin}/room/${publicState.code}`;

  const copyInvite = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const canStart = isHost && publicState.players.length >= 3;

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      {/* Üst Oda Bilgisi */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-[#C9A227]/30 bg-[#10243E] p-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="font-serif-official text-2xl font-bold text-[#F6F1E7]">
              KONSEY LOBİSİ
            </span>
            <span className="rounded bg-[#0B192C] px-3 py-1 font-mono-code text-lg font-bold tracking-widest text-[#C9A227] border border-[#C9A227]/40">
              {publicState.code}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-300">
            Arkadaşlarına linki at; Discord sesli kanalında buluşup ülkeni seç.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={copyInvite}
            className="flex cursor-pointer items-center gap-2 rounded border border-[#C9A227]/50 bg-[#0B192C] px-3.5 py-2 text-xs font-semibold text-[#F6F1E7] transition hover:border-[#C9A227]"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4 text-[#C9A227]" />}
            {copied ? 'Link Kopyalandı!' : 'Discord Linkini Kopyala'}
          </button>

          {isHost && (
            <button
              onClick={onStartGame}
              disabled={!canStart}
              className="flex cursor-pointer items-center gap-2 rounded bg-[#C9A227] px-5 py-2 text-sm font-bold text-[#0B192C] transition hover:bg-[#D8B43C] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Play className="h-4 w-4 fill-current" />
              Oturumu Başlat ({publicState.players.length}/3+)
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded border border-red-500/50 bg-red-950/60 px-4 py-2 text-sm text-red-200">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sol: Mod & Delegeler */}
        <div className="space-y-6">
          <div className="rounded-lg border border-slate-700/70 bg-[#10243E] p-4">
            <h2 className="mb-3 font-serif-official text-lg font-bold text-[#C9A227]">
              Oturum Süresi & Modu
            </h2>
            <div className="grid gap-2.5">
              <button
                type="button"
                disabled={!isHost}
                onClick={() => onSelectMode('short')}
                className={`cursor-pointer rounded border p-3 text-left transition ${
                  publicState.mode === 'short'
                    ? 'border-[#C9A227] bg-[#163254]'
                    : 'border-slate-700 bg-[#0B192C]/60 opacity-75 hover:opacity-100'
                } ${!isHost ? 'cursor-default' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-semibold text-[#F6F1E7]">
                    <Zap className="h-4 w-4 text-[#C9A227]" />
                    Acil Oturum (Kısa)
                  </span>
                  <span className="font-mono-code text-xs text-[#C9A227]">3 Tur • ~15 dk</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  Saf kaos: 2 kart, 1 gizli ajanda, dünya barları kapalı.
                </p>
              </button>

              <button
                type="button"
                disabled={!isHost}
                onClick={() => onSelectMode('long')}
                className={`cursor-pointer rounded border p-3 text-left transition ${
                  publicState.mode === 'long'
                    ? 'border-[#C9A227] bg-[#163254]'
                    : 'border-slate-700 bg-[#0B192C]/60 opacity-75 hover:opacity-100'
                } ${!isHost ? 'cursor-default' : ''}`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-semibold text-[#F6F1E7]">
                    <Sparkles className="h-4 w-4 text-[#C9A227]" />
                    Büyük Zirve (Uzun)
                  </span>
                  <span className="font-mono-code text-xs text-[#C9A227]">6 Tur • ~35 dk</span>
                </div>
                <p className="mt-1 text-xs text-slate-300">
                  4 kart, 2 gizli ajanda, Dünya Barları, Gizli Pakt & İhanet ve 4. Tur Zirve Krizi.
                </p>
              </button>
            </div>
          </div>

          <div className="rounded-lg border border-slate-700/70 bg-[#10243E] p-4">
            <h2 className="mb-3 font-serif-official text-lg font-bold text-[#C9A227]">
              Salondaki Delegeler ({publicState.players.length}/10)
            </h2>
            <ul className="space-y-2">
              {publicState.players.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center justify-between rounded border border-slate-700/60 bg-[#0B192C]/70 px-3 py-2 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{p.countryFlag ?? '🏳️'}</span>
                    <div>
                      <div className="flex items-center gap-1.5 font-medium text-[#F6F1E7]">
                        {p.name}
                        {p.isHost && <Crown className="h-3.5 w-3.5 text-[#C9A227]" />}
                        {p.id === playerId && (
                          <span className="text-[10px] text-[#C9A227]">(Sen)</span>
                        )}
                      </div>
                      <div className="text-xs text-slate-400">
                        {p.countryName ?? 'Henüz ülke seçmedi'}
                      </div>
                    </div>
                  </div>
                  {!p.connected && (
                    <span className="text-[11px] text-amber-400">Bağlantı koptu</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sağ 2 sütun: Ülke Seçim Izgarası */}
        <div className="dossier-card rounded-lg p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#D9CFB8] pb-3">
            <div>
              <h2 className="font-serif-official text-xl font-bold text-[#1A202C]">
                Temsil Edeceğin Ülkeyi Seç
              </h2>
              <p className="text-xs text-slate-600">
                İstersen aşağıya kendi uydurduğun ülke adını yazıp seçtiğin gücün üstüne
                giydirebilirsin.
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              {isHost && (
                <button
                  type="button"
                  onClick={onRandomizeCountries}
                  className="flex cursor-pointer items-center gap-1.5 rounded border border-[#0B192C] bg-[#0B192C] px-3 py-1.5 text-xs font-semibold text-[#F6F1E7] transition hover:bg-[#163254]"
                >
                  <Shuffle className="h-3.5 w-3.5 text-[#C9A227]" />
                  Ülkeleri Rastgele Dağıt
                </button>
              )}
              <Stamp label="AKREDİTASYON" variant="gold" />
            </div>
          </div>

          <div className="mb-4">
            <input
              type="text"
              maxLength={32}
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Opsiyonel özel ülke adı (örn: Muz Cumhuriyeti, Kadıköy Prensliği...)"
              className="w-full rounded border border-[#C7BCA3] bg-white px-3 py-2 text-sm text-[#1A202C] outline-none focus:border-[#0B192C]"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {COUNTRIES.map((c) => {
              const owner = publicState.players.find((p) => p.countryId === c.id);
              const isMine = owner?.id === playerId;
              const takenByOther = Boolean(owner && !isMine);

              return (
                <button
                  key={c.id}
                  type="button"
                  disabled={takenByOther}
                  onClick={() => onSelectCountry(c.id, customName)}
                  className={`cursor-pointer rounded border p-3 text-left transition ${
                    isMine
                      ? 'border-[#0B192C] bg-[#FFFBEB] ring-2 ring-[#C9A227]'
                      : takenByOther
                      ? 'cursor-not-allowed border-slate-300 bg-slate-200/70 opacity-55'
                      : 'border-[#D9CFB8] bg-white/80 hover:border-[#0B192C]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 font-bold text-[#1A202C]">
                      <span className="text-xl">{c.flag}</span>
                      {c.name}
                    </span>
                    {isMine && (
                      <span className="rounded bg-[#0B192C] px-2 py-0.5 text-[10px] font-bold text-[#C9A227]">
                        SEÇİLİ
                      </span>
                    )}
                    {takenByOther && (
                      <span className="text-[11px] font-medium text-slate-600">
                        {owner?.name}
                      </span>
                    )}
                  </div>
                  <div className="mt-1.5 text-xs font-semibold text-[#9A7B16]">
                    {c.passiveTitle}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-700">{c.passiveDescription}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
