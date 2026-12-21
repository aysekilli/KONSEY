import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FastForward, Globe, NotebookPen, Trash2 } from 'lucide-react';
import {
  COUNTRIES,
  WORLD_BRIEFINGS,
  type CountryId,
  type RoomPublicState,
} from '@konsey/shared';
import { CharacterAvatar } from './CharacterAvatar';
import { Stamp } from './Stamp';

interface WorldIntroViewProps {
  publicState: RoomPublicState;
  isHost: boolean;
  notes: string;
  onChangeNotes: (next: string) => void;
  onNextPhase: () => void;
}

export const WorldIntroView: React.FC<WorldIntroViewProps> = ({
  publicState,
  isHost,
  notes,
  onChangeNotes,
  onNextPhase,
}) => {
  const [openCountryId, setOpenCountryId] = useState<CountryId | null>(null);
  const briefing = WORLD_BRIEFINGS[publicState.crisisTone][publicState.crisisSeverity];

  const toggleCountry = (id: CountryId) => {
    setOpenCountryId((prev) => (prev === id ? null : id));
  };

  return (
    <main className="mx-auto grid max-w-[1440px] gap-4 p-4 lg:grid-cols-12">
      {/* Sol 8 sütun: Genel Dünya Durumu + Ülkeler Dropdown Listesi */}
      <div className="space-y-4 lg:col-span-8">
        <div className="paper-sheet p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3 border-b border-[#C8BA9E] pb-3">
            <div className="flex items-center gap-2.5">
              <Globe className="h-5 w-5 text-[#8C651E]" />
              <span className="font-typewriter text-xs font-bold tracking-wider text-[#8C651E]">
                {briefing.eraLabel}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Stamp label="DÜNYA BRİFİNGİ" variant="gold" />
              {isHost && (
                <button
                  type="button"
                  onClick={onNextPhase}
                  className="flex cursor-pointer items-center gap-1.5 rounded-[2px] bg-[#1F2F2A] px-3.5 py-1.5 text-xs font-bold text-[#F2EAD9] transition hover:bg-[#2A3F38]"
                >
                  Krizlere Geç
                  <FastForward className="h-3.5 w-3.5 text-[#C6973F]" />
                </button>
              )}
            </div>
          </div>

          <h1 className="font-editorial text-2xl font-bold text-[#1F1C18] sm:text-3xl">
            {briefing.headline}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#363028]">{briefing.overview}</p>

          <ul className="mt-3.5 space-y-1.5 border-t border-[#DFD5C0] pt-3 text-xs text-[#4A4236]">
            {briefing.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="font-typewriter font-bold text-[#8C651E]">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Ülke Butonları ve Dropdown Halleri */}
        <div className="paper-sheet p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#C8BA9E] pb-2.5">
            <div>
              <h2 className="font-editorial text-xl font-bold text-[#1F1C18]">
                Ülkelerin Güncel Halleri
              </h2>
              <p className="text-xs text-[#5C5344]">
                Bir ülkenin adına tıkla; 2–3 maddelik güncel durum raporunu aç.
              </p>
            </div>
            <span className="font-typewriter text-xs text-[#8C651E]">
              {publicState.crisisTone === 'funny' ? 'KOMİK TON' : 'CİDDİ TON'}
            </span>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {COUNTRIES.map((country) => {
              const isOpen = openCountryId === country.id;
              const delegate = publicState.players.find((p) => p.countryId === country.id);
              const delegateColor = delegate?.characterAppearance?.bgColor;
              const bullets = country.worldStatus[publicState.crisisTone];

              return (
                <div
                  key={country.id}
                  style={
                    delegateColor
                      ? { borderLeftWidth: '4px', borderLeftColor: delegateColor }
                      : undefined
                  }
                  className={`rounded-[2px] border transition ${
                    isOpen
                      ? 'border-[#1F1C18] bg-[#FFF8E6] shadow-[2px_2px_0_#8C651E]'
                      : 'border-[#C8BA9E] bg-[#FAF6EC]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleCountry(country.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      {delegate && (
                        <CharacterAvatar
                          appearance={delegate.characterAppearance}
                          characterId={delegate.characterId}
                          size="sm"
                        />
                      )}
                      <span className="text-xl leading-none">{country.flag}</span>
                      <div className="min-w-0">
                        <div className="font-editorial truncate text-sm font-bold text-[#1F1C18]">
                          {country.name}
                        </div>
                        {delegate && (
                          <div className="flex items-center gap-1.5 truncate text-[11px] font-medium text-[#8C651E]">
                            {delegateColor && (
                              <span
                                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-[#1F1C18]/30"
                                style={{ backgroundColor: delegateColor }}
                              />
                            )}
                            <span className="truncate">
                              Masada: {delegate.name}
                              {delegate.isBot ? ' (BOT)' : ''}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 shrink-0 text-[#1F1C18]" />
                    ) : (
                      <ChevronDown className="h-4 w-4 shrink-0 text-[#6B5F4D]" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#DFD5C0] px-3.5 py-2.5">
                      <div className="font-typewriter mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8C651E]">
                        Özel Güç: {country.passiveTitle}
                      </div>
                      <ul className="space-y-1.5 text-xs leading-relaxed text-[#363028]">
                        {bullets.map((line, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="font-typewriter font-bold text-[#8C651E]">–</span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Sağ 4 sütun: Diplomatik Not Alma Alanı */}
      <aside className="lg:col-span-4">
        <div className="paper-sheet sticky top-4 flex flex-col p-5">
          <div className="mb-3 flex items-center justify-between border-b border-[#C8BA9E] pb-2.5">
            <div className="flex items-center gap-2">
              <NotebookPen className="h-4 w-4 text-[#8C651E]" />
              <h2 className="font-editorial text-lg font-bold text-[#1F1C18]">
                Diplomatik Not Defteri
              </h2>
            </div>
            {notes.length > 0 && (
              <button
                type="button"
                onClick={() => onChangeNotes('')}
                title="Notları temizle"
                className="flex cursor-pointer items-center gap-1 rounded-[2px] px-2 py-1 text-[11px] text-[#7A1E1F] hover:bg-[#F7E3E3]"
              >
                <Trash2 className="h-3 w-3" />
                Temizle
              </button>
            )}
          </div>

          <p className="mb-2.5 text-xs text-[#5C5344]">
            Ülkelerin durumunu incelerken ittifak, hedef veya strateji notlarını buraya al. Oyun
            boyunca sağ paneldeki <strong>Notlar</strong> sekmesinden erişebilirsin.
          </p>

          <textarea
            rows={14}
            maxLength={2000}
            value={notes}
            onChange={(e) => onChangeNotes(e.target.value)}
            placeholder="Örn: İsviçre çekimser kalıp puan toplayacak, Rusya kaostan besleniyor, Çin'in vetosu bedava..."
            className="ruled-paper w-full resize-y rounded-[2px] border border-[#B5A587] p-3 text-sm leading-relaxed text-[#1F1C18] outline-none focus:border-[#1F1C18]"
          />

          <div className="mt-2 flex items-center justify-between text-[11px] text-[#6B5F4D]">
            <span>Otomatik kaydedilir</span>
            <span className="font-typewriter">{notes.length}/2000</span>
          </div>
        </div>
      </aside>
    </main>
  );
};
