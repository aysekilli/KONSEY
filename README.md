# KONSEY

**KONSEY**, tarayıcıdan **3–10 kişi** (gerçek oyuncular ve/veya yapay zekâ bot delegeler) ile oynanan, **dahili WebRTC sesli sohbet** destekli Türkçe bir diplomasi parti oyunudur. Küresel Konsey Genel Kurulu ciddiyetiyle krizleri, gizli ajandaları ve diplomatik blöfleri bir araya getirir.

> **Not:** Oyundaki kriz senaryoları, özel yetenekler ve puanlama mekanikleri tamamen oyun amaçlı kurgulanmıştır.

---

## Oyun Modları & Lobi Ayarları

| Mod | Süre | Tur | Öne Çıkanlar |
|---|---|---|---|
| **Acil Oturum (Kısa Mod)** | ~15 dk | 3 Tur | Hızlı parti temposu, oyuncu başı 2 aksiyon kartı, 1 gizli ajanda, saf kaos ve oylama. |
| **Büyük Zirve (Uzun Mod)** | ~35 dk | 6 Tur | *Barış / Ekonomi / Kaos* dünya göstergeleri, 4 aksiyon kartı, 2 gizli ajanda, **Gizli Pakt & İhanet** sistemi ve 4. turda `2x` puanlı **Sürpriz Zirve Krizi**. |

### Özelleştirme & Lobi Özellikleri
- **Kriz Tonu:** *Komik / Absürt* veya *Ciddi / Jeopolitik* (toplam 85 kriz senaryosu ve 38 gizli ajanda havuzu).
- **Kriz Şiddeti:** *Basit*, *Normal* veya *Ekstrem* (krizlerin dünya göstergelerine ve atmosferine etkisini belirler).
- **Bot Delegeler:** Eksik koltukları doldurmak için lobiden tek tıkla yapay zekâ bot delege eklenip çıkarılabilir.
- **Karakter & Avatar:** 8 diplomatik karakter şablonu, özelleştirilebilir görünüm (takım, yaka detayı, gözlük/monokl, saç, rozet) ve benzersiz avatar arka plan renkleri.
- **Kurallar & Davet Linki:** Lobide hızlı kurallar penceresi ve tek tıkla oda davet linki kopyalama.

---

## 10 Ülke & Özel Güçler

Lobide aşağıdaki 10 ülkeden birini seçebilir, **Rastgele Dağıt** ile dağıtabilir veya seçtiğin gücün üstüne kendi uydurduğun özel bir ülke adı yazabilirsin:

| Bayrak | Ülke | Yetenek | Tür | Etki |
|---|---|---|---|---|
| 🇺🇸 | **Amerika Birleşik Devletleri** | Süper Güç Ağırlığı | Aktif (Oyun boyu 1 kez) | Bir oylamada kendi oyunu `2x` saydırır. |
| 🇨🇭 | **İsviçre** | Tarafsızlık Altını | Pasif | *Çekimser* bastığı her önerge oylamasında `+15` puan alır. |
| 🇷🇺 | **Rusya** | Kaos Diplomasisi | Pasif | Turda en az bir önerge reddedilirse `+15` puan alır (Uzun modda Kaos `+10`). |
| 🇹🇷 | **Türkiye** | Mekik Diplomasisi | Pasif | Turda kurduğu ilk aktif gizli pakttan ekstra `+20` puan alır. |
| 🇻🇦 | **Vatikan** | Manevi Otorite | Pasif | Tur sonu *En İyi Diplomat* oylamasında aldığı her oy ekstra `+10` puan verir. |
| 🇯🇵 | **Japonya** | Uzlaşı Mühendisi | Pasif | Başkasının önergesine *EVET* deyip önerge geçerse `+15` puan alır (tur başı maks `+30`). |
| 🇫🇷 | **Fransa** | Diplomatik Grev | Aktif (Oyun boyu 1 kez) | Bir ülkenin o turdaki tüm oylarını *Çekimser*'e çevirir. |
| 🇬🇧 | **Birleşik Krallık** | Acil Çıkış Protokolü | Aktif (Oyun boyu 1 kez) | Oylama sonucundan kendini muaf tutup `+20` puan alır. |
| 🇧🇷 | **Brezilya** | Kürsü Karizması | Pasif | Kendi önergesi gündeme (kulis/oylama aşamasına) girerse otomatik `+15` puan alır. |
| 🇨🇳 | **Çin** | Demir Veto | Pasif | `VETO` kartı kullandığında puan kaybetmez (diğer ülkeler `-10` puan öder). |

---

## Tur Akışı & Mekanikler

0. **Dünya Brifingi (`WORLD_INTRO`):** Oyun başında seçilen kriz tonu ve şiddetine göre küresel özet ve ülke durumları sunulur.
1. **Kriz Brifingi (`CRISIS_BRIEFING`):** Genel Kurula acil telgraf formatında bir küresel kriz düşer.
2. **Önerge Yazımı (`PROPOSAL`):** Her delege 1–2 cümlelik çözüm maddesi yazar ve tonunu (*Barışçıl / Ekonomik / Kaotik*) seçer. Kimse yazmazsa Genel Sekreterlik yedek madde ekler.
3. **Gündem Elemesi (`SHORTLIST`):** 4'ten fazla önerge varsa hızlı eleme oylamasıyla en çok oy alan 3 önerge gündeme alınır.
4. **Kulis & Tartışma (`CAUCUS`):** Delegeler sesli sohbette tartışırken sağ panelden 1'e 1 **Gizli Kulis** notları gönderebilir (okunmamış mesaj bildirimleriyle), kişisel not defteri tutabilir, müttefikle not paylaşabilir, Uzun Modda **Gizli Pakt** kurabilir ve *Ek Madde* / *Usul İtirazı* kartlarını oynayabilir.
5. **Genel Kurul Oylaması (`VOTING`):** *EVET / HAYIR / ÇEKİMSER* oyları toplanır; `VETO` kartı ve ülke aktif güçleri burada kullanılır.
6. **Konsey Bülteni & Ödül (`BULLETIN_AWARD`):** Geçen/reddedilen kararlara göre Konsey Bülteni yayınlanır; turun **En İyi Diplomatı** (`+20` puan) ve **Gecenin Kulis Kurdu** (`+15` puan) oylanır.

**Süre & Faz Kontrolü:** Oda kurucusu (host) aşama süresini uzatabilir veya bir sonraki aşamaya geçebilir; oyuncular da faz atlama oylaması başlatabilir.

### Konsey Aksiyon Kartları
- **VETO:** Oylama aşamasında seçili önergeyi anında reddeder (`-10` puan bedel, **Çin** hariç).
- **AMENDMENT (Ek Madde):** Kulis aşamasında gündemdeki bir önergenin sonuna tek cümlelik resmi ekleme yapıştırır.
- **POINT OF ORDER (Usul İtirazı):** Kulis aşamasında bir delegeye 20 sn kırmızı savunma damgası basar ve o tur kart kullanmasını kilitler.
- **LOBİ BASKISI *(Uzun Mod)*:** Bir ülkenin gizli ajanda kategorilerini açığa çıkarır.

---

## Sesli Sohbet (WebRTC)

Oyun içi üst çubuktaki **Sesli Sohbet** kontrolleri sayesinde harici bir ses uygulamasına gerek kalmadan doğrudan tarayıcı üzerinden konuşabilirsin:
- Tek tıkla sesli odaya **katıl / ayrıl** ve **mikrofonunu aç / kapat**.
- Katılımcılar arası peer-to-peer WebRTC bağlantısı Socket.IO sinyalleşmesiyle otomatik kurulur.

---

## Proje Yapısı & Teknoloji Yığını

- **Monorepo:** npm workspaces
  - `shared/` — Ortak TypeScript tipleri ve oyun verileri (`countries`, `crises`, `crisisDetails`, `worldBriefings`, `characters`, `agendas`, `cards`)
  - `server/` — Node.js, Express, Socket.IO oyun motoru (`gameEngine`), yapay zekâ bot yöneticisi (`botRunner`), oda/zamanlayıcı yönetimi ve Vitest testleri
  - `client/` — React, Vite, TypeScript ve Tailwind CSS arayüzü (lobi, dünya brifingi, aşama sahnesi, sağ kulis/not paneli, WebRTC ses çubuğu ve özelleştirilebilir karakter avatarları)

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

### Arkadaşlarla Uzaktan Oynama (Tunneling)
`npm run build` ve `npm start` ile sunucuyu başlattıktan sonra (tek port `3001` üzerinden hem backend hem frontend sunulur) ikinci bir terminalde tünel açarak linki paylaşabilirsin:
```bash
npx --yes cloudflared tunnel --url http://localhost:3001
```
Alternatif SSH tüneli ve detaylı adımlar için [TUNNELING.txt](TUNNELING.txt) dosyasına bakabilirsin.

### Testler
```bash
npm test
```
