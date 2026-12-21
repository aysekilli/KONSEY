import React, { useEffect, useState } from 'react';
import { BookOpen, Bot, Check, Copy, Crown, Play, Shuffle, X } from 'lucide-react';
import {
  CHARACTERS,
  COUNTRIES,
  type CharacterId,
  type CountryId,
  type CrisisSeverityMode,
  type CrisisToneMode,
  type GameMode,
  type RoomPublicState,
} from '@konsey/shared';
import { CharacterAvatar } from './CharacterAvatar';
import { InkUnderline } from './Illustrations';
import { Stamp } from './Stamp';

interface LobbyViewProps {
  publicState: RoomPublicState;
  playerId: string;
  onGoHome: () => void;
  onSelectMode: (mode: GameMode) => Promise<void>;
  onSelectCrisisTone: (crisisTone: CrisisToneMode) => Promise<void>;
  onSelectCrisisSeverity: (crisisSeverity: CrisisSeverityMode) => Promise<void>;
  onAddBot: () => Promise<void>;
  onRemoveBot: (botId: string) => Promise<void>;
  onSelectCountry: (countryId: CountryId, customName?: string) => Promise<void>;
  onSelectCharacter: (characterId: CharacterId) => Promise<void>;
  onRandomizeCountries: () => Promise<void>;
  onStartGame: () => Promise<void>;
  error: string | null;
}

export const LobbyView: React.FC<LobbyViewProps> = ({
  publicState,
  playerId,
  onGoHome,
  onSelectMode,
  onSelectCrisisTone,
  onSelectCrisisSeverity,
  onAddBot,
  onRemoveBot,
  onSelectCountry,
  onSelectCharacter,
  onRandomizeCountries,
  onStartGame,
  error,
}) => {
  const me = publicState.players.find((p) => p.id === playerId);
  const isHost = Boolean(me?.isHost);
  const [customName, setCustomName] = useState('');
  const [copied, setCopied] = useState(false);
  const [showRulesModal, setShowRulesModal] = useState(true);

  useEffect(() => {
    if (!showRulesModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowRulesModal(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showRulesModal]);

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
    <div className="table-surface min-h-screen p-4 sm:p-6">
      <div className="mx-auto max-w-6xl">
        {/* Üst Masa Başlığı */}
        <div className="placard-dark mb-6 flex flex-wrap items-center justify-between gap-4 p-4">
          <div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onGoHome}
                title="Ana menüye dön"
                className="font-editorial cursor-pointer text-xl font-extrabold tracking-wide text-[#C6973F] transition hover:text-[#E5B85C]"
              >
                KONSEY
              </button>
              <span className="h-5 w-px bg-[#32473F]" />
              <span className="font-editorial text-2xl font-bold text-[#F2EAD9]">
                Genel Kurul Salonu
              </span>
              <span className="font-typewriter rounded-[2px] border border-[#C6973F]/60 bg-[#131E1A] px-3 py-1 text-base font-bold tracking-[0.2em] text-[#C6973F]">
                {publicState.code}
              </span>
            </div>
            <p className="font-hand mt-0.5 text-lg text-[#D8CBB3]">
              Davet linkini paylaş, herkes masadaki yerini seçsin.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowRulesModal(true)}
              className="flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#32473F] bg-[#131E1A] px-3.5 py-2 text-xs font-semibold text-[#F2EAD9] transition hover:border-[#C6973F]"
            >
              <BookOpen className="h-4 w-4 text-[#C6973F]" />
              Kurallar
            </button>

            <button
              onClick={copyInvite}
              className="flex cursor-pointer items-center gap-2 rounded-[2px] border border-[#C6973F]/60 bg-[#131E1A] px-3.5 py-2 text-xs font-semibold text-[#F2EAD9] transition hover:border-[#C6973F]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" />
              ) : (
                <Copy className="h-4 w-4 text-[#C6973F]" />
              )}
              {copied ? 'Link Kopyalandı!' : 'Davet Linkini Kopyala'}
            </button>

            {isHost && (
              <button
                onClick={onStartGame}
                disabled={!canStart}
                className="flex cursor-pointer items-center gap-2 rounded-[2px] bg-[#C6973F] px-5 py-2 text-sm font-bold text-[#1F1C18] transition hover:bg-[#D4A64E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Play className="h-4 w-4 fill-current" />
                Oturumu Başlat ({publicState.players.length}/3+)
              </button>
            )}
          </div>
        </div>

        {error && (
          <div className="mb-4 border-l-4 border-[#9E2A2B] bg-[#3A1B1B] px-4 py-2 text-sm text-[#F8D7DA]">
            {error}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Sol: Oturum Biçimi & Masadaki Delegeler */}
          <div className="space-y-5">
            <div className="placard-dark p-4">
              <h2 className="font-editorial text-lg font-bold text-[#C6973F]">
                Oturum Biçimi
              </h2>
              <InkUnderline className="mb-3 h-2 w-28 text-[#C6973F]/60" />

              <div className="grid gap-2.5">
                <button
                  type="button"
                  disabled={!isHost}
                  onClick={() => onSelectMode('short')}
                  className={`cursor-pointer rounded-[2px] border p-3 text-left transition ${
                    publicState.mode === 'short'
                      ? 'border-[#C6973F] bg-[#253831]'
                      : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                  } ${!isHost ? 'cursor-default' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial font-bold text-[#F2EAD9]">
                      Acil Oturum (Kısa)
                    </span>
                    <span className="font-typewriter text-xs text-[#C6973F]">3 Tur • ~15 dk</span>
                  </div>
                  <p className="mt-1 text-xs text-[#C7BEB0]">
                    Hızlı parti: 2 kart, 1 gizli ajanda, dünya göstergeleri kapalı.
                  </p>
                </button>

                <button
                  type="button"
                  disabled={!isHost}
                  onClick={() => onSelectMode('long')}
                  className={`cursor-pointer rounded-[2px] border p-3 text-left transition ${
                    publicState.mode === 'long'
                      ? 'border-[#C6973F] bg-[#253831]'
                      : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                  } ${!isHost ? 'cursor-default' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-editorial font-bold text-[#F2EAD9]">
                      Büyük Zirve (Uzun)
                    </span>
                    <span className="font-typewriter text-xs text-[#C6973F]">6 Tur • ~35 dk</span>
                  </div>
                  <p className="mt-1 text-xs text-[#C7BEB0]">
                    4 kart, 2 ajanda, Dünya Barları, Gizli Pakt & İhanet, 4. Tur Zirve Krizi.
                  </p>
                </button>
              </div>

              <div className="mt-4 border-t border-[#32473F] pt-3">
                <div className="font-typewriter mb-2 text-[11px] font-bold uppercase tracking-wider text-[#C6973F]">
                  Kriz Modu
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={() => onSelectCrisisTone('funny')}
                    className={`cursor-pointer rounded-[2px] border p-2.5 text-left transition ${
                      publicState.crisisTone === 'funny'
                        ? 'border-[#C6973F] bg-[#253831]'
                        : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                    } ${!isHost ? 'cursor-default' : ''}`}
                  >
                    <div className="font-editorial text-sm font-bold text-[#F2EAD9]">
                      Komik Mod
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#C7BEB0]">
                      Absürt ve mizahi krizler
                    </p>
                  </button>

                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={() => onSelectCrisisTone('serious')}
                    className={`cursor-pointer rounded-[2px] border p-2.5 text-left transition ${
                      publicState.crisisTone === 'serious'
                        ? 'border-[#C6973F] bg-[#253831]'
                        : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                    } ${!isHost ? 'cursor-default' : ''}`}
                  >
                    <div className="font-editorial text-sm font-bold text-[#F2EAD9]">
                      Ciddi Mod
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#C7BEB0]">
                      Gerçekçi diplomatik krizler
                    </p>
                  </button>
                </div>
              </div>

              <div className="mt-4 border-t border-[#32473F] pt-3">
                <div className="font-typewriter mb-2 text-[11px] font-bold uppercase tracking-wider text-[#C6973F]">
                  Kriz Seviyesi
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={() => onSelectCrisisSeverity('simple')}
                    className={`cursor-pointer rounded-[2px] border p-2 text-left transition ${
                      publicState.crisisSeverity === 'simple'
                        ? 'border-[#4EA874] bg-[#1C3328]'
                        : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                    } ${!isHost ? 'cursor-default' : ''}`}
                  >
                    <div className="font-editorial text-xs font-bold text-[#F2EAD9]">
                      Basit Kriz
                    </div>
                    <p className="mt-0.5 text-[10px] text-[#C7BEB0]">Hafif etki</p>
                  </button>

                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={() => onSelectCrisisSeverity('normal')}
                    className={`cursor-pointer rounded-[2px] border p-2 text-left transition ${
                      publicState.crisisSeverity === 'normal'
                        ? 'border-[#C6973F] bg-[#253831]'
                        : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                    } ${!isHost ? 'cursor-default' : ''}`}
                  >
                    <div className="font-editorial text-xs font-bold text-[#F2EAD9]">
                      Normal Kriz
                    </div>
                    <p className="mt-0.5 text-[10px] text-[#C7BEB0]">Dengeli</p>
                  </button>

                  <button
                    type="button"
                    disabled={!isHost}
                    onClick={() => onSelectCrisisSeverity('extreme')}
                    className={`cursor-pointer rounded-[2px] border p-2 text-left transition ${
                      publicState.crisisSeverity === 'extreme'
                        ? 'border-[#C94C4C] bg-[#361B1B]'
                        : 'border-[#32473F] bg-[#16221E]/70 opacity-75 hover:opacity-100'
                    } ${!isHost ? 'cursor-default' : ''}`}
                  >
                    <div className="font-editorial text-xs font-bold text-[#F2EAD9]">
                      Ekstrem Kriz
                    </div>
                    <p className="mt-0.5 text-[10px] text-[#C7BEB0]">Yüksek risk</p>
                  </button>
                </div>
              </div>
            </div>

            <div className="placard-dark p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-editorial text-lg font-bold text-[#C6973F]">
                  Masadaki Delegeler ({publicState.players.length}/10)
                </h2>
                {isHost && (
                  <button
                    type="button"
                    onClick={onAddBot}
                    disabled={publicState.players.length >= 10}
                    className="flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#C6973F]/60 bg-[#131E1A] px-2.5 py-1 text-xs font-semibold text-[#C6973F] transition hover:border-[#C6973F] hover:bg-[#1E2E28] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Bot className="h-3.5 w-3.5" />
                    + Bot Ekle
                  </button>
                )}
              </div>
              <InkUnderline className="mb-3 h-2 w-32 text-[#C6973F]/60" />

              <ul className="space-y-2">
                {publicState.players.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between rounded-[2px] border border-[#32473F] bg-[#16221E]/80 px-3 py-2 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <CharacterAvatar
                        appearance={p.characterAppearance}
                        characterId={p.characterId}
                        size="sm"
                      />
                      <span className="text-lg">{p.countryFlag ?? '🏳️'}</span>
                      <div>
                        <div className="flex items-center gap-1.5 font-semibold text-[#F2EAD9]">
                          {p.name}
                          {p.isHost && <Crown className="h-3.5 w-3.5 text-[#C6973F]" />}
                          {p.isBot && (
                            <span className="font-typewriter rounded-[2px] border border-[#32473F] bg-[#121C19] px-1.5 py-0.5 text-[10px] font-bold text-[#C6973F]">
                              BOT
                            </span>
                          )}
                          {p.id === playerId && (
                            <span className="font-hand text-base text-[#C6973F]">(sen)</span>
                          )}
                        </div>
                        <div className="text-xs text-[#A89F91]">
                          {p.countryName ?? 'Henüz ülke seçmedi'}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {!p.connected && (
                        <span className="font-typewriter text-[11px] text-amber-300">Koptu</span>
                      )}
                      {isHost && p.isBot && (
                        <button
                          type="button"
                          onClick={() => onRemoveBot(p.id)}
                          title="Botu çıkar"
                          className="cursor-pointer rounded-[2px] p-1 text-[#A89F91] transition hover:bg-[#3A1B1B] hover:text-rose-300"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sağ 2 sütun: Ülke İsimlikleri */}
          <div className="paper-sheet p-5 lg:col-span-2">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-[#C8BA9E] pb-3">
              <div>
                <h2 className="font-editorial text-2xl font-bold text-[#1F1C18]">
                  Temsil Edeceğin Ülkeyi Seç
                </h2>
                <p className="text-xs text-[#5C5344]">
                  Dilersen aşağıya kendi uydurduğun ülke adını yazıp seçtiğin gücün üstüne
                  giydirebilirsin.
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                {isHost && (
                  <button
                    type="button"
                    onClick={onRandomizeCountries}
                    className="flex cursor-pointer items-center gap-1.5 rounded-[2px] bg-[#1F2F2A] px-3 py-1.5 text-xs font-semibold text-[#F2EAD9] transition hover:bg-[#2A3F38]"
                  >
                    <Shuffle className="h-3.5 w-3.5 text-[#C6973F]" />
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
                placeholder="Özel ülke adı (opsiyonel — örn: Muz Cumhuriyeti, Bulut Prensliği...)"
                className="w-full rounded-[2px] border border-[#B5A587] bg-[#FAF6EC] px-3 py-2 text-sm text-[#1F1C18] outline-none focus:border-[#1F1C18]"
              />
            </div>

            {/* Resmi Diplomat Karakter Seçimi */}
            <div className="mb-5">
              <div className="font-typewriter mb-2 text-[11px] font-bold uppercase tracking-wider text-[#6B5F4D]">
                Resmi Diplomat Kıyafetin &amp; Karakterin
              </div>
              <div className="grid gap-2 sm:grid-cols-4">
                {CHARACTERS.map((ch) => {
                  const selected = me?.characterId === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => onSelectCharacter(ch.id)}
                      className={`flex cursor-pointer items-center gap-2 rounded-[2px] border p-2 text-left transition ${
                        selected
                          ? 'border-2 border-[#1F1C18] bg-[#FFF8E6] shadow-[2px_2px_0_#8C651E]'
                          : 'border-[#C8BA9E] bg-[#FAF6EC] hover:border-[#1F1C18]'
                      }`}
                    >
                      <CharacterAvatar characterId={ch.id} size="sm" />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#1F1C18]">{ch.name}</div>
                        <div className="truncate text-[10px] text-[#5C5344]">{ch.title}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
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
                    className={`cursor-pointer rounded-[2px] border p-3 text-left transition ${
                      isMine
                        ? 'border-2 border-[#1F1C18] bg-[#FFF8E6] shadow-[2px_2px_0_#8C651E]'
                        : takenByOther
                        ? 'cursor-not-allowed border-[#D4C9B2] bg-[#E5DEC9] opacity-55'
                        : 'border-[#C8BA9E] bg-[#FAF6EC] hover:border-[#1F1C18]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial flex items-center gap-2 font-bold text-[#1F1C18]">
                        <span className="text-xl">{c.flag}</span>
                        {c.name}
                      </span>
                      {isMine && (
                        <span className="font-typewriter rounded-[2px] bg-[#1F2F2A] px-2 py-0.5 text-[10px] font-bold text-[#C6973F]">
                          SEÇİLİ
                        </span>
                      )}
                      {takenByOther && (
                        <span className="font-hand text-base font-bold text-[#5C5344]">
                          {owner?.name}
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-xs font-bold text-[#8C651E]">
                      {c.passiveTitle}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#4A4236]">
                      {c.passiveDescription}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {showRulesModal && (
        <div
          onClick={() => setShowRulesModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-sheet relative w-full max-w-2xl border-2 border-[#C6973F] p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setShowRulesModal(false)}
              aria-label="Kapat"
              className="absolute right-4 top-4 cursor-pointer rounded-[2px] p-1.5 text-[#5C5344] transition hover:bg-[#E5DEC9] hover:text-[#1F1C18]"
            >
              <X className="h-6 w-6" />
            </button>

            <h2 className="font-editorial text-center text-3xl font-extrabold tracking-wide text-[#1F1C18] sm:text-5xl">
              OYUN KURALLARI
            </h2>
            <InkUnderline className="mx-auto mb-6 mt-2 h-2.5 w-48 text-[#8C651E]" />

            <div className="space-y-4 sm:space-y-5">
              <div className="rounded-[2px] border-l-4 border-[#8C651E] bg-[#FAF6EC] px-4 py-3">
                <div className="font-editorial text-xl font-extrabold text-[#1F1C18] sm:text-2xl">
                  1. KRİZİ OKU
                </div>
                <p className="text-lg font-medium text-[#3D362C] sm:text-xl">
                  Her tur yeni bir dünya krizi çıkar.
                </p>
              </div>

              <div className="rounded-[2px] border-l-4 border-[#8C651E] bg-[#FAF6EC] px-4 py-3">
                <div className="font-editorial text-xl font-extrabold text-[#1F1C18] sm:text-2xl">
                  2. ÖNERGE YAZ
                </div>
                <p className="text-lg font-medium text-[#3D362C] sm:text-xl">
                  Çözümünü yaz, gündeme sok.
                </p>
              </div>

              <div className="rounded-[2px] border-l-4 border-[#8C651E] bg-[#FAF6EC] px-4 py-3">
                <div className="font-editorial text-xl font-extrabold text-[#1F1C18] sm:text-2xl">
                  3. KULİS YAP
                </div>
                <p className="text-lg font-medium text-[#3D362C] sm:text-xl">
                  Gizli mesaj at, pakt kur, kart oyna.
                </p>
              </div>

              <div className="rounded-[2px] border-l-4 border-[#8C651E] bg-[#FAF6EC] px-4 py-3">
                <div className="font-editorial text-xl font-extrabold text-[#1F1C18] sm:text-2xl">
                  4. OYLA &amp; KAZAN
                </div>
                <p className="text-lg font-medium text-[#3D362C] sm:text-xl">
                  Gizli ajandanı tamamla, en çok puanı topla!
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowRulesModal(false)}
              className="mt-6 w-full cursor-pointer rounded-[2px] bg-[#1F2F2A] py-3.5 text-lg font-extrabold tracking-wide text-[#C6973F] transition hover:bg-[#2A3F38] sm:text-xl"
            >
              ANLADIM, MASAYA GEÇ
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
