import React, { useEffect, useState } from 'react';
import { Dices } from 'lucide-react';
import {
  createRandomAppearance,
  DEFAULT_CHARACTER_APPEARANCE,
  EYEWEAR_OPTIONS,
  HAIR_COLORS,
  HAIR_STYLE_OPTIONS,
  NECKWEAR_OPTIONS,
  PIN_OPTIONS,
  sanitizeAppearance,
  SKIN_TONES,
  SUIT_OPTIONS,
  type CharacterAppearance,
} from '@konsey/shared';
import { CharacterAvatar } from './CharacterAvatar';
import { AssemblyEmblem, InkUnderline } from './Illustrations';
import { Stamp } from './Stamp';

const CHARACTER_STORAGE_KEY = 'konsey_character_v1';

function loadSavedAppearance(): CharacterAppearance {
  try {
    const raw = localStorage.getItem(CHARACTER_STORAGE_KEY);
    if (!raw) return DEFAULT_CHARACTER_APPEARANCE;
    return sanitizeAppearance(JSON.parse(raw) as Partial<CharacterAppearance>);
  } catch {
    return DEFAULT_CHARACTER_APPEARANCE;
  }
}

interface HomeViewProps {
  initialRoomCode?: string;
  onCreateRoom: (name: string, appearance: CharacterAppearance) => Promise<void>;
  onJoinRoom: (code: string, name: string, appearance: CharacterAppearance) => Promise<void>;
  error: string | null;
}

export const HomeView: React.FC<HomeViewProps> = ({
  initialRoomCode = '',
  onCreateRoom,
  onJoinRoom,
  error,
}) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState(initialRoomCode);
  const [busy, setBusy] = useState(false);
  const [appearance, setAppearance] = useState<CharacterAppearance>(loadSavedAppearance);

  useEffect(() => {
    try {
      localStorage.setItem(CHARACTER_STORAGE_KEY, JSON.stringify(appearance));
    } catch {
      // ignore storage errors
    }
  }, [appearance]);

  useEffect(() => {
    if (initialRoomCode) setCode(initialRoomCode.toUpperCase());
  }, [initialRoomCode]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || busy) return;
    setBusy(true);
    await onCreateRoom(name.trim(), appearance);
    setBusy(false);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim() || busy) return;
    setBusy(true);
    await onJoinRoom(code.trim().toUpperCase(), name.trim(), appearance);
    setBusy(false);
  };

  return (
    <div className="table-surface flex min-h-screen items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl">
        <div className="mb-7 flex flex-col items-center text-center">
          <AssemblyEmblem className="mb-2 h-16 w-16 text-[#C6973F]" />
          <h1 className="font-editorial text-5xl font-extrabold tracking-tight text-[#F2EAD9] sm:text-6xl">
            KONSEY
          </h1>
          <InkUnderline className="mt-1 h-2.5 w-36 text-[#C6973F]" />
          <p className="font-hand mt-2 text-2xl text-[#D8CBB3]">
            Sesli sohbette buluş, masaya otur, masayı karıştır.
          </p>
        </div>

        <div className="paper-sheet relative p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4 border-b border-[#C8BA9E] pb-4">
            <div>
              <span className="font-typewriter text-xs text-[#6B5F4D]">
                DOSYA NO. KK-GEN-26 / GENEL SEKRETERLİK
              </span>
              <h2 className="font-editorial mt-0.5 text-2xl font-bold text-[#1F1C18]">
                Delege Akreditasyon Belgesi
              </h2>
            </div>
            <Stamp label="ÇOK GİZLİ" variant="red" />
          </div>

          {error && (
            <div className="mb-5 border-l-4 border-[#9E2A2B] bg-[#F9E7E7] px-3.5 py-2.5 text-sm font-medium text-[#7A1E1F]">
              {error}
            </div>
          )}

          <div className="mb-5">
            <label className="font-typewriter mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4A4236]">
              Delege Adınız
            </label>
            <input
              type="text"
              maxLength={24}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Büyükelçi Ahmet"
              className="w-full rounded-[2px] border border-[#B5A587] bg-[#FAF6EC] px-3.5 py-2.5 text-sm text-[#1F1C18] outline-none focus:border-[#1F1C18]"
            />
          </div>

          {/* Diplomat Portresi & Resmi Kıyafet Özelleştirme */}
          <div className="mb-6 border border-[#C8BA9E] bg-[#FAF6EC] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD5C0] pb-2">
              <span className="font-typewriter text-xs font-bold uppercase tracking-wider text-[#4A4236]">
                Diplomat Portresi &amp; Resmi Kıyafet
              </span>
              <button
                type="button"
                onClick={() => setAppearance(createRandomAppearance())}
                className="flex cursor-pointer items-center gap-1 rounded-[2px] border border-[#B5A587] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1F1C18] hover:border-[#1F1C18]"
              >
                <Dices className="h-3.5 w-3.5 text-[#8C651E]" />
                Rastgele
              </button>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <div className="flex shrink-0 flex-col items-center gap-1.5">
                <CharacterAvatar appearance={appearance} size="xl" />
                <span className="font-typewriter text-[10px] text-[#6B5F4D]">ÖNİZLEME</span>
              </div>

              <div className="grid flex-1 gap-2.5 text-xs">
                <div>
                  <span className="font-typewriter mb-1 block text-[10px] font-bold text-[#6B5F4D]">
                    RESMİ KIYAFET
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {SUIT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAppearance((p) => ({ ...p, suit: opt.id }))}
                        className={`cursor-pointer rounded-[2px] border px-2 py-1 text-[11px] font-medium transition ${
                          appearance.suit === opt.id
                            ? 'border-[#1F1C18] bg-[#1F2F2A] text-[#F2EAD9]'
                            : 'border-[#C8BA9E] bg-white text-[#1F1C18] hover:border-[#1F1C18]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="font-typewriter mb-1 block text-[10px] font-bold text-[#6B5F4D]">
                    AKSESUAR
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {NECKWEAR_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAppearance((p) => ({ ...p, neckwear: opt.id }))}
                        className={`cursor-pointer rounded-[2px] border px-2 py-1 text-[11px] font-medium transition ${
                          appearance.neckwear === opt.id
                            ? 'border-[#1F1C18] bg-[#1F2F2A] text-[#F2EAD9]'
                            : 'border-[#C8BA9E] bg-white text-[#1F1C18] hover:border-[#1F1C18]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-2.5 sm:grid-cols-2">
                  <div>
                    <span className="font-typewriter mb-1 block text-[10px] font-bold text-[#6B5F4D]">
                      GÖZLÜK
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {EYEWEAR_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAppearance((p) => ({ ...p, eyewear: opt.id }))}
                          className={`cursor-pointer rounded-[2px] border px-2 py-1 text-[11px] font-medium transition ${
                            appearance.eyewear === opt.id
                              ? 'border-[#1F1C18] bg-[#1F2F2A] text-[#F2EAD9]'
                              : 'border-[#C8BA9E] bg-white text-[#1F1C18] hover:border-[#1F1C18]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-typewriter mb-1 block text-[10px] font-bold text-[#6B5F4D]">
                      SAÇ STİLİ
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {HAIR_STYLE_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAppearance((p) => ({ ...p, hairStyle: opt.id }))}
                          className={`cursor-pointer rounded-[2px] border px-2 py-1 text-[11px] font-medium transition ${
                            appearance.hairStyle === opt.id
                              ? 'border-[#1F1C18] bg-[#1F2F2A] text-[#F2EAD9]'
                              : 'border-[#C8BA9E] bg-white text-[#1F1C18] hover:border-[#1F1C18]'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <div className="flex items-center gap-1.5">
                    <span className="font-typewriter text-[10px] font-bold text-[#6B5F4D]">
                      SAÇ:
                    </span>
                    {HAIR_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAppearance((p) => ({ ...p, hairColor: hex }))}
                        className={`h-5 w-5 cursor-pointer rounded-full border ${
                          appearance.hairColor === hex
                            ? 'scale-110 border-2 border-[#8C651E] ring-1 ring-[#1F1C18]'
                            : 'border-[#B5A587]'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="font-typewriter text-[10px] font-bold text-[#6B5F4D]">
                      TEN:
                    </span>
                    {SKIN_TONES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setAppearance((p) => ({ ...p, skinTone: hex }))}
                        className={`h-5 w-5 cursor-pointer rounded-full border ${
                          appearance.skinTone === hex
                            ? 'scale-110 border-2 border-[#8C651E] ring-1 ring-[#1F1C18]'
                            : 'border-[#B5A587]'
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="font-typewriter text-[10px] font-bold text-[#6B5F4D]">
                      ROZET:
                    </span>
                    {PIN_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAppearance((p) => ({ ...p, pin: opt.id }))}
                        className={`cursor-pointer rounded-[2px] border px-1.5 py-0.5 text-[10px] font-medium ${
                          appearance.pin === opt.id
                            ? 'border-[#1F1C18] bg-[#1F2F2A] text-[#F2EAD9]'
                            : 'border-[#C8BA9E] bg-white text-[#1F1C18]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <form
              onSubmit={handleCreate}
              className="flex flex-col justify-between border border-[#C8BA9E] bg-[#FAF6EC] p-4"
            >
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#1F1C18]">
                  Yeni Oturum Aç
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#5C5344]">
                  Oda kurup davet linkini arkadaşlarına gönder. En az 3, en fazla 10 delege katılabilir.
                </p>
              </div>
              <button
                type="submit"
                disabled={!name.trim() || busy}
                className="mt-4 w-full cursor-pointer rounded-[2px] bg-[#1F2F2A] px-4 py-2.5 text-sm font-semibold text-[#F2EAD9] transition hover:bg-[#2A3F38] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Oturumu Başlat
              </button>
            </form>

            <form
              onSubmit={handleJoin}
              className="flex flex-col justify-between border border-[#C8BA9E] bg-[#FAF6EC] p-4"
            >
              <div>
                <h3 className="font-editorial text-lg font-bold text-[#1F1C18]">
                  Oturuma Katıl
                </h3>
                <label className="font-typewriter mt-2 block text-[11px] font-bold uppercase tracking-wider text-[#5C5344]">
                  5 Haneli Oda Kodu
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="ABCDE"
                  className="font-typewriter mt-1 w-full rounded-[2px] border border-[#B5A587] bg-white px-3 py-2 text-base font-bold tracking-[0.2em] text-[#1F1C18] uppercase outline-none focus:border-[#1F1C18]"
                />
              </div>
              <button
                type="submit"
                disabled={!name.trim() || code.trim().length < 5 || busy}
                className="mt-4 w-full cursor-pointer rounded-[2px] border-2 border-[#1F1C18] bg-[#C6973F] px-4 py-2 text-sm font-bold text-[#1F1C18] transition hover:bg-[#D4A64E] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Salona Gir
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
