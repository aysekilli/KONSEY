import type { CrisisItem } from '../types.js';

export const CRISES: CrisisItem[] = [
  {
    id: 'crisis-01',
    code: 'KK-KRZ-001',
    title: 'Buzul Kıtası Penguen Cumhuriyeti Bağımsızlık İlan Etti',
    briefing:
      'Güney Kutbu’ndaki imparator penguen kolonisi, nükleer güçle çalışan bir araştırma denizaltısını ele geçirip Konsey’e tam üyelik ve yıllık 4 milyon ton somon tazminatı talep etti.',
    isSummit: false,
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
];
