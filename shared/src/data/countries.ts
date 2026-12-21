import type { CountryTemplate } from '../types.js';

export const COUNTRIES: CountryTemplate[] = [
  {
    id: 'valoria',
    name: 'Amerika Birleşik Devletleri',
    flag: '🇺🇸',
    passiveTitle: 'Süper Güç Ağırlığı',
    passiveDescription: 'Oyun boyu 1 kez bir oylamada kendi oyunu 2x saydırır.',
    isActivePower: true,
    worldStatus: {
      funny: [
        'Bütçe açığını kapatmak için Beyaz Saray bahçesine ücretli otopark kurmayı tartışıyor.',
        'Teknoloji devleri kendi aralarında "kim daha çok veri toplar" turnuvası düzenliyor.',
        'Diplomatları her toplantıya dev karton bardak kahveyle girip "acil" damgası basıyor.',
      ],
      serious: [
        'Küresel güvenlik ittifaklarında liderlik rolünü korurken yüksek kamu borcu baskısı altında.',
        'Yarı iletken ve yapay zekâ tedarik zincirlerini kendi bloğuna çekmeye çalışıyor.',
        'Seçim takvimi yaklaştıkça dış politikada daha sert ve hızlı sonuç odaklı bir çizgi izliyor.',
      ],
    },
  },
  {
    id: 'alpinya',
    name: 'İsviçre',
    flag: '🇨🇭',
    passiveTitle: 'Tarafsızlık Altını',
    passiveDescription: 'Çekimser (ABSTAIN) bastığı her önerge oylamasında +15 puan alır.',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Tüm taraflara aynı anda "haklısınız ama biz karışmayalım" mektubu gönderdi.',
        'Merkez bankası kasaları çikolata ve altınla ağzına kadar dolu; yeni raf arıyor.',
        'Kriz saatlerinde bile trenleri saniyesi saniyesine kalktığı için diğer delegeleri sinir ediyor.',
      ],
      serious: [
        'Geleneksel tarafsızlık ilkesini koruyarak finans ve arabuluculuk merkezi konumunu sürdürüyor.',
        'Küresel yaptırım baskıları karşısında bankacılık gizliliği ile uluslararası uyum arasında denge arıyor.',
        'Enerji ve gıda ithalatında komşu Avrupa pazarlarına yüksek derecede bağımlı.',
      ],
    },
  },
  {
    id: 'kragonia',
    name: 'Rusya',
    flag: '🇷🇺',
    passiveTitle: 'Kaos Diplomasisi',
    passiveDescription: 'Turda en az bir önerge reddedilirse +15 puan alır (Uzun modda Kaos +10).',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Kış ortasında komşulara "bizde doğalgaz bol, sizde kazak var mı" diye soruyor.',
        'Konsey salonunda en kalın kürk şapkayla oturup her önergeye şüpheyle bakıyor.',
        'Kuzey Kutbu’ndaki buzulları erimeden önce turistik kayak pisti ilan etti.',
      ],
      serious: [
        'Enerji ve hammadde ihracatını stratejik bir diplomatik kaldıraç olarak kullanıyor.',
        'Kuzey deniz yolları ve sınır güvenliği konularında tavizsiz bir duruş sergiliyor.',
        'Yaptırımlar nedeniyle alternatif ticaret ve ödeme ağlarına yönelmiş durumda.',
      ],
    },
  },
  {
    id: 'meridya',
    name: 'Türkiye',
    flag: '🇹🇷',
    passiveTitle: 'Mekik Diplomasisi',
    passiveDescription: 'Turda kurduğu ilk aktif gizli pakttan ekstra +20 puan alır.',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Aynı gün içinde hem doğu hem batı heyetine "gel bir çay içelim, hallederiz" dedi.',
        'Boğazlardan geçen her gemiye yol tarifi ve simit ikramı teklif ediyor.',
        'Kriz masasında üç farklı ülkeyi aynı anda arabuluculuk WhatsApp grubuna ekledi.',
      ],
      serious: [
        'Stratejik boğazlar ve enerji koridorlarının kesişiminde kilit bir geçiş ülkesi konumunda.',
        'Bölgesel krizlerde aktif arabuluculuk ve insani diplomasi hamleleriyle öne çıkıyor.',
        'Enflasyonla mücadele ederken savunma sanayii ve lojistik yatırımlarını büyütüyor.',
      ],
    },
  },
  {
    id: 'aurelia',
    name: 'Vatikan',
    flag: '🇻🇦',
    passiveTitle: 'Manevi Otorite',
    passiveDescription: 'Tur sonu "En İyi Diplomat" oylamasında aldığı her oy ekstra +10 puan verir.',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Konsey salonundaki gerginliği düşürmek için arka planda org müziği çalınmasını önerdi.',
        'Dünyanın en küçük yüzölçümüne sahip olup herkesin vicdanına tam yetkiyle karışıyor.',
        'Kütüphanesindeki 500 yıllık el yazmalarında "bu krizin benzeri 1542’de de olmuştu" notu arıyor.',
      ],
      serious: [
        'Askerî veya ekonomik gücü olmamasına rağmen küresel ahlaki meşruiyet ve barış çağrılarıyla etkili.',
        'İnsani yardım, göç ve iklim adaleti konularında devletler üstü diplomasi yürütüyor.',
        'Çatışan taraflar arasında gizli ve tarafsız arka kapı görüşmelerine ev sahipliği yapıyor.',
      ],
    },
  },
  {
    id: 'zenova',
    name: 'Japonya',
    flag: '🇯🇵',
    passiveTitle: 'Uzlaşı Mühendisi',
    passiveDescription: 'Başkasının önergesine EVET deyip önerge geçerse +15 puan alır (tur başı maks +30).',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Kriz brifingini dinlerken 42 sayfalık renkli akış şeması ve origami dosya hazırladı.',
        'Toplantıya 30 saniye geç kalan delegelere saygıyla ama çok derin iç çekerek baktı.',
        'Otomat makinelerini diplomatik hediye olarak salon koridoruna yerleştirdi.',
      ],
      serious: [
        'Yüksek teknoloji, robotik ve deniz ticareti güvenliğine odaklanan bir ekonomi politikası izliyor.',
        'Yaşlanan nüfus ve hammadde ithalat bağımlılığı nedeniyle küresel tedarik istikrarına muhtaç.',
        'Çok taraflı kurallar ve uzlaşı temelli uluslararası düzenin en güçlü savunucularından.',
      ],
    },
  },
  {
    id: 'montclair',
    name: 'Fransa',
    flag: '🇫🇷',
    passiveTitle: 'Diplomatik Grev',
    passiveDescription: 'Oyun boyu 1 kez bir ülkenin o turdaki tüm oylarını Çekimser’e çevirir.',
    isActivePower: true,
    worldStatus: {
      funny: [
        'Önergelerin içeriğinden çok cümlelerin edebi vurgusunu ve telaffuzunu eleştiriyor.',
        'Öğle arası 2 saatin altına düşerse delegasyonun komple greve gideceğini açıkladı.',
        'Kriz ne olursa olsun çözümün kruvasan ve uzun bir felsefi tartışma olduğuna inanıyor.',
      ],
      serious: [
        'Avrupa’nın stratejik özerkliğini ve bağımsız savunma kapasitesini güçlendirmeye çalışıyor.',
        'Nükleer enerji altyapısı sayesinde enerji krizlerine karşı görece dayanıklı.',
        'İç siyasetteki sosyal gerilimlere rağmen küresel masalarda belirleyici aktör kalmayı hedefliyor.',
      ],
    },
  },
  {
    id: 'veldon',
    name: 'Birleşik Krallık',
    flag: '🇬🇧',
    passiveTitle: 'Acil Çıkış Protokolü',
    passiveDescription: 'Oyun boyu 1 kez oylama sonucundan kendini muaf tutup +20 puan alır.',
    isActivePower: true,
    worldStatus: {
      funny: [
        'Masaya oturur oturmaz "biz aslında yarım saat sonra çıkabiliriz" diyerek ceketini elinde tutuyor.',
        'Yağmur yağdığı için tüm denizcilik maddelerine otomatik uzmanlık talep ediyor.',
        'Her tartışmayı kibar ama hafif imalı bir "fascinating" kelimesiyle özetliyor.',
      ],
      serious: [
        'Finans merkezi Londra üzerinden küresel sermaye ve sigorta piyasalarındaki ağırlığını koruyor.',
        'Kıta Avrupası ile ilişkilerini yeniden dengelerken Atlantik ve Pasifik ortaklıklarına yatırım yapıyor.',
        'Deniz ticareti güvenliği ve istihbarat paylaşımı konularında kilit konumda.',
      ],
    },
  },
  {
    id: 'solaris',
    name: 'Brezilya',
    flag: '🇧🇷',
    passiveTitle: 'Kürsü Karizması',
    passiveDescription: 'Kendi önergesi gündeme (kulis/oylama aşamasına) girerse otomatik +15 puan alır.',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Kriz sunumuna samba ritmiyle girip tüm salonun dikkatini 3 saniyede topladı.',
        'İklim fonu görüşmelerine "yağmur ormanları bizde, kahve de bizde, iyi düşünün" notuyla geldi.',
        'Kürsü mikrofonunu eline aldığında diğer ülkeler alkışlamadan duramıyor.',
      ],
      serious: [
        'Küresel gıda, tarım ihracatı ve biyoyakıt tedarikinde vazgeçilmez bir güç.',
        'Amazon ekosistemi ve iklim finansmanı müzakerelerinde gelişmekte olan ülkelerin sözcülüğünü yapıyor.',
        'Büyük bloklar arasında denge politikası izleyerek ticari kazanımlarını artırmayı hedefliyor.',
      ],
    },
  },
  {
    id: 'nordvar',
    name: 'Çin',
    flag: '🇨🇳',
    passiveTitle: 'Demir Veto',
    passiveDescription: 'VETO kartı kullandığında puan kaybetmez (diğer ülkeler -10 puan öder).',
    isActivePower: false,
    worldStatus: {
      funny: [
        'Dünyadaki tüm plastik ördeklerin ve çiplerin %80’ini ürettiğini hatırlatıp masaya yaslandı.',
        'Diğer delegeler kısa vadeli plan yaparken o 50 yıllık takvimini çıkardı.',
        'Beğenmediği maddelere tek kelime etmeden kırmızı damga basıp çayını yudumluyor.',
      ],
      serious: [
        'Küresel imalat, nadir toprak elementleri ve temiz enerji tedarik zincirlerinin merkezinde.',
        'Kuşak ve Yol altyapı yatırımlarıyla gelişmekte olan pazarlardaki etkisini genişletiyor.',
        'Ticaret kısıtlamaları ve teknoloji ambargolarına karşı kendi kendine yeterlilik hamlelerini hızlandırıyor.',
      ],
    },
  },
];

export const COUNTRY_MAP = Object.fromEntries(
  COUNTRIES.map((c) => [c.id, c])
) as Record<CountryTemplate['id'], CountryTemplate>;
