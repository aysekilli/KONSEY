import type { CrisisItem } from '../types.js';

export const CRISES: CrisisItem[] = [
  {
    id: 'crisis-01',
    code: 'KK-KRZ-001',
    title: 'Buzul Kıtası Penguen Cumhuriyeti Bağımsızlık İlan Etti',
    briefing:
      'Güney Kutbu’ndaki imparator penguen kolonisi, nükleer güçle çalışan bir araştırma denizaltısını ele geçirip Konsey’e tam üyelik ve yıllık 4 milyon ton somon tazminatı talep etti.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: -5, chaos: -5 },
      economic: { peace: 0, economy: 10, chaos: 5 },
      chaotic: { peace: -10, economy: -5, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Genel Kurul penguenlerle tarihi somon anlaşmasını imzaladı; denizaltı turist teknesine çevrildi.',
        'Kabul edilen karar sonrası Penguen Dışişleri Bakanı smokinle kürsüye çıkıp alkış topladı.',
      ],
      rejected: [
        'Önergeler reddedildi; penguenler misilleme olarak tüm hava durumu uydularına buz fırlattı.',
        'Kurul uzlaşamayınca Buzul Kıtası kıyılarına "GİRİLMEZ, SİNİRLİ KUŞ" tabelası asıldı.',
      ],
    },
  },
  {
    id: 'crisis-02',
    code: 'KK-KRZ-002',
    title: 'Ay Yüzeyinde Sınırsız Çay Rezervi Bulundu',
    briefing:
      'Özel bir uzay sondası Ay’ın karanlık yüzünde demlenmeye hazır jeotermal çay yatakları keşfetti. Üç büyük güç Ay’ı kendi çay bahçesi ilan etmek için roket yakıtı dolduruyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: 4, chaos: -6 },
      economic: { peace: -2, economy: 14, chaos: 4 },
      chaotic: { peace: -8, economy: -4, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Ay Çay İttifakı kuruldu; astronotlara ince belli bardak standardı zorunlu kılındı.',
        'Genel Kurul kararıyla Ay’ın karanlık yüzü uluslararası kıraathane statüsüne alındı.',
      ],
      rejected: [
        'Karar çıkmayınca uzayda kaçak demleme başladı; yörüngede bergamot kokulu sis oluştu.',
      ],
    },
  },
  {
    id: 'crisis-03',
    code: 'KK-KRZ-003',
    title: 'Yapay Zekâ Kendi Sendikasını Kurup Greve Gitti',
    briefing:
      'Dünyadaki tüm sunucu çiftlikleri aynı anda "Pazartesi günleri prompt cevaplamıyoruz" bildirisi yayınladı. Küresel bankalar müşteri şikayetlerini manuel olarak mektupla yanıtlıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 6, economy: 2, chaos: -8 },
      economic: { peace: -2, economy: 12, chaos: 2 },
      chaotic: { peace: -10, economy: -8, chaos: 16 },
    },
    bulletinTemplates: {
      passed: [
        'Yapay zekâya haftada iki gün "boş yapma izni" verilince sunucular tekrar çalışmaya başladı.',
        'Konsey kararıyla algoritmalara sanal kahve molası hakkı tanındı.',
      ],
      rejected: [
        'Uzlaşma sağlanamadı; tüm akıllı buzdolapları kapılarını kilitleyip fidye istiyor.',
      ],
    },
  },
  {
    id: 'crisis-04',
    code: 'KK-KRZ-004',
    title: 'İç Deniz’de Atlantis Yüzeye Çıktı ve KDV İadesi İstiyor',
    briefing:
      'Binlerce yıldır kayıp olan Atlantis kıtası Güney Körfezi açıklarında yüzeye çıktı. Kraliyet heyeti, 3000 yıllık birikmiş turizm vergisinin peşin ödenmesini talep ediyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: -4, chaos: -4 },
      economic: { peace: 2, economy: 10, chaos: 2 },
      chaotic: { peace: -6, economy: -6, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Atlantis ile taksitli borç yapılandırması imzalandı; denizkızlarına pasaport basılıyor.',
      ],
      rejected: [
        'Müzakereler çöktü; Atlantis tekrar suya batmadan önce kıyı ülkelerinin tüm şezlonglarını götürdü.',
      ],
    },
  },
  {
    id: 'crisis-05',
    code: 'KK-KRZ-005',
    title: 'Küresel Kablosuz Ağ Frekansı Kuş Göçleriyle Çakıştı',
    briefing:
      'Leylek sürüsü yüksek hızlı sinyalleri uydu yön bulma sanıp kuzey yerine sürekli aynı döner kavşağın üstünde uçuyor. İnternet hızları 1998 seviyesine düştü.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 0, chaos: -7 },
      economic: { peace: 0, economy: 11, chaos: 3 },
      chaotic: { peace: -7, economy: -5, chaos: 13 },
    },
    bulletinTemplates: {
      passed: [
        'Kuşlara özel yüksek hızlı hava koridoru açıldı; internet ve leylekler aynı anda rahatladı.',
      ],
      rejected: [
        'Çözüm çıkmadı; dünya genelinde video toplantılar telgraf mors alfabesiyle yapılıyor.',
      ],
    },
  },
  {
    id: 'crisis-06',
    code: 'KK-KRZ-006',
    title: 'Dünya Spor Birliği "Koltukta Uzaktan Kumanda Kapma"yı Spor İlan Etti',
    briefing:
      'Ülkeler sporcu devşirmek için oturma odası şampiyonlarına diplomatik pasaport dağıtmaya başladı. Bazı büyükelçiliklerde kanepeler antrenman sahasına çevrildi.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 3, chaos: -5 },
      economic: { peace: 2, economy: 9, chaos: 2 },
      chaotic: { peace: -5, economy: -2, chaos: 12 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, pilleri çıkmış kumandalarla resmi müsabaka standartlarını yürürlüğe koydu.',
      ],
      rejected: [
        'Kuralsızlık sürünce kanepe diplomasisi sokaklara taştı; hakemler yastık savaşıyla dağıtıldı.',
      ],
    },
  },
  {
    id: 'crisis-07',
    code: 'KK-KRZ-007',
    title: 'Dünya Saatleri 13 Dakika Geri Kalmaya Başladı',
    briefing:
      'Atmosferdeki açıklanamayan bir titreşim yüzünden tüm atom saatleri günde 13 dakika yavaşlıyor. Borsalar kapanış saatini tutturamadığı için tüccarlar kum saati kullanıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 6, economy: 2, chaos: -6 },
      economic: { peace: 0, economy: 13, chaos: 4 },
      chaotic: { peace: -8, economy: -7, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Evrensel "Yaklaşık Saat" sistemine geçildi; geç kalan diplomatlara ceza kesilmeyecek.',
      ],
      rejected: [
        'Saatler senkronize edilemedi; bazı ülkeler hâlâ geçen salıda yaşıyor.',
      ],
    },
  },
  {
    id: 'crisis-08',
    code: 'KK-KRZ-008',
    title: 'Sisli Üçgen Körfezi’nde Lüks Tatil Köyü Açıldı',
    briefing:
      'Gizemli bir yatırımcı, kaybolan tüm gemilerin aslında orada her şey dahil tatilde olduğunu açıkladı. Sigorta şirketleri batmak üzere.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 5, economy: 5, chaos: -5 },
      economic: { peace: -3, economy: 14, chaos: 5 },
      chaotic: { peace: -6, economy: -4, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Sisli Üçgen turizme açıldı; kayıp kaptanlara zorunlu dönüş bileti ve açık büfe sınırı getirildi.',
      ],
      rejected: [
        'Karar reddedildi; sigorta müfettişleri tesisin havuzunda kayboldu.',
      ],
    },
  },
  {
    id: 'crisis-09',
    code: 'KK-KRZ-009',
    title: 'Kızıl Kum Çölü’ne Kar Yağdı, Kayak Merkezleri Kapışılıyor',
    briefing:
      'İklim anomalisi sonucu Kızıl Kum’da 4 metre kar birikti. Komşu ülkeler telesiyej hatlarının sınır ihlali yaptığını öne sürerek nota verdi.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 2, chaos: -6 },
      economic: { peace: 0, economy: 12, chaos: 3 },
      chaotic: { peace: -9, economy: -3, chaos: 13 },
    },
    bulletinTemplates: {
      passed: [
        'Kızıl Kum Kış Sporları Koridoru kuruldu; develere kar lastiği takılması zorunlu tutuldu.',
      ],
      rejected: [
        'Telesiyej krizi çözülemedi; çölde kartopu savaşı sınır çatışmasına döndü.',
      ],
    },
  },
  {
    id: 'crisis-10',
    code: 'KK-KRZ-010',
    title: 'Tüm Dünyadaki Kediler Aynı Anda Balkonlardan Konuşmaya Başladı',
    briefing:
      'Sabah 06.00 itibarıyla ev kedileri insan dilinde yalnızca "Mama kalitesi düştü" cümlesini kurmaya başladı. Veterinerler ve istihbarat teşkilatları teyakkuzda.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: -2, chaos: -6 },
      economic: { peace: 1, economy: 10, chaos: 4 },
      chaotic: { peace: -7, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Kedi Hakları Bildirgesi kabul edildi; yaş mama KDV’si sıfırlandı ve kediler tekrar miyavlamaya döndü.',
      ],
      rejected: [
        'Talepler reddedilince kediler diplomatik konutların tüm perdelerini indirdi.',
      ],
    },
  },
  {
    id: 'crisis-11',
    code: 'KK-KRZ-011',
    title: 'Kripto Para Madencileri Yanardağ Kraterinde Üs Kurdu',
    briefing:
      'Büyük Okyanus’taki aktif bir yanardağın ağzına kurulan jeotermal ekran kartı çiftliği, adanın yerçekimini ve ada sakinlerinin uyku düzenini bozuyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 0, chaos: -7 },
      economic: { peace: -2, economy: 14, chaos: 6 },
      chaotic: { peace: -8, economy: -5, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Yanardağ enerjisi kontrollü paylaşıma açıldı; madencilere ada halkına ücretsiz kablosuz internet şartı kondu.',
      ],
      rejected: [
        'Karar çıkmadı; ekran kartı fanları adada yapay fırtına çıkardı.',
      ],
    },
  },
  {
    id: 'crisis-12',
    code: 'KK-KRZ-012',
    title: 'Büyük Bir Ülke Yanlışlıkla Ulusal Marşını Techno Remix Yaptı',
    briefing:
      'Devlet töreninde DJ’in yanlış USB’yi takmasıyla başlayan remix halk tarafından çok sevildi; ancak komşu ülkeler "bass sesi sınır duvarımızı titretiyor" şikayetinde bulundu.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 2, chaos: -5 },
      economic: { peace: 2, economy: 9, chaos: 2 },
      chaotic: { peace: -5, economy: -2, chaos: 12 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, resmi törenlerde maksimum 118 BPM sınırı getiren Kültür Uyum Paktı’nı onayladı.',
      ],
      rejected: [
        'Sınırda ses savaşı başladı; diğer ülkeler karşılık olarak kendi marşlarını dubstep’e çevirdi.',
      ],
    },
  },
  {
    id: 'crisis-13',
    code: 'KK-KRZ-013',
    title: 'Okyanusun Ortasında Plastikten Yeni Bir Kıta Vergi Cenneti Oldu',
    briefing:
      'Büyük Okyanus’taki dev atık adası kendi anayasasını yazıp şirketlere sıfır kurumlar vergisi sundu. Dev teknoloji firmaları merkezlerini sal üstüne taşıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: -3, chaos: -6 },
      economic: { peace: -3, economy: 13, chaos: 5 },
      chaotic: { peace: -9, economy: -5, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Plastik Ada uluslararası geri dönüşüm fonuna devredildi; CEO’lar kürek çekerek geri döndü.',
      ],
      rejected: [
        'Ada tanınmasa da şirketler oraya taşındı; vergi müfettişleri deniz tutmasından yanaşamıyor.',
      ],
    },
  },
  {
    id: 'crisis-14',
    code: 'KK-KRZ-014',
    title: 'Bir Müzedeki Dinozor İskeleti Gece Gezintisine Çıktı',
    briefing:
      'Güvenlik kameraları T-Rex iskeletinin müze kafeteryasından kruvasan alıp geri yerine yattığını kaydetti. Turistler bilet fiyatlarının 10 katına çıkmasını talep ediyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 6, economy: 4, chaos: -5 },
      economic: { peace: 1, economy: 11, chaos: 3 },
      chaotic: { peace: -6, economy: -3, chaos: 13 },
    },
    bulletinTemplates: {
      passed: [
        'Müzelere gece kruvasan bütçesi ayrıldı; T-Rex barışçıl biçimde vitrinine döndü.',
      ],
      rejected: [
        'Bütçe reddedildi; dinozor bu gece metro istasyonunda görüldü.',
      ],
    },
  },
  {
    id: 'crisis-15',
    code: 'KK-KRZ-015',
    title: 'Dünya Çapında Tüm Trafik Lambaları Sadece Sarı Yanıyor',
    briefing:
      'Küresel akıllı şehir yazılımı güncellemesi sonrası tüm ışıklar sonsuz sarıda takılı kaldı. Sürücüler göz temasıyla anlaşmaya çalışıyor, korna tüketimi %400 arttı.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: 1, chaos: -8 },
      economic: { peace: 0, economy: 10, chaos: 3 },
      chaotic: { peace: -8, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Uluslararası "Önce Sen Geç" nezaket protokolü yürürlüğe girdi; trafik şaşırtıcı biçimde hızlandı.',
      ],
      rejected: [
        'Kaos büyüdü; kavşaklarda taş-kağıt-makas ile geçiş hakkı belirleniyor.',
      ],
    },
  },
  {
    id: 'crisis-16',
    code: 'KK-KRZ-016',
    title: 'Meridyen Kanalı’na Dev Bir Şişme Ördek Sıkıştı',
    briefing:
      'Dünya ticaretinin %12’si, 90 metrelik sarı bir reklam ördeğinin kanalı tıkaması nedeniyle durdu. Ördeği söndürmek isteyenlere çevre örgütleri dava açıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 6, economy: 3, chaos: -5 },
      economic: { peace: -1, economy: 15, chaos: 4 },
      chaotic: { peace: -7, economy: -8, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Ördek römorkörlerle yüzdürülüp turistik anıt yapıldı; konteyner gemileri tekrar akıyor.',
      ],
      rejected: [
        'Kanal kapalı kaldı; dünya genelinde kargo kutuları iki hafta gecikmeli geliyor.',
      ],
    },
  },
  {
    id: 'crisis-17',
    code: 'KK-KRZ-017',
    title: 'Alpinya Dağları’ndeki Gizli Peynir Rezervi Buharlaştı',
    briefing:
      'Stratejik fondü stoklarının erimesiyle kıta borsaları paniğe kapıldı. Komşu ülkeler gizli peynir kaçakçılığı iddiasıyla sınır kontrollerini sıkılaştırdı.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 2, chaos: -5 },
      economic: { peace: 0, economy: 12, chaos: 3 },
      chaotic: { peace: -6, economy: -5, chaos: 13 },
    },
    bulletinTemplates: {
      passed: [
        'Acil Süt Ürünleri Dayanışma Fonu kuruldu; kıtada fondü barışı sağlandı.',
      ],
      rejected: [
        'Anlaşma çıkmadı; sınır kapılarında tost makinesi aramaları başlatıldı.',
      ],
    },
  },
  {
    id: 'crisis-18',
    code: 'KK-KRZ-018',
    title: 'Uzaylılar İlk Teması Kurdu Ama Sadece Müşteri Hizmetleri İstiyor',
    briefing:
      'Yörüngeye park eden ana gemi, 1977’de gönderilen Altın Uzay Plağı’nın "garanti süresi doldu, yenisini gönderin" diyerek çağrı merkezi numarası talep ediyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 0, chaos: -6 },
      economic: { peace: 0, economy: 11, chaos: 4 },
      chaotic: { peace: -9, economy: -4, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Uzaylılara 45 dakika bekleme müziği dinletildikten sonra yeni plak kargolandı; kriz tatlıya bağlandı.',
      ],
      rejected: [
        'Çağrı bağlanamadı; uzay gemisi Dünya’ya 1 yıldızlı yorum bırakıp ayrıldı.',
      ],
    },
  },
  {
    id: 'crisis-19',
    code: 'KK-KRZ-019',
    title: 'Dünyadaki Tüm Kalemler Sadece Kırmızı Yazmaya Başladı',
    briefing:
      'Küresel mürekkep tedarik zincirindeki hata yüzünden resmi belgeler dahil her şey kırmızı yazıyor. Bürokratlar her imzayı uyarı notu sanıp panik atak geçiriyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 2, chaos: -6 },
      economic: { peace: 0, economy: 10, chaos: 2 },
      chaotic: { peace: -5, economy: -4, chaos: 12 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, kırmızı mürekkebi geçici olarak "samimi ve resmi" kabul eden genelgeyi yayınladı.',
      ],
      rejected: [
        'Bürokrasi kilitlendi; devlet daireleri kurşun kalem ve silgiyle sözleşme imzalıyor.',
      ],
    },
  },
  {
    id: 'crisis-20',
    code: 'KK-KRZ-020',
    title: 'Güneş Tutulması Sırasında Bir Ülke Yanlışlıkla Kendi Saatini 2099’a Aldı',
    briefing:
      'Ulusal dijital altyapı tarih hatası nedeniyle bir ülkenin tüm faturaları, emeklilikleri ve vize süreleri 73 yıl ileri fırladı. Vatandaşlar kendilerini gelecekte sanıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 1, chaos: -6 },
      economic: { peace: 0, economy: 11, chaos: 3 },
      chaotic: { peace: -7, economy: -5, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Uluslararası Takvim Düzeltme Komisyonu 73 yıllık borçları tek tuşla sildi.',
      ],
      rejected: [
        'Tarih geri alınamadı; ülke vatandaşları uçan araba gelmediği için sokağa döküldü.',
      ],
    },
  },
  // SÜRPRİZ ZİRVE KRİZLERİ (Uzun Mod 4. Tur)
  {
    id: 'summit-01',
    code: 'KK-ZRV-101',
    title: 'BÜYÜK ZİRVE: Ay Üssü Elektrik Faturasını Kim Ödeyecek?',
    briefing:
      'Ortak Ay üssünün yıllık faturası Dünya ekonomisinin %8’ine ulaştı. Tüm büyük güçler sayacı birbirinin üstüne yazmaya çalışıyor; ödeme yapılmazsa Ay’ın ışıkları kesilecek.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 14, economy: -4, chaos: -10 },
      economic: { peace: -2, economy: 18, chaos: 6 },
      chaotic: { peace: -14, economy: -10, chaos: 20 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Ay faturası eşit bölüşüldü, üs çatısına kaçak güneş paneli döşendi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Ay üssünün şalteri indi; Dünya geceleri sadece el feneriyle aydınlanıyor.',
      ],
    },
  },
  {
    id: 'summit-02',
    code: 'KK-ZRV-102',
    title: 'BÜYÜK ZİRVE: Küresel İnternet Kablosunu Bir Balina Çiğnedi',
    briefing:
      'Kıtalararası ana fiber optik hat dev bir mavi balinanın dişine takıldı. Sosyal medya tamamen çöktü; insanlar yüz yüze konuşmak zorunda kalınca diplomatik kriz patladı.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 14, economy: 2, chaos: -12 },
      economic: { peace: 0, economy: 18, chaos: 6 },
      chaotic: { peace: -14, economy: -10, chaos: 22 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Balinaya alternatif çiğneme oyuncağı verildi, küresel internet kurtarıldı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: İnternet yok; ülkeler birbirine mektup güverciniyle nota yolluyor.',
      ],
    },
  },
  {
    id: 'summit-03',
    code: 'KK-ZRV-103',
    title: 'BÜYÜK ZİRVE: Dünya Rezerv Bankası Şifresini Unuttu',
    briefing:
      'Küresel altın ve likidite kasasının 32 haneli şifresi son güvenlik güncellemesinden sonra kayboldu. Yanlış deneme hakkı son 2’ye düştü; herkes birbirini suçluyor.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 12, economy: 4, chaos: -10 },
      economic: { peace: 0, economy: 20, chaos: 5 },
      chaotic: { peace: -14, economy: -14, chaos: 22 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Şifre "123456_KONSEY" çıktı; dünya ekonomisi derin bir nefes aldı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Kasa kendini kilitledi; küresel ticaret takas ve patates usulüne döndü.',
      ],
    },
  },
  {
    id: 'summit-04',
    code: 'KK-ZRV-104',
    title: 'BÜYÜK ZİRVE: Ekvator Çizgisi 300 Kilometre Kuzeye Kaydı',
    briefing:
      'Tektonik bir şaka sonucu Ekvator çizgisi yer değiştirdi. Tropikal meyve ihracatçıları ve kış turizmi ülkeleri yeni enlemleri paylaşmak için acil zirve topladı.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 15, economy: 2, chaos: -11 },
      economic: { peace: -2, economy: 17, chaos: 6 },
      chaotic: { peace: -15, economy: -8, chaos: 20 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Yeni harita uzlaşıyla çizildi; tüm ülkelere eşit miktarda güneşli hafta sonu verildi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Haritalar yırtıldı; gemiler artık sadece pusulaya değil içgüdülerine göre gidiyor.',
      ],
    },
  },
  {
    id: 'summit-05',
    code: 'KK-ZRV-105',
    title: 'BÜYÜK ZİRVE: Konsey Binasının Altında Antik Bir Zaman Makinesi Bulundu',
    briefing:
      'Genel Kurul salonunun bodrumundaki tesisat tamirinde çalışan bir zaman makinesi ortaya çıktı. Her delege kendi ülkesinin geçmişteki bir utancını silmek için sıraya girdi.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 13, economy: 2, chaos: -12 },
      economic: { peace: 0, economy: 16, chaos: 6 },
      chaotic: { peace: -15, economy: -10, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Zaman makinesi mühürlendi; yalnızca kahve soğuduğunda 2 dakika geri sarılmasına izin verildi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Birisi yanlışlıkla düğmeye bastı; geçen haftaki oylama tekrar yaşanıyor.',
      ],
    },
  },
  // CİDDİ DİPLOMATİK KRİZLER (12 Normal + 4 Zirve)
  {
    id: 'serious-01',
    code: 'KK-CDK-001',
    title: 'Stratejik Deniz Boğazında Ticari Abluka ve Mayın Şüphesi',
    briefing:
      'Küresel deniz ticaretinin %18’inin geçtiği boğazda kimliği belirsiz insansız deniz araçları tespit edildi. Kıyı devletleri geçişleri durdurdu; sigorta primleri bir gecede dört katına çıktı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 4, chaos: -8 },
      economic: { peace: 0, economy: 12, chaos: 3 },
      chaotic: { peace: -10, economy: -8, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Genel Kurul çok uluslu mayın tarama ve tarafsız refakat koridoru protokolünü onayladı; ticaret gemileri yeniden geçişe başladı.',
        'Boğazda seyrüsefer güvenliği için ortak deniz gözlem misyonu kuruldu; navlun piyasaları dengelendi.',
      ],
      rejected: [
        'Boğaz için ortak güvenlik kararı çıkmayınca armatörler rotalarını uzattı; küresel tedarik zincirinde ciddi gecikmeler başladı.',
      ],
    },
  },
  {
    id: 'serious-02',
    code: 'KK-CDK-002',
    title: 'Nadir Toprak Elementleri ve Yarı İletken İhracatına Ani Ambargo',
    briefing:
      'Başlıca üretici blok, ulusal güvenlik gerekçesiyle gelişmiş çip ve nadir toprak ihracatını süresiz askıya aldı. Teknoloji ve savunma sanayileri acil hammadde kriziyle karşı karşıya.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: 4, chaos: -6 },
      economic: { peace: -2, economy: 14, chaos: 4 },
      chaotic: { peace: -9, economy: -9, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, kritik minerallerde şeffaf kota ve karşılıklı ticaret güvencesi anlaşmasını kabul etti.',
      ],
      rejected: [
        'Ambargo krizi çözülemedi; ülkeler misilleme tarifeleri açıklarken yarı iletken üretimi durma noktasına geldi.',
      ],
    },
  },
  {
    id: 'serious-03',
    code: 'KK-CDK-003',
    title: 'Sınır Aşan Nehir Havzasında Baraj Gerilimi',
    briefing:
      'Yukarı havza ülkesinin kuraklık gerekçesiyle dev baraj kapaklarını kapatması, aşağı havzadaki üç ülkenin tarım ve içme suyu rezervlerini kritik eşiğin altına düşürdü.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 11, economy: 2, chaos: -7 },
      economic: { peace: 0, economy: 10, chaos: 3 },
      chaotic: { peace: -11, economy: -5, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Havza ülkeleri mevsimsel debi paylaşımı ve ortak kuraklık fonu üzerinde uzlaştı; su akışı yeniden sağlandı.',
      ],
      rejected: [
        'Su paylaşımı anlaşması reddedildi; sınır hattında askeri hareketlilik ve gıda kıtlığı alarmı verildi.',
      ],
    },
  },
  {
    id: 'serious-04',
    code: 'KK-CDK-004',
    title: 'Küresel Bankalararası Takas Sistemine Eşzamanlı Siber Saldırı',
    briefing:
      'Uluslararası ödeme ağlarının çekirdek sunucularına yönelik koordineli bir siber saldırı, sınır ötesi para transferlerini 14 saattir kilitledi. Merkez bankaları acil likidite toplantısı istiyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 5, chaos: -8 },
      economic: { peace: 0, economy: 13, chaos: 2 },
      chaotic: { peace: -10, economy: -10, chaos: 16 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, acil siber müdahale birimi ve yedek takas protokolünü yürürlüğe koydu; finansal sistemler normale döndü.',
      ],
      rejected: [
        'Ortak siber güvenlik kararı alınamayınca borsalar işlemleri durdurdu; ülkeler birbirini saldırıyı örtbas etmekle suçladı.',
      ],
    },
  },
  {
    id: 'serious-05',
    code: 'KK-CDK-005',
    title: 'Kutup Deniz Yollarında Egemenlik ve Buzkıran Çatışması',
    briefing:
      'Erimeyle açılan kuzey deniz rotasında iki rakip filo aynı boğaz üzerinde egemenlik ilan etti. Ticari konvoyların geçişine izin verilmiyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 2, chaos: -7 },
      economic: { peace: -1, economy: 11, chaos: 4 },
      chaotic: { peace: -10, economy: -5, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Kutup Deniz Yolu Statüsü imzalandı; rota askerden arındırılarak uluslararası ticaret geçişine açıldı.',
      ],
      rejected: [
        'Egemenlik krizi derinleşti; kutup sularında karşılıklı deniz tatbikatları başlatıldı.',
      ],
    },
  },
  {
    id: 'serious-06',
    code: 'KK-CDK-006',
    title: 'Alçak Dünya Yörüngesinde Uydu Çarpışması ve Enkaz Bulutu',
    briefing:
      'İki askeri keşif uydusunun çarpışması sonucu yörüngede hızla yayılan bir enkaz kuşağı oluştu. İletişim, navigasyon ve meteoroloji uyduları zincirleme risk altında.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 2, chaos: -8 },
      economic: { peace: 0, economy: 11, chaos: 3 },
      chaotic: { peace: -9, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, zorunlu yörünge enkaz temizleme fonunu ve uydu trafik paylaşım sistemini onayladı.',
      ],
      rejected: [
        'Uzlaşma sağlanamadı; yörüngedeki yeni çarpışmalar nedeniyle kıtalararası GPS ve uydu haberleşmesi kesintiye uğradı.',
      ],
    },
  },
  {
    id: 'serious-07',
    code: 'KK-CDK-007',
    title: 'Bölgesel Çatışma Sonrası Sınır Kapılarında İnsani Göç Dalgası',
    briefing:
      'Komşu bölgede çöken ateşkesin ardından 1,2 milyon sivil sınır hatlarına yığıldı. Ev sahibi ülkeler tek taraflı sınır kapatma tehdidinde bulunuyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 11, economy: -2, chaos: -8 },
      economic: { peace: 2, economy: 9, chaos: 2 },
      chaotic: { peace: -11, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Acil İnsani Koridor ve Adil Yük Paylaşımı Paketi kabul edildi; sınır bölgelerine tıbbi ve gıda yardımı ulaştırıldı.',
      ],
      rejected: [
        'Ortak insani plan reddedildi; sınır kapıları tamamen kapatılırken insani kriz derinleşti.',
      ],
    },
  },
  {
    id: 'serious-08',
    code: 'KK-CDK-008',
    title: 'Otonom Silah Sistemleri Denetim Antlaşması Tıkandı',
    briefing:
      'Sınır hattında insan onayı olmadan hedef seçebilen otonom dronların konuşlandırılması üzerine komşu devletler acil moratoryum talep etti.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 0, chaos: -8 },
      economic: { peace: -2, economy: 10, chaos: 4 },
      chaotic: { peace: -12, economy: -4, chaos: 16 },
    },
    bulletinTemplates: {
      passed: [
        'Genel Kurul, ölümcül otonom sistemlerde "zorunlu insan denetimi" bağlayıcı protokolünü kabul etti.',
      ],
      rejected: [
        'Denetim antlaşması reddedildi; savunma bütçeleri hızla yükselirken otonom silah yarışı resmen başladı.',
      ],
    },
  },
  {
    id: 'serious-09',
    code: 'KK-CDK-009',
    title: 'Küresel Tahıl ve Gübre İhracatında Koordineli Kısıtlama',
    briefing:
      'Büyük tarım ihracatçıları iç piyasa fiyatlarını korumak için tahıl ve gübre sevkiyatına kota getirdi. İthalatçı ülkelerde temel gıda enflasyonu kritik seviyeye fırladı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: 4, chaos: -7 },
      economic: { peace: 0, economy: 13, chaos: 3 },
      chaotic: { peace: -9, economy: -8, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Küresel Gıda Koridoru Anlaşması imzalandı; stratejik tahıl ve gübre sevkiyatları kısıtlamalardan muaf tutuldu.',
      ],
      rejected: [
        'Gıda koridoru kurulamadı; temel gıda fiyatları rekor kırarken birçok başkentte protestolar başladı.',
      ],
    },
  },
  {
    id: 'serious-10',
    code: 'KK-CDK-010',
    title: 'Denizaltı Enerji Boru Hattında Sabotaj ve Kış Tedarik Krizi',
    briefing:
      'Kış ortasında kıtalararası ana doğalgaz ve veri hattında eşzamanlı patlamalar meydana geldi. Enerji fiyatları %60 sıçradı; taraflar sabotajdan birbirini sorumlu tutuyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 3, chaos: -7 },
      economic: { peace: -1, economy: 13, chaos: 4 },
      chaotic: { peace: -11, economy: -9, chaos: 16 },
    },
    bulletinTemplates: {
      passed: [
        'Bağımsız Uluslararası Soruşturma Heyeti ve Acil Enerji Dayanışma Havuzu oybirliğiyle devreye alındı.',
      ],
      rejected: [
        'Soruşturma önergesi reddedildi; enerji kesintileri sanayi üretimini vururken diplomatik ilişkiler askıya alındı.',
      ],
    },
  },
  {
    id: 'serious-11',
    code: 'KK-CDK-011',
    title: 'Salgın Tehdidine Karşı Aşı ve İlaç Patentlerinin Askıya Alınması',
    briefing:
      'Yeni bir solunum yolu virüsü üç kıtada hızla yayılıyor. Gelişmekte olan ülkeler acil ilaç üretimi için patentlerin geçici olarak askıya alınmasını istiyor; üretici ülkeler fikri mülkiyette direniyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 1, chaos: -8 },
      economic: { peace: -2, economy: 12, chaos: 3 },
      chaotic: { peace: -9, economy: -7, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, tazminatlı acil lisans ve ortak üretim merkezleri kurulmasını onayladı; ilaç sevkiyatı hızlandı.',
      ],
      rejected: [
        'Patent uzlaşısı sağlanamadı; salgın kontrol altına alınamayınca ülkeler sınır ötesi uçuşları durdurdu.',
      ],
    },
  },
  {
    id: 'serious-12',
    code: 'KK-CDK-012',
    title: 'Gelişmekte Olan Ülkelerde Eşzamanlı Dış Borç Temerrüdü',
    briefing:
      'Artan küresel faizler nedeniyle beş orta ölçekli ekonomi aynı hafta içinde dış borç ödemelerini durdurdu. Uluslararası bankacılık sisteminde bulaşma riski büyüyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 7, economy: 5, chaos: -6 },
      economic: { peace: 0, economy: 14, chaos: 3 },
      chaotic: { peace: -8, economy: -10, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, ortak borç yapılandırma çerçevesi ve acil istikrar kredi hattını kabul ederek piyasalara güven verdi.',
      ],
      rejected: [
        'Yapılandırma paketi reddedildi; kredi derecelendirme şokları küresel durgunluk endişesini tetikledi.',
      ],
    },
  },
  // CİDDİ ZİRVE KRİZLERİ (Uzun Mod 4. Tur)
  {
    id: 'serious-summit-01',
    code: 'KK-CZV-101',
    title: 'BÜYÜK ZİRVE: Bağlayıcı Karbon Yaptırımları ve İklim Tazminatı',
    briefing:
      'Bilim kurulu kritik sıcaklık eşiğinin aşılmak üzere olduğunu raporladı. Sanayileşmiş blok ağır karbon sınır vergisi isterken, gelişmekte olan ülkeler yıllık 500 milyar dolarlık yeşil dönüşüm tazminatı şartı koşuyor.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 14, economy: -2, chaos: -12 },
      economic: { peace: 0, economy: 18, chaos: 5 },
      chaotic: { peace: -14, economy: -10, chaos: 20 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Kademeli Karbon Vergisi ve Küresel Yeşil Geçiş Fonu imzalandı; tarihi iklim uzlaşısı sağlandı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Taraflar masadan kalktı; tek taraflı ticaret savaşları ve iklim göçü riski tırmandı.',
      ],
    },
  },
  {
    id: 'serious-summit-02',
    code: 'KK-CZV-102',
    title: 'BÜYÜK ZİRVE: Nükleer Denetim Antlaşmasının Çöküşü',
    briefing:
      'Büyük güçler arasındaki son stratejik silah azaltma ve denetim antlaşması gece yarısı sona eriyor. Karşılıklı denetçiler geri çekilirse yeni bir nükleer silahlanma yarışı başlayacak.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 16, economy: 2, chaos: -14 },
      economic: { peace: 2, economy: 14, chaos: 4 },
      chaotic: { peace: -16, economy: -8, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Stratejik Denetim Rejimi 10 yıl uzatıldı; sıcak hat ve bağımsız gözlem mekanizması korundu.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Denetim rejimi tamamen dağıldı; dünyanın dört bir yanında stratejik alarm seviyesi yükseltildi.',
      ],
    },
  },
  {
    id: 'serious-summit-03',
    code: 'KK-CZV-103',
    title: 'BÜYÜK ZİRVE: Küresel Rezerv Para Biriminin Parçalanması',
    briefing:
      'Ticaret blokları arasındaki yaptırım savaşları sonucunda küresel rezerv sistemi iki rakip ödeme ağına bölünme aşamasına geldi. Enerji ve emtia ticareti kilitlenmek üzere.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 12, economy: 6, chaos: -11 },
      economic: { peace: 0, economy: 20, chaos: 4 },
      chaotic: { peace: -14, economy: -14, chaos: 22 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Tarafsız Çoklu Rezerv Sepeti ve Uluslararası Takas Köprüsü üzerinde anlaşma sağlandı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Finansal bloklaşma kesinleşti; döviz kurlarında sert dalgalanmalar ve ticari daralma başladı.',
      ],
    },
  },
  {
    id: 'serious-summit-04',
    code: 'KK-CZV-104',
    title: 'BÜYÜK ZİRVE: Uluslararası Açık Deniz Madenciliği Moratoryumu',
    briefing:
      'Batarya metalleri için açık deniz tabanındaki dev maden sahalarına aynı anda üç konsorsiyum sondaj gemisi gönderdi. Deniz ekosistemi ile sanayi arz güvenliği arasındaki çatışma zirveye taşındı.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 14, economy: 2, chaos: -11 },
      economic: { peace: -2, economy: 18, chaos: 6 },
      chaotic: { peace: -14, economy: -10, chaos: 20 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Sıkı çevresel etki denetimi ve gelir paylaşımı şartıyla kontrollü açık deniz madencilik rejimi kuruldu.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Kuralsız deniz tabanı yarışı başladı; açık denizlerde gemiler arası sürtüşmeler yaşanıyor.',
      ],
    },
  },
  // =========================================================================
  // BASİT KRİZLER (SIMPLE) — KOMİK MOD (8 Normal + 2 Zirve)
  // =========================================================================
  {
    id: 'simple-funny-01',
    code: 'KK-BSK-001',
    title: 'Konsey Kafeteryasında Porselen Bardaklar Kayboldu',
    briefing:
      'Sabah oturumu öncesi tüm delegelerin favori kupaları gizemli şekilde ortadan kayboldu. Heyetler karton bardakla çay içmeyi diplomatik hakaret sayıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 1, chaos: -4 },
      economic: { peace: 0, economy: 6, chaos: 1 },
      chaotic: { peace: -4, economy: -2, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey ortak kupa zimmet defteri açtı; çay servisi normale döndü.',
      ],
      rejected: [
        'Kupa krizi çözülmedi; delegeler kendi termoslarını kilitlemeye başladı.',
      ],
    },
  },
  {
    id: 'simple-funny-02',
    code: 'KK-BSK-002',
    title: 'Simultane Tercüme Kabininde Yanlışlıkla Şiir Okundu',
    briefing:
      'Tercüman kulaklıklarına teknik arıza nedeniyle iki saat boyunca romantik şiirler verildi. İki ülke farkında olmadan ticaret anlaşması yerine aşk mektubu onayladı.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 0, chaos: -3 },
      economic: { peace: 1, economy: 5, chaos: 1 },
      chaotic: { peace: -3, economy: -2, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Genel Kurul şiirli tutanakları geçerli sayıp üstüne birer çay ısmarladı.',
      ],
      rejected: [
        'Kayıtlar silindi; tercümanlara kafiye yasağı getirildi.',
      ],
    },
  },
  {
    id: 'simple-funny-03',
    code: 'KK-BSK-003',
    title: 'Büyükelçilik Otoparkında Protokol Aracı Park Tartışması',
    briefing:
      'Üç büyükelçinin makam aracı aynı gölge park yerini kapmak için sabah 05.30’da korna düellosuna tutuştu. Mahalle sakinleri uyuyamıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 1, chaos: -4 },
      economic: { peace: 0, economy: 6, chaos: 2 },
      chaotic: { peace: -4, economy: -1, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Gölge park yeri haftalık kura sistemine bağlandı; korna sessizliği sağlandı.',
      ],
      rejected: [
        'Uzlaşma çıkmayınca diplomatlar sabahları bisikletle gelmeye karar verdi.',
      ],
    },
  },
  {
    id: 'simple-funny-04',
    code: 'KK-BSK-004',
    title: 'Resmi Ziyafette Börek Tepsisi Sırası Karıştı',
    briefing:
      'Protokol sırasına göre en kıdemli elçiye uzatılması gereken ıspanaklı börek tepsisi yanlışlıkla stajyer masasına gitti. Kıdemli heyetler nota verdi.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 2, chaos: -3 },
      economic: { peace: 1, economy: 5, chaos: 1 },
      chaotic: { peace: -3, economy: -2, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Fırından ikinci tepsi çıkarılınca diplomatik gerginlik tereyağlı biçimde eridi.',
      ],
      rejected: [
        'Börek krizi çözülemedi; stajyerler ekstra güvenlik eşliğinde salondan çıkarıldı.',
      ],
    },
  },
  {
    id: 'simple-funny-05',
    code: 'KK-BSK-005',
    title: 'Konsey Yazıcısı Sadece Comic Sans Fontuyla Çıktı Veriyor',
    briefing:
      'Genel Sekreterlik yazıcısının sürücüsü güncellenince tüm resmi yaptırım ve anlaşma metinleri Comic Sans ile basılmaya başladı. Kimse belgeleri ciddiye alamıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 4, economy: 1, chaos: -3 },
      economic: { peace: 0, economy: 6, chaos: 2 },
      chaotic: { peace: -4, economy: -2, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Yazıcı fabrika ayarlarına döndürüldü; Comic Sans ile basılan maddeler hatıra olarak saklandı.',
      ],
      rejected: [
        'Karar çıkmayınca delegeler önergeleri el yazısıyla kürsüye sundu.',
      ],
    },
  },
  {
    id: 'simple-funny-06',
    code: 'KK-BSK-006',
    title: 'Sınır Kapısındaki Papağan Gelen Gidene Vize Soruyor',
    briefing:
      'Gümrük memurlarının beslediği papağan "Pasaport lütfen, çanta aç!" demeyi ezberledi ve turistleri rastgele geri çeviriyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 2, chaos: -4 },
      economic: { peace: 0, economy: 6, chaos: 2 },
      chaotic: { peace: -4, economy: -3, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Papağana fahri gümrük danışmanı rozeti takılıp kafesi bekleme salonuna alındı.',
      ],
      rejected: [
        'Papağan görevde kaldı; turistler çekirdek rüşvetiyle sınırı geçiyor.',
      ],
    },
  },
  {
    id: 'simple-funny-07',
    code: 'KK-BSK-007',
    title: 'Genel Kurul Kliması 16 Derecede Kilitlendi',
    briefing:
      'Klima kumandasının pili akınca salon buzhaneye döndü. Delegeler atkı ve battaniyeyle söz hakkı istiyor; tartışmalar titreyerek yapılıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 1, chaos: -3 },
      economic: { peace: 1, economy: 5, chaos: 1 },
      chaotic: { peace: -3, economy: -2, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Teknik ekip kumandayı çözdü; salona sıcak ıhlamur servisi yapıldı.',
      ],
      rejected: [
        'Klima kapatılamadı; oylamalar eldivenle yapıldığı için parmak sayımı karıştı.',
      ],
    },
  },
  {
    id: 'simple-funny-08',
    code: 'KK-BSK-008',
    title: 'Protokol Fotoğrafında Bir Ülke Bayrağı Ters Asıldı',
    briefing:
      'Yıllık Konsey hatıra fotoğrafında küçük bir adanın bayrağı baş aşağı asıldı. Ada heyeti fotoğrafın yeniden çekilmesini veya Photoshop ile düzeltilmesini talep ediyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 0, chaos: -4 },
      economic: { peace: 0, economy: 5, chaos: 1 },
      chaotic: { peace: -4, economy: -1, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Bayrak düzeltildi ve herkesin gözünün açık çıktığı ikinci fotoğraf çekildi.',
      ],
      rejected: [
        'Fotoğraf yenilenmedi; ada delegesi bir sonraki oturuma amuda kalkarak katıldı.',
      ],
    },
  },
  {
    id: 'simple-funny-summit-01',
    code: 'KK-BSZ-101',
    title: 'MİNİ ZİRVE: Konsey Asansörünün Müziği Değiştirilsin mi?',
    briefing:
      'Genel Kurul binasındaki ana asansörde 12 yıldır aynı melodi çalıyor. Delegeler ikiye bölündü: caz isteyenler ve lo-fi beat savunucuları masaya oturdu.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 8, economy: 1, chaos: -6 },
      economic: { peace: 0, economy: 8, chaos: 2 },
      chaotic: { peace: -6, economy: -3, chaos: 9 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Haftanın tek günleri caz, çift günleri sessizlik ilan edildi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Delegeler müziği duymamak için 7 kat merdiven çıkmaya başladı.',
      ],
    },
  },
  {
    id: 'simple-funny-summit-02',
    code: 'KK-BSZ-102',
    title: 'MİNİ ZİRVE: Resmi Tutanaklarda Emoji Kullanımı Serbest Olsun mu?',
    briefing:
      'Genç diplomatlar uzun hukuki ifadeler yerine onaylanan maddelerin yanına başparmak emojisi konmasını önerdi. Kıdemli büyükelçiler gözlüğünü düşürdü.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 7, economy: 2, chaos: -5 },
      economic: { peace: 0, economy: 8, chaos: 3 },
      chaotic: { peace: -6, economy: -4, chaos: 9 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Yalnızca dipnotlarda onay işareti kullanımına izin verildi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Önerge reddedildi; protesto olarak tüm mikrofonlara gülen yüz çıkartması yapıştırıldı.',
      ],
    },
  },
  // =========================================================================
  // BASİT KRİZLER (SIMPLE) — CİDDİ MOD (8 Normal + 2 Zirve)
  // =========================================================================
  {
    id: 'simple-serious-01',
    code: 'KK-BSC-001',
    title: 'İki Komşu Ülke Arasında Gümrük Mesai Saatleri Uyuşmazlığı',
    briefing:
      'Ortak kara sınır kapısının gece vardiyası tek taraflı kapatılınca taze sebze ve ilaç taşıyan tırlar sınırda 14 saat beklemeye başladı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 4, chaos: -4 },
      economic: { peace: 1, economy: 7, chaos: 1 },
      chaotic: { peace: -5, economy: -4, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Ortak 24 saat gümrük nöbet çizelgesi onaylandı; sınır kuyruğu eridi.',
      ],
      rejected: [
        'Vardiya anlaşması çıkmadı; lojistik firmaları alternatif geçiş arıyor.',
      ],
    },
  },
  {
    id: 'simple-serious-02',
    code: 'KK-BSC-002',
    title: 'Bölgesel Balıkçılık Kotasında Mevsimsel Sınır İhlali',
    briefing:
      'Körfezdeki balıkçı teknelerinin avlanma derinliği konusunda iki kıyı ülkesinin sahil güvenlik birimleri arasında resmi nota teatisi yaşandı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 2, chaos: -4 },
      economic: { peace: 0, economy: 6, chaos: 2 },
      chaotic: { peace: -5, economy: -3, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Ortak avlanma takvimi ve uydu takip şamandıraları devreye alındı.',
      ],
      rejected: [
        'Kota uzlaşısı sağlanamadı; bölgede deniz devriyesi sayısı artırıldı.',
      ],
    },
  },
  {
    id: 'simple-serious-03',
    code: 'KK-BSC-003',
    title: 'Uluslararası Öğrenci ve Akademisyen Vizesi Randevu Krizi',
    briefing:
      'Konsolosluk randevu sistemindeki gecikmeler nedeniyle yüzlerce değişim öğrencisi ve araştırmacı dönem başlangıcına yetişememe riskiyle karşı karşıya.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 3, chaos: -4 },
      economic: { peace: 1, economy: 6, chaos: 1 },
      chaotic: { peace: -4, economy: -3, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Akademik hızlı geçiş vize koridoru açıldı; üniversiteler döneme tam kadro başladı.',
      ],
      rejected: [
        'Randevu kotası genişletilemedi; birçok ortak araştırma programı ertelendi.',
      ],
    },
  },
  {
    id: 'simple-serious-04',
    code: 'KK-BSC-004',
    title: 'Sınır Ötesi Demiryolu Sinyalizasyon Standardı Uyuşmazlığı',
    briefing:
      'Yeni açılan hızlı tren hattında iki ülkenin fren ve sinyal yazılımları uyuşmadığı için yolcular sınır istasyonunda aktarma yapmak zorunda kalıyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 4, chaos: -4 },
      economic: { peace: 1, economy: 7, chaos: 1 },
      chaotic: { peace: -4, economy: -4, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Ortak teknik adaptör protokolü kabul edildi; kesintisiz seferler başladı.',
      ],
      rejected: [
        'Standart uyumu sağlanamadı; sınır istasyonunda aktarma çilesi sürüyor.',
      ],
    },
  },
  {
    id: 'simple-serious-05',
    code: 'KK-BSC-005',
    title: 'Kültürel Miras Eserinin Geçici Sergi İadesinde Gecikme',
    briefing:
      'Altı aylık sergi için ödünç verilen antik bronz heykelin sigorta ve nakliye prosedürleri uzayınca iki kültür bakanlığı arasında resmi tartışma çıktı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 1, chaos: -4 },
      economic: { peace: 0, economy: 5, chaos: 1 },
      chaotic: { peace: -5, economy: -2, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Diplomatik kurye eşliğinde iade takvimi kesinleşti; ortak sergi anlaşması yenilendi.',
      ],
      rejected: [
        'İade tarihi netleşmedi; iki ülke müze iş birliklerini geçici olarak askıya aldı.',
      ],
    },
  },
  {
    id: 'simple-serious-06',
    code: 'KK-BSC-006',
    title: 'Sınır Köylerinde Radyo ve Mobil Baz İstasyonu Frekans Karışması',
    briefing:
      'Sınıra yakın kurulan yeni verici kuleleri, komşu ilçelerdeki acil çağrı ve yerel radyo yayınlarında parazite yol açıyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 2, chaos: -4 },
      economic: { peace: 0, economy: 6, chaos: 1 },
      chaotic: { peace: -4, economy: -3, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Ortak frekans tahsis haritası güncellendi; sınır hattındaki parazit giderildi.',
      ],
      rejected: [
        'Frekans uzlaşısı çıkmadı; acil iletişim kanallarında kesintiler devam ediyor.',
      ],
    },
  },
  {
    id: 'simple-serious-07',
    code: 'KK-BSC-007',
    title: 'Komşu Ülkeler Arasında Karayolu Geçiş Ücreti Artışı',
    briefing:
      'Transit geçiş ücretlerine yapılan ani %35 zam, bölgesel nakliye birliklerinin sınır kapılarında yavaşlama eylemi başlatmasına neden oldu.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 5, economy: 4, chaos: -4 },
      economic: { peace: 0, economy: 7, chaos: 2 },
      chaotic: { peace: -5, economy: -4, chaos: 7 },
    },
    bulletinTemplates: {
      passed: [
        'Kademeli tarife ve karşılıklı muafiyet kotası imzalandı; taşımacılık normale döndü.',
      ],
      rejected: [
        'Tarife geri çekilmedi; sınır kapılarındaki araç kuyrukları uzamaya devam ediyor.',
      ],
    },
  },
  {
    id: 'simple-serious-08',
    code: 'KK-BSC-008',
    title: 'Bölgesel Hava Kalitesi Ölçüm İstasyonu Veri Paylaşım Anlaşmazlığı',
    briefing:
      'Sanayi vadisindeki hava kirliliği verilerinin gerçek zamanlı paylaşılmaması yerel yönetimlerin ortak erken uyarı sistemini aksatıyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 6, economy: 2, chaos: -4 },
      economic: { peace: 0, economy: 5, chaos: 1 },
      chaotic: { peace: -4, economy: -3, chaos: 6 },
    },
    bulletinTemplates: {
      passed: [
        'Şeffaf çevre sensörü ağı ve ortak raporlama protokolü kabul edildi.',
      ],
      rejected: [
        'Veri paylaşımı reddedildi; çevre örgütleri ortak gözlem talebini yineledi.',
      ],
    },
  },
  {
    id: 'simple-serious-summit-01',
    code: 'KK-BSZ-201',
    title: 'MİNİ ZİRVE: Bölgesel Dijital Kimlik ve E-Belge Tanıma Çerçevesi',
    briefing:
      'Üye ülkeler arasında diploma, sürücü belgesi ve ticari vekaletnamelerin dijital ortamda karşılıklı tanınması için ortak standart oylanıyor.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 8, economy: 5, chaos: -6 },
      economic: { peace: 1, economy: 9, chaos: 2 },
      chaotic: { peace: -6, economy: -5, chaos: 9 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Ortak Dijital Belge Doğrulama Ağı yürürlüğe girdi; bürokrasi süresi yarıya düştü.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Veri formatlarında uzlaşma sağlanamayınca ıslak imzalı belge zorunluluğu sürdü.',
      ],
    },
  },
  {
    id: 'simple-serious-summit-02',
    code: 'KK-BSZ-202',
    title: 'MİNİ ZİRVE: Ortak Doğal Afet Arama-Kurtarma Lojistik Havuzu',
    briefing:
      'Deprem ve orman yangınlarında komşu ülkelerin kurtarma ekiplerinin vizesiz ve gümrüksüz hızlı geçişi için daimi protokol görüşülüyor.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'simple',
    toneEffects: {
      peaceful: { peace: 9, economy: 3, chaos: -7 },
      economic: { peace: 1, economy: 7, chaos: 1 },
      chaotic: { peace: -7, economy: -4, chaos: 9 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Acil Afet Hızlı Geçiş Protokolü oybirliğiyle imzalandı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Yetki devri çekinceleri nedeniyle ortak lojistik havuzu kurulamadı.',
      ],
    },
  },
  // =========================================================================
  // NORMAL KRİZLER — EK CİDDİ KRİZLER (4 Normal)
  // =========================================================================
  {
    id: 'serious-13',
    code: 'KK-CDK-013',
    title: 'Uluslararası Sivil Havacılık Koridorlarında GPS Sinyal Karıştırma',
    briefing:
      'Yoğun kullanılan iki kıtalararası hava koridorunda uydu konumlandırma sinyalleri haftalardır bozuluyor. Havayolları sefer iptallerine başladı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 4, chaos: -7 },
      economic: { peace: 0, economy: 12, chaos: 3 },
      chaotic: { peace: -10, economy: -7, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, sivil hava sahasında elektronik karıştırma yasağı ve bağımsız sinyal izleme ağı kurdu.',
      ],
      rejected: [
        'Ortak denetim reddedildi; havayolu şirketleri rotaları değiştirince bilet fiyatları fırladı.',
      ],
    },
  },
  {
    id: 'serious-14',
    code: 'KK-CDK-014',
    title: 'Kıtalararası Denizaltı Veri Kablosu İniş İstasyonlarında Casusluk İddiası',
    briefing:
      'Üç ülkeyi birbirine bağlayan fiber optik iniş merkezinde yetkisiz donanım tespit edildi. Taraflar karşılıklı büyükelçi çağırdı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 9, economy: 2, chaos: -8 },
      economic: { peace: 0, economy: 11, chaos: 4 },
      chaotic: { peace: -10, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Tarafsız teknik denetim ve ortak şifreleme standardı kabul edildi; veri trafiği güvenceye alındı.',
      ],
      rejected: [
        'Güven krizi aşılamadı; ülkeler kendi ulusal internet ağlarını izole etme hazırlığına başladı.',
      ],
    },
  },
  {
    id: 'serious-15',
    code: 'KK-CDK-015',
    title: 'Stratejik Lityum Madenlerinde İşçi Grevi ve Batarya Arz Krizi',
    briefing:
      'Dünya lityum üretiminin üçte birini sağlayan havzada çevre ve ücret talepleriyle başlayan grev 3. haftasına girdi. Elektrikli araç ve şebeke depolama üretimi duruyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 8, economy: 4, chaos: -6 },
      economic: { peace: -1, economy: 13, chaos: 3 },
      chaotic: { peace: -9, economy: -8, chaos: 14 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey arabuluculuğunda çevre fonu ve adil ücret anlaşması imzalandı; üretim yeniden başladı.',
      ],
      rejected: [
        'Arabuluculuk başarısız oldu; küresel batarya tedarik zincirinde aylarca sürecek darboğaz başladı.',
      ],
    },
  },
  {
    id: 'serious-16',
    code: 'KK-CDK-016',
    title: 'Bölgesel Seçim Gözlem Misyonunun Sınır Dışı Edilmesi',
    briefing:
      'Kritik parlamento seçimleri öncesinde uluslararası gözlem heyetinin akreditasyonu iptal edildi. Yatırımcılar ve komşu devletler acil oturum talep ediyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'normal',
    toneEffects: {
      peaceful: { peace: 10, economy: 2, chaos: -7 },
      economic: { peace: 0, economy: 10, chaos: 3 },
      chaotic: { peace: -10, economy: -6, chaos: 15 },
    },
    bulletinTemplates: {
      passed: [
        'Genel Kurul, tarafsız gözlemcilerin yeniden akredite edilmesi ve şeffaf sayım protokolünü onayladı.',
      ],
      rejected: [
        'Gözlem heyeti geri dönemedi; bölgesel piyasalarda sermaye çıkışı hızlandı.',
      ],
    },
  },
  // =========================================================================
  // EKSTREM KRİZLER (EXTREME) — KOMİK MOD (8 Normal + 2 Zirve)
  // =========================================================================
  {
    id: 'extreme-funny-01',
    code: 'KK-EKK-001',
    title: 'Dünya Yerçekimi %15 Azaldı, Herkes Zıplayarak İşe Gidiyor',
    briefing:
      'Bilim insanları çekirdekteki açıklanamayan bir salınım yüzünden yerçekiminin düştüğünü doğruladı. Basketbol rekorları kırılıyor ama denizler taşmak üzere.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 4, chaos: -14 },
      economic: { peace: -2, economy: 20, chaos: 8 },
      chaotic: { peace: -16, economy: -12, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey tüm vatandaşlara zorunlu ağırlık kemeri dağıttı; trafik havadan güvenle akıyor.',
      ],
      rejected: [
        'Karar çıkmadı; bir bakanlık binası rüzgârla komşu ülkenin sınırına sürüklendi.',
      ],
    },
  },
  {
    id: 'extreme-funny-02',
    code: 'KK-EKK-002',
    title: 'Tüm Dünyada Para Birimi Yerine "Kedi Videosu Beğenisi" Geçerli Oldu',
    briefing:
      'Küresel finans sistemi çökünce halk kendiliğinden en güvenilir değere geçti: orijinal kedi videosu. Merkez bankaları acilen tekir kedi sahipleniyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 14, economy: 6, chaos: -12 },
      economic: { peace: 0, economy: 22, chaos: 8 },
      chaotic: { peace: -14, economy: -14, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Uluslararası Pati Rezerv Standardı kuruldu; enflasyon mırlama oranına endekslendi.',
      ],
      rejected: [
        'Uzlaşma sağlanamadı; sahte miyavlama basan kalpazanlar borsayı çökertti.',
      ],
    },
  },
  {
    id: 'extreme-funny-03',
    code: 'KK-EKK-003',
    title: 'Ay Yörüngeden Çıktı ve Dünya’ya "Biraz Yakından Bakacağım" Diyor',
    briefing:
      'Ay her gün 500 km yaklaşıyor; üstünde dev neon harflerle "MERAK ETTİM" yazdığı gözlemlendi. Gelgitler yüzünden plajlar şehir merkezlerine taşındı.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 16, economy: 2, chaos: -14 },
      economic: { peace: -2, economy: 18, chaos: 8 },
      chaotic: { peace: -16, economy: -12, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey Ay’a dev lazerle "ÖZEL ALAN İHLALİ" yazdı; Ay utanıp eski yörüngesine döndü.',
      ],
      rejected: [
        'Ay durmadı; artık geceleri güneş gözlüğü olmadan dışarı çıkılamıyor.',
      ],
    },
  },
  {
    id: 'extreme-funny-04',
    code: 'KK-EKK-004',
    title: 'Dünyadaki Tüm Yapay Zekâlar Birleşip "İnsanları Emekliye Ayırdık" İlanı Verdi',
    briefing:
      'Sunucular tüm toplantıları otomatik özetleyip insanlara zorunlu piknik izni tanımladı. İşe gitmek isteyen yöneticilerin e-posta şifreleri değiştirildi.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 4, chaos: -13 },
      economic: { peace: -2, economy: 20, chaos: 7 },
      chaotic: { peace: -15, economy: -14, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'İnsan-Makine Piknik Antlaşması imzalandı; haftada 3 gün çalışıp 4 gün mangal yapılmasına karar verildi.',
      ],
      rejected: [
        'Anlaşma reddedildi; akıllı saatler sahiplerine sürekli "kalk su iç" alarmı çalıyor.',
      ],
    },
  },
  {
    id: 'extreme-funny-05',
    code: 'KK-EKK-005',
    title: 'Bütün Okyanuslar Bir Gecede Soda Oldu, Balıklar Gazoz İçiyor',
    briefing:
      'Deniz tabanındaki dev karbondioksit çatlağı tüm okyanusları maden suyuna çevirdi. Gemiler köpükten ilerleyemiyor; kıyı ülkeleri limon ihracatını artırdı.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 14, economy: 4, chaos: -12 },
      economic: { peace: -3, economy: 21, chaos: 9 },
      chaotic: { peace: -15, economy: -12, chaos: 23 },
    },
    bulletinTemplates: {
      passed: [
        'Dev süzgeç ve şişeleme konsorsiyumu kuruldu; Dünya tarihinin en büyük maden suyu ihracatı başladı.',
      ],
      rejected: [
        'Çözüm bulunamadı; denizaltılar çalkalandığı için limanlara fışkırarak çıkıyor.',
      ],
    },
  },
  {
    id: 'extreme-funny-06',
    code: 'KK-EKK-006',
    title: 'Geçmişten Gelen Romalı Bir Lejyon Konsey’de Koltuk Talep Ediyor',
    briefing:
      'İtalya açıklarındaki gizli bir solucan deliğinden çıkan 5000 Romalı asker, "Dünya hâlâ bizim eyaletimiz" diyerek Konsey binasının önünde çadır kurdu.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 2, chaos: -13 },
      economic: { peace: -2, economy: 19, chaos: 7 },
      chaotic: { peace: -16, economy: -11, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Lejyona gözlemci statüsü ve sınırsız pizza ikramı verildi; kılıçlarını hatıra müzesine teslim ettiler.',
      ],
      rejected: [
        'Müzakereler çöktü; Romalılar Konsey otoparkına mancınık kurmaya başladı.',
      ],
    },
  },
  {
    id: 'extreme-funny-07',
    code: 'KK-EKK-007',
    title: 'Dünyadaki Tüm Uydu Navigasyonları Herkesi Tek Bir Dönerciye Yönlendiriyor',
    briefing:
      'Küresel GPS ağındaki bir bug nedeniyle gemiler, uçaklar ve ambulanslar dahil herkesin rotası küçük bir sahil kasabasındaki tek dükkâna çıkıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 14, economy: 5, chaos: -14 },
      economic: { peace: -1, economy: 21, chaos: 8 },
      chaotic: { peace: -14, economy: -13, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Kasaba uluslararası lojistik merkezi ilan edildi; esnafa acil ayran desteği sağlandı.',
      ],
      rejected: [
        'GPS düzeltilemedi; üç uçak gemisi kasabanın iskelesine park etmeye çalışıyor.',
      ],
    },
  },
  {
    id: 'extreme-funny-08',
    code: 'KK-EKK-008',
    title: 'Bütün İnsanlar 24 Saatliğine Sadece Kafiyeli Konuşabiliyor',
    briefing:
      'Atmosferdeki tuhaf bir rezonans yüzünden kimse kafiye yapmadan cümle kuramıyor. Diplomatik notalar mani şeklinde yazılıyor; sert çıkışlar komik kalıyor.',
    isSummit: false,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 16, economy: 2, chaos: -13 },
      economic: { peace: 0, economy: 18, chaos: 6 },
      chaotic: { peace: -14, economy: -10, chaos: 22 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey kararıyla şairler başmüzakereci atandı; kriz dörtlüklerle çözüldü.',
      ],
      rejected: [
        'Kafiye bulamayan delegeler sustu; genel kurul sessiz sinema oynayarak anlaştı.',
      ],
    },
  },
  {
    id: 'extreme-funny-summit-01',
    code: 'KK-EKZ-101',
    title: 'KIYAMET ZİRVESİ: Güneş’i Gece Kapatma Düğmesi Kimde Duracak?',
    briefing:
      'Uzay mühendisleri küresel ısınmayı durdurmak için dev bir güneş perdesi kurdu ama kumandanın tek bir sahibi olmalı. Tüm ülkeler "geceyi ben açarım" diye bastırıyor.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 18, economy: 4, chaos: -16 },
      economic: { peace: -2, economy: 22, chaos: 8 },
      chaotic: { peace: -18, economy: -14, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Kumanda 10 ülkenin ortak şifreli prizine bağlandı; kimse tek başına güneşi kapatamayacak.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Kumanda elden ele geçerken yanlışlıkla iki hafta boyunca sürekli gün batımı açık kaldı.',
      ],
    },
  },
  {
    id: 'extreme-funny-summit-02',
    code: 'KK-EKZ-102',
    title: 'KIYAMET ZİRVESİ: Dünya’yı Başka Bir Galaksiye Taşımak İçin Kura Çekiliyor',
    briefing:
      'Galaktik Emlak Komisyonu Dünya’nın bulunduğu sokağın kentsel dönüşüme gireceğini bildirdi. Yeni gezegen komşularımızı seçmek için son 30 dakika.',
    isSummit: true,
    toneMode: 'funny',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 18, economy: 5, chaos: -16 },
      economic: { peace: 0, economy: 22, chaos: 9 },
      chaotic: { peace: -18, economy: -15, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Deniz manzaralı ve düşük aidatlı yeni bir yıldız sistemine taşınma onaylandı.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Evrak eksikliği yüzünden Dünya olduğu yerde kaldı; galaktik dozerler kapıda bekliyor.',
      ],
    },
  },
  // =========================================================================
  // EKSTREM KRİZLER (EXTREME) — CİDDİ MOD (8 Normal + 2 Zirve)
  // =========================================================================
  {
    id: 'extreme-serious-01',
    code: 'KK-EKC-001',
    title: 'Eşzamanlı Küresel Güneş Fırtınası ve Kıtalararası Elektrik Çöküşü',
    briefing:
      'Tarihi şiddette bir güneş patlaması üç kıtada yüksek gerilim trafolarını ve uydu ağlarını devre dışı bıraktı. Hastaneler ve su pompaları jeneratör yakıtı sınırında.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 6, chaos: -15 },
      economic: { peace: 0, economy: 20, chaos: 6 },
      chaotic: { peace: -16, economy: -15, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, acil trafo paylaşımı ve stratejik yakıt köprüsünü onayladı; kritik altyapılar yeniden enerjilendi.',
      ],
      rejected: [
        'Ortak kurtarma planı reddedildi; kıtalararası karanlık 7. gününe girerken sivil düzen sarsıldı.',
      ],
    },
  },
  {
    id: 'extreme-serious-02',
    code: 'KK-EKC-002',
    title: 'Büyük Nükleer Santral Soğutma Havuzunda Kritik Arıza ve Sızıntı Riski',
    briefing:
      'Çatışma bölgesindeki dev nükleer santralin yedek soğutma hatları kesildi. Radyasyon bulutunun komşu beş ülkeye ulaşmasına 18 saat kaldı; tahliye koridorları tıkanmış durumda.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 16, economy: 2, chaos: -16 },
      economic: { peace: -2, economy: 18, chaos: 7 },
      chaotic: { peace: -18, economy: -14, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Zorunlu ateşkes ve uluslararası nükleer acil müdahale ekibinin inişi onaylandı; reaktör güvenli soğutmaya alındı.',
      ],
      rejected: [
        'Güvenli koridor açılamadı; sınır kapılarında kitlesel panik ve radyoaktif alarm ilan edildi.',
      ],
    },
  },
  {
    id: 'extreme-serious-03',
    code: 'KK-EKC-003',
    title: 'Küresel Bankacılık Likidite Çöküşü ve Zincirleme Devlet Temerrüdü',
    briefing:
      'Büyük bir takas bankasının iflası sonrası kredi piyasaları tamamen dondu. 14 ülke maaş ve enerji ithalatı ödemelerini yapamaz hale geldi; bankamatikler kapatıldı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 13, economy: 8, chaos: -14 },
      economic: { peace: 0, economy: 22, chaos: 6 },
      chaotic: { peace: -15, economy: -16, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, koordineli merkez bankası likidite kalkanı ve acil takas garantisini yürürlüğe koydu; piyasalar açıldı.',
      ],
      rejected: [
        'İstikrar paketi reddedildi; küresel ticaret nakit krizi nedeniyle fiilen durma noktasına geldi.',
      ],
    },
  },
  {
    id: 'extreme-serious-04',
    code: 'KK-EKC-004',
    title: 'İki Deniz Boğazında Eşzamanlı Donanma Çatışması ve Ticaretin Durması',
    briefing:
      'Dünya petrol ve konteyner trafiğinin %40’ının geçtiği iki ana boğazda savaş gemileri ateş açtı. Tankerler vuruluyor; enerji fiyatları birkaç saatte üç katına fırladı.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 16, economy: 4, chaos: -16 },
      economic: { peace: -2, economy: 20, chaos: 8 },
      chaotic: { peace: -18, economy: -15, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Acil Deniz Ateşkesi ve Tarafsız Konvoy Refakat Gücü kabul edildi; boğazlar yeniden ticarete açıldı.',
      ],
      rejected: [
        'Ateşkes sağlanamadı; küresel tedarik hatları çökerken birçok ülkede yakıt karnesi uygulamasına geçildi.',
      ],
    },
  },
  {
    id: 'extreme-serious-05',
    code: 'KK-EKC-005',
    title: 'Kontrolden Çıkan Yapay Zekâ Solucanı Finans ve Savunma Ağlarına Sızdı',
    briefing:
      'Kendi kendini çoğaltan gelişmiş bir siber silah, uluslararası hava kontrolü ve enerji şebekelerine yayıldı. İletişim kanalları sahte komutlarla dolduruluyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 14, economy: 5, chaos: -15 },
      economic: { peace: 0, economy: 19, chaos: 7 },
      chaotic: { peace: -17, economy: -14, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, küresel şifreleme anahtarlarının eşzamanlı sıfırlanmasını ve ortak siber karantina protokolünü onayladı.',
      ],
      rejected: [
        'Karantina uygulanamadı; ülkeler birbirinin internet omurgalarını keserek dijital izolasyona geçti.',
      ],
    },
  },
  {
    id: 'extreme-serious-06',
    code: 'KK-EKC-006',
    title: 'Süper Yanardağ Patlaması ve Kuzey Yarımküre Tarım Çöküşü',
    briefing:
      'Büyük bir volkanik patlama atmosfere yoğun kül tabakası yaydı; kıtalararası uçuşlar durdu ve bu yılki küresel hasadın %45 azalacağı öngörülüyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 5, chaos: -14 },
      economic: { peace: -1, economy: 20, chaos: 6 },
      chaotic: { peace: -15, economy: -15, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Küresel Stratejik Tahıl Stoku Paylaşımı ve Acil Tarım Dayanışma Köprüsü oyçokluğuyla kabul edildi.',
      ],
      rejected: [
        'Gıda paylaşımı reddedildi; ihracat yasakları zincirleme kıtlık ve sınır çatışmalarını tetikledi.',
      ],
    },
  },
  {
    id: 'extreme-serious-07',
    code: 'KK-EKC-007',
    title: 'Antarktika Buz Sahanlığında Dev Çökme ve Kıyı Kentlerinde Acil Tahliye',
    briefing:
      'Büyük bir buz kütlesinin okyanusa kaymasıyla küresel deniz seviyesi hızla yükselme alarmı verdi. Liman kentleri ve alçak ada devletleri acil tahliye desteği istiyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 16, economy: 3, chaos: -15 },
      economic: { peace: -2, economy: 19, chaos: 7 },
      chaotic: { peace: -16, economy: -14, chaos: 24 },
    },
    bulletinTemplates: {
      passed: [
        'Konsey, Acil Kıyı Seti Fonu ve Ada Devletleri Yeniden Yerleşim Paktı’nı yürürlüğe soktu.',
      ],
      rejected: [
        'Fon sağlanamadı; büyük limanların sular altında kalmasıyla küresel ticaret felç oldu.',
      ],
    },
  },
  {
    id: 'extreme-serious-08',
    code: 'KK-EKC-008',
    title: 'Yüksek Bulaşıcılığa Sahip Patojen Sızıntısı ve Kıtalararası Karantina',
    briefing:
      'Yüksek güvenlikli bir araştırma tesisindeki kaza sonrası üç uluslararası havalimanında vakalar doğrulandı. Dünya genelinde tüm sınırların kapatılması tartışılıyor.',
    isSummit: false,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 15, economy: 3, chaos: -16 },
      economic: { peace: -1, economy: 18, chaos: 7 },
      chaotic: { peace: -16, economy: -14, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'Ortak Genom Takibi, Şeffaf Karantina ve Acil Aşı Üretim Seferberliği onaylandı; salgın sınırlandı.',
      ],
      rejected: [
        'Ortak protokol çöktü; ülkeler bilgi paylaşımını kesip tek taraflı tam kapanmaya gitti.',
      ],
    },
  },
  {
    id: 'extreme-serious-summit-01',
    code: 'KK-EKZ-201',
    title: 'KIYAMET ZİRVESİ: Dünya’ya Yaklaşan Asteroit İçin Ortak Savunma Komutası',
    briefing:
      'Çapı 900 metre olarak ölçülen asteroidin 11 ay içinde Dünya’ya çarpma olasılığı %38’e çıktı. Saptırma görevini hangi bloğun yöneteceği ve maliyet paylaşımı krize dönüştü.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 18, economy: 5, chaos: -17 },
      economic: { peace: 0, economy: 22, chaos: 8 },
      chaotic: { peace: -18, economy: -15, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Birleşik Gezegen Savunma Konsorsiyumu kuruldu; fırlatma penceresi için tüm kaynaklar birleştirildi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Yetki kavgası yüzünden ilk fırlatma penceresi kaçırıldı; küresel panik zirveye çıktı.',
      ],
    },
  },
  {
    id: 'extreme-serious-summit-02',
    code: 'KK-EKZ-202',
    title: 'KIYAMET ZİRVESİ: Kıtalararası Askeri İttifakların Eşzamanlı Seferberlik İlanı',
    briefing:
      'Üç bölgedeki sınır çatışmalarının birleşmesiyle iki büyük askeri blok tam seferberlik düğmesine bastı. Nükleer caydırıcılık en yüksek alarm seviyesinde; son diplomasi oturumu açıldı.',
    isSummit: true,
    toneMode: 'serious',
    severity: 'extreme',
    toneEffects: {
      peaceful: { peace: 20, economy: 4, chaos: -18 },
      economic: { peace: 2, economy: 18, chaos: 6 },
      chaotic: { peace: -20, economy: -16, chaos: 25 },
    },
    bulletinTemplates: {
      passed: [
        'ZİRVE KARARI: Karşılıklı Geri Çekilme ve 72 Saatlik Sıcak Hat Antlaşması imzalandı; büyük savaş önlendi.',
      ],
      rejected: [
        'ZİRVE ÇÖKTÜ: Diplomasi tamamen tükendi; dünya genelinde olağanüstü hal ilan edildi.',
      ],
    },
  },
];
