# KONSEY

**KONSEY**, sesli sohbet eşliğinde tarayıcıdan oynanan **3–10 kişilik** Türkçe bir diplomasi parti oyunudur. Küresel Konsey Genel Kurulu ciddiyetiyle absürt krizleri, gizli ajandaları ve diplomatik blöfleri bir araya getirir.

> **Not:** Oyundaki tüm ülkeler, kurumlar, kriz senaryoları ve özel yetenekler tamamen kurgusaldır; gerçek kişi, kurum veya devletlerle ilgisi yoktur.

---

## Oyun Modları

| Mod | Süre | Tur | Öne Çıkanlar |
|---|---|---|---|
| **Acil Oturum (Kısa Mod)** | ~15 dk | 3 Tur | Hızlı parti temposu, oyuncu başı 2 aksiyon kartı, 1 gizli ajanda, saf kaos ve oylama. |
| **Büyük Zirve (Uzun Mod)** | ~35 dk | 6 Tur | *Barış / Ekonomi / Kaos* dünya göstergeleri, 4 aksiyon kartı, 2 gizli ajanda, **Gizli Pakt & İhanet** sistemi ve 4. turda `2x` puanlı **Sürpriz Zirve Krizi**. |

---

## 10 Kurgusal Ülke & Özel Güçler

Lobide aşağıdaki 10 kurgusal ülkeden birini seçebilir, **Rastgele Dağıt** ile dağıtabilir veya seçtiğin gücün üstüne kendi uydurduğun özel bir ülke adı yazabilirsin:

| Sembol | Ülke | Yetenek | Tür | Etki |
|---|---|---|---|---|
| 🦅 | **Valorya Federasyonu** | Süper Güç Ağırlığı | Aktif (Oyun boyu 1 kez) | Bir oylamada kendi oyunu `2x` saydırır. |
| 🏔️ | **Alpinya Konfederasyonu** | Tarafsızlık Altını | Pasif | *Çekimser* bastığı her önerge oylamasında `+15` puan alır. |
| 🌋 | **Kragona Halk Cumhuriyeti** | Kaos Diplomasisi | Pasif | Turda en az bir önerge reddedilirse `+15` puan alır (Uzun modda Kaos `+10`). |
| 🌉 | **Meridya Cumhuriyeti** | Mekik Diplomasisi | Pasif | Turda kurduğu ilk aktif gizli pakttan ekstra `+20` puan alır. |
| 🕊️ | **Aurelia Ruhani Prensliği** | Manevi Otorite | Pasif | Tur sonu *En İyi Diplomat* oylamasında aldığı her oy ekstra `+10` puan verir. |
| ⚙️ | **Zenova İmparatorluğu** | Uzlaşı Mühendisi | Pasif | Başkasının önergesine *EVET* deyip önerge geçerse `+15` puan alır (tur başı maks `+30`). |
| 🎭 | **Montclair Cumhuriyeti** | Diplomatik Grev | Aktif (Oyun boyu 1 kez) | Bir ülkenin o turdaki tüm oylarını *Çekimser*’e çevirir. |
| ⛵ | **Veldon Adalar Birliği** | Acil Çıkış Protokolü | Aktif (Oyun boyu 1 kez) | Oylama sonucundan kendini muaf tutup `+20` puan alır. |
| ☀️ | **Solaris Birleşik Eyaletleri** | Kürsü Karizması | Pasif | Kendi önergesi gündeme (kulis/oylama aşamasına) girerse otomatik `+15` puan alır. |
| 🛡️ | **Nordvar Kutup Birliği** | Demir Veto | Pasif | `VETO` kartı kullandığında puan kaybetmez (diğer ülkeler `-10` puan öder). |

---

## Tur Akışı & Mekanikler

1. **Kriz Brifingi (`CRISIS_BRIEFING`):** Genel Kurula acil telgraf formatında absürt bir küresel kriz düşer.
2. **Önerge Yazımı (`PROPOSAL`):** Her delege 1–2 cümlelik çözüm maddesi yazar ve tonunu (*Barışçıl / Ekonomik / Kaotik*) seçer. Kimse yazmazsa Genel Sekreterlik yedek madde ekler.
3. **Gündem Elemesi (`SHORTLIST`):** 4'ten fazla önerge varsa hızlı eleme oylamasıyla en çok oy alan 3 önerge gündeme alınır.
4. **Kulis & Tartışma (`CAUCUS`):** Delegeler sesli sohbette tartışırken sağ panelden 1'e 1 **Gizli Kulis** notları gönderebilir, Uzun Modda **Gizli Pakt** kurabilir ve *Ek Madde* / *Usul İtirazı* kartlarını oynayabilir.
5. **Genel Kurul Oylaması (`VOTING`):** *EVET / HAYIR / ÇEKİMSER* oyları toplanır; `VETO` kartı ve ülke aktif güçleri burada kullanılır.
6. **Konsey Bülteni & Ödül (`BULLETIN_AWARD`):** Geçen/reddedilen kararlara göre mizahi Konsey Bülteni yayınlanır ve turun *En İyi Diplomatı* (`+20` puan) oylanır.

### Konsey Aksiyon Kartları
- **VETO:** Oylama aşamasında seçili önergeyi anında reddeder (`-10` puan bedel, Nordvar Kutup Birliği hariç).
- **AMENDMENT (Ek Madde):** Kulis aşamasında gündemdeki bir önergenin sonuna tek cümlelik resmi ekleme yapıştırır.
- **POINT OF ORDER (Usul İtirazı):** Kulis aşamasında bir delegeye 20 sn kırmızı savunma damgası basar ve o tur kart kullanmasını kilitler.
- **LOBİ BASKISI *(Uzun Mod)*:** Bir ülkenin gizli ajanda kategorilerini açığa çıkarır.

---

## Proje Yapısı & Teknoloji Yığını

- **Monorepo:** npm workspaces
  - `shared/` — Ortak TypeScript tipleri ve oyun verileri (`countries`, `crises`, `agendas`, `cards`)
  - `server/` — Node.js, Express, Socket.IO oyun motoru, oda/zamanlayıcı yönetimi ve Vitest testleri
  - `client/` — React, Vite, TypeScript ve Tailwind CSS arayüzü

---

## Kurulum & Çalıştırma

### Bağımlılıkları Yükleme
```bash
npm install
```

### Geliştirme Modu (Hot-Reload)
```bash
npm run dev
```
- İstemci: `http://localhost:5173`
- Sunucu: `http://localhost:3001`

### Production Build & Başlatma
```bash
npm run build
npm start
```
Farklı bir port kullanmak için:
```powershell
$env:PORT=3005; npm start
```

### Testler
```bash
npm test
```
