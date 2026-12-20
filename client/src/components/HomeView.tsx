import React, { useEffect, useState } from 'react';
import { Globe, ShieldAlert, Users } from 'lucide-react';
import { Stamp } from './Stamp';

interface HomeViewProps {
  initialRoomCode?: string;
  onCreateRoom: (name: string) => Promise<void>;
  onJoinRoom: (code: string, name: string) => Promise<void>;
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

  useEffect(() => {
    if (initialRoomCode) setCode(initialRoomCode.toUpperCase());
  }, [initialRoomCode]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || busy) return;
    setBusy(true);
    await onCreateRoom(name.trim());
    setBusy(false);
  };

  const handleJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !code.trim() || busy) return;
    setBusy(true);
    await onJoinRoom(code.trim().toUpperCase(), name.trim());
    setBusy(false);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0B192C] p-4">
      <div className="w-full max-w-3xl">
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex items-center gap-2 rounded-full border border-[#C9A227]/40 bg-[#10243E] px-4 py-1 text-xs font-medium tracking-widest text-[#C9A227] uppercase">
            <Globe className="h-3.5 w-3.5" />
            Birleşmiş Milletler Acil Genel Kurulu
          </div>
          <h1 className="font-serif-official text-5xl font-extrabold tracking-tight text-[#F6F1E7] sm:text-6xl">
            KONSEY
          </h1>
          <p className="mt-2 max-w-xl text-sm text-[#CBD5E1]">
            Discord sesli sohbeti eşliğinde oynanan diplomatik blöf, gizli ajanda ve absürt kriz
            partisi.
          </p>
        </div>

        <div className="dossier-card relative overflow-hidden rounded-lg p-6 sm:p-8">
          <div className="mb-6 flex items-center justify-between border-b border-[#D9CFB8] pb-4">
            <div>
              <span className="font-mono-code text-xs uppercase tracking-wider text-slate-500">
                BELGE NO: BM-GEN-2026
              </span>
              <h2 className="font-serif-official text-2xl font-bold text-[#1A202C]">
                Delege Akreditasyon Formu
              </h2>
            </div>
            <Stamp label="ÇOK GİZLİ" variant="red" />
          </div>

          {error && (
            <div className="mb-5 flex items-center gap-2 rounded border border-red-400 bg-red-50 px-3 py-2 text-sm text-red-800">
              <ShieldAlert className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="mb-6">
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700">
              Delege Adın (Discord Nickin)
            </label>
            <input
              type="text"
              maxLength={24}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Örn: Büyükelçi Ahmet"
              className="w-full rounded border border-[#C7BCA3] bg-white px-3.5 py-2.5 text-sm text-[#1A202C] outline-none focus:border-[#0B192C] focus:ring-2 focus:ring-[#C9A227]/40"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <form
              onSubmit={handleCreate}
              className="flex flex-col justify-between rounded border border-[#D9CFB8] bg-white/70 p-4"
            >
              <div>
                <h3 className="font-serif-official text-lg font-bold text-[#1A202C]">
                  Yeni Oturum Aç
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Oda kur, Discord davet linkini kopyala ve arkadaşlarını salona çağır (3–10 kişi).
                </p>
              </div>
              <button
                type="submit"
                disabled={!name.trim() || busy}
                className="mt-4 w-full cursor-pointer rounded bg-[#0B192C] px-4 py-2.5 text-sm font-semibold text-[#F6F1E7] transition hover:bg-[#142D4C] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Oturumu Başlat
              </button>
            </form>

            <form
              onSubmit={handleJoin}
              className="flex flex-col justify-between rounded border border-[#D9CFB8] bg-white/70 p-4"
            >
              <div>
                <h3 className="font-serif-official text-lg font-bold text-[#1A202C]">
                  Mevcut Oturuma Katıl
                </h3>
                <label className="mt-2 block text-[11px] font-semibold uppercase tracking-wider text-slate-600">
                  5 Haneli Oda Kodu
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="ABCDE"
                  className="mt-1 w-full rounded border border-[#C7BCA3] bg-white px-3 py-2 font-mono-code text-base font-bold tracking-widest text-[#1A202C] uppercase outline-none focus:border-[#0B192C]"
                />
              </div>
              <button
                type="submit"
                disabled={!name.trim() || code.trim().length < 5 || busy}
                className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded border-2 border-[#0B192C] bg-[#C9A227] px-4 py-2 text-sm font-bold text-[#0B192C] transition hover:bg-[#D8B43C] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Users className="h-4 w-4" />
                Salona Gir
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
