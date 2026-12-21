import type { CrisisSeverityMode, CrisisToneMode, WorldBriefing } from '../types.js';

export const WORLD_BRIEFINGS: Record<CrisisToneMode, Record<CrisisSeverityMode, WorldBriefing>> = {
  funny: {
    simple: {
      eraLabel: '2026 • HAFİF KAOS ÇAĞI',
      headline: 'Dünya Şimdilik İdare Ediyor, Ama Küçük Aksilikler Kapıda',
      overview:
        'Büyük savaşlar yok, borsalar fena değil; fakat devlet dairelerinden sınır kapılarına kadar her yerde tuhaf bürokratik aksaklıklar birikmeye başladı. Bugün masada nispeten masum ama sinir bozucu meseleler var.',
      highlights: [
        'Küresel çay ve kahve stokları şimdilik güvende.',
        'Diplomatlar hâlâ birbirine gülümseyebiliyor ama sabırlar ince.',
        'Küçük krizler doğru çözülemezse saçma bir zincirleme reaksiyona dönebilir.',
      ],
    },
    normal: {
      eraLabel: '2026 • ABSÜRT DİPLOMASİ DÖNEMİ',
      headline: 'Dünya Biraz Tuhaf, Her An Her Şey Olabilir',
      overview:
        'İklim anomalileri, kontrolden çıkan algoritmalar ve ilginç diplomatik inatlaşmalar yüzünden küresel gündem oldukça renkli. Devletler hem prestijini korumaya hem de saçma krizleri fırsata çevirmeye çalışıyor.',
      highlights: [
        'Tedarik zincirleri kırılgan; en ufak bir olay fiyatları zıplatabiliyor.',
        'Yapay zekâ, uzay ve sosyal medya artık doğrudan dış politika konusu.',
        'Masadaki her ülkenin gizli bir ajandası ve kendine has bir tuhaflığı var.',
      ],
    },
    extreme: {
      eraLabel: '2026 • TAM SÜRRÉAL KIYAMET EŞİĞİ',
      headline: 'Fizik Kuralları Bile Tartışmaya Açık',
      overview:
        'Küresel düzen kelimenin tam anlamıyla raydan çıkmak üzere. Gezegen çapında akıl almaz olaylar yaşanırken Konsey acil toplandı. Yanlış kararlar dünyayı komik ama geri dönülmez bir kaosa sürükleyebilir.',
      highlights: [
        'Her kararın dünya barışı, ekonomi ve kaos üzerindeki etkisi çok sert.',
        'Büyük güçler panikle absürt ittifaklar kurmaya hazır.',
        'Tek bir veto veya yanlış önerge tüm dengeleri altüst edebilir.',
      ],
    },
  },
  serious: {
    simple: {
      eraLabel: '2026 • BÖLGESEL SÜRTÜŞMELER',
      headline: 'Düşük Yoğunluklu Gerilimler ve Ticari Uyuşmazlıklar',
      overview:
        'Küresel sistem büyük ölçüde ayakta, ancak sınır kapıları, teknik standartlar, vize kotaları ve bölgesel kaynak paylaşımı konularında sürtüşmeler artıyor. Masa başı diplomasi ile çözülebilecek ama ihmale gelmeyen sorunlar gündemde.',
      highlights: [
        'Ekonomik göstergeler hassas; lojistik gecikmeler maliyetleri artırıyor.',
        'İkili anlaşmalar ve teknik komisyonlar çözüm için en hızlı yol.',
        'Güven artırıcı adımlar uzun vadeli istikrarı belirleyecek.',
      ],
    },
    normal: {
      eraLabel: '2026 • ÇOK KUTUPLU GERİLİM DÖNEMİ',
      headline: 'Tedarik Savaşları, Siber Riskler ve Kırılgan İttifaklar',
      overview:
        'Dünya çok kutuplu bir rekabet döneminden geçiyor. Enerji hatları, nadir toprak elementleri, deniz boğazları ve finansal takas ağları jeopolitik baskı aracı olarak kullanılıyor. Konsey’de verilecek her karar küresel dengeyi doğrudan etkileyecek.',
      highlights: [
        'Büyük bloklar arasında güven açığı derinleşmiş durumda.',
        'Siber saldırılar ve ticari ambargolar klasik diplomasinin önüne geçiyor.',
        'Uzlaşı çıkmayan her kriz küresel kaos endeksini hızla yükseltiyor.',
      ],
    },
    extreme: {
      eraLabel: '2026 • KÜRESEL SİSTEMİK KRİZ',
      headline: 'Dünya Düzeni Kırılma Noktasında',
      overview:
        'Eşzamanlı finansal, ekolojik ve askerî şoklar uluslararası kurumları felç etme noktasına getirdi. Yanlış bir adım küresel durgunluğa, tedarik çöküşüne veya sıcak çatışmaya yol açabilir. Konsey son diplomatik sigorta konumunda.',
      highlights: [
        'Alınacak kararların barış, ekonomi ve kaos barlarına etkisi olağanüstü yüksek.',
        'Devletler acil durum protokolleri arasında sıkışmış durumda.',
        'Zirve oturumunda ittifak kadar ihanet de masada olacak.',
      ],
    },
  },
};
