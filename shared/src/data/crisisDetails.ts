import type { CrisisItem, CrisisSeverityMode, CrisisToneMode } from '../types.js';

export interface CrisisDispatch {
  urgencyLabel: string;
  tickerLine: string;
  fieldIntel: string[];
  stakesSummary: string;
}

const SEVERITY_LABELS: Record<CrisisSeverityMode, string> = {
  simple: 'DÜŞÜK YOĞUNLUKLU DİPLOMATİK OLAY',
  normal: 'YÜKSEK ÖNCELİKLİ KÜRESEL KRİZ',
  extreme: 'KIRMIZI KOD • VAROLUŞSAL ACİL DURUM',
};

const TONE_TICKERS: Record<CrisisToneMode, Record<CrisisSeverityMode, string>> = {
  funny: {
    simple: 'SON DAKİKA: Büyükelçiliklerde kahve makineleri hararet yaptı, acil protokol aranıyor.',
    normal: 'ACİL YAYIN: Küresel gündem yine mantık sınırlarını zorluyor; tüm heyetler kuliste.',
    extreme: 'KIRMIZI ALARM: Fizik ve diplomasi kuralları aynı anda esnedi; tarih yazılmak üzere!',
  },
  serious: {
    simple: 'DİPLOMATİK NOTA: Sınır ve ticaret hatlarında gerilim tırmanıyor; teknik çözüm şart.',
    normal: 'ACİL GÜVENLİK BRİFİNGİ: Piyasalar ve başkentler Konsey’den çıkacak bağlayıcı kararı bekliyor.',
    extreme: 'OLAĞANÜSTÜ HAL: Küresel düzen kırılma eşiğinde; verilecek her oy tarihi değiştirecek!',
  },
};

export function getCrisisDispatch(crisis: CrisisItem): CrisisDispatch {
  const { peaceful, economic, chaotic } = crisis.toneEffects;
  const maxChaos = Math.max(peacefulVal(peaceful.chaos), economic.chaos, chaotic.chaos);
  const maxEcon = Math.max(peaceful.economy, economic.economy);

  const fieldIntel =
    crisis.toneMode === 'funny'
      ? [
          `Saha Raporu: Olay yerindeki muhabirler gelişmeyi "beklenenden daha absürt" olarak aktarıyor.`,
          `Ekonomik Nabız: Piyasalarda sert dalgalanma riski (ekonomik hamleler ±${maxEcon} puana kadar etkili).`,
          crisis.isSummit
            ? 'Büyük Zirve Protokolü aktif: Bu turda alınan tüm kararlar 2 kat puan ve gösterge etkisi taşır!'
            : `Kaos Riski: Uzlaşı çıkmazsa veya kaotik madde geçerse kaos barı +${maxChaos} sıçrayabilir.`,
        ]
      : [
          `İstihbarat Özeti: İlgili bakanlıklar kriz masalarını aktif etti; büyükelçilikler acil kodlu telgraf geçiyor.`,
          `Ekonomik Etki: Tedarik ve sermaye akışı hassas (ekonomik kararlar ±${maxEcon} puana kadar etki ediyor).`,
          crisis.isSummit
            ? 'Zirve Statüsü: Tüm oylar ve dünya göstergesi etkileri 2x katsayısıyla işlenecek.'
            : `Güvenlik Riski: Yanlış veya kaotik hamleler küresel kaosu +${maxChaos} puan artırabilir.`,
        ];

  const stakesSummary =
    crisis.severity === 'extreme'
      ? 'EKSTREM RİSK: Hem puan dengeleri hem Dünya Göstergeleri bu turda sert biçimde değişebilir.'
      : crisis.severity === 'simple'
      ? 'SINIRLI ETKİ: Küçük ama kilit bir diplomatik hamleyle puan toplamak için ideal fırsat.'
      : 'KRİTİK DENGE: İttifaklar, ek maddeler ve veto tehditleri bu turun kaderini belirleyecek.';

  return {
    urgencyLabel: crisis.isSummit
      ? `BÜYÜK ZİRVE • ${SEVERITY_LABELS[crisis.severity]}`
      : SEVERITY_LABELS[crisis.severity],
    tickerLine: TONE_TICKERS[crisis.toneMode][crisis.severity],
    fieldIntel,
    stakesSummary,
  };
}

function peacefulVal(v: number): number {
  return Math.abs(v);
}
