# KONSEY — Tasarım Dokümanı

**Tarih:** 2026-12-20  
**Tür:** Discord sesli sohbetiyle birlikte tarayıcıdan oynanan 3–10 kişilik Türkçe MUN parti oyunu  
**Yaklaşım:** Yaklaşım A — Tek Sunuculu Node.js + Express + Socket.IO + React/Vite (TypeScript)

---

## 1. Amaç ve Oyun Deneyimi
KONSEY, Birleşmiş Milletler Genel Kurulu'nun sahte ciddiyetini absürt küresel krizler, gizli ajandalar ve diplomatik blöflerle birleştirir. Oyuncular kendi tarayıcılarından oda linkiyle katılır, Discord sesli sohbetinde tartışır ve aynı anda gizli kulisten pakt/ihamet/kart hamleleri yapar.

## 2. Oyun Modları & Tempo
- **Kısa Mod (*Acil Oturum*, ~12–15 dk):**
  - 3 tur.
  - Dünya göstergeleri kapalı — saf kaos, önerge, gizli görev ve oylama.
  - Oyuncu başı **2 MUN kartı**.
  - Tur zamanlayıcıları: Kriz `15 sn`, Önerge `60 sn`, Eleme (varsa) `20 sn`, Kulis `75 sn`, Oylama `30 sn`, Bülten & Ödül `25 sn`.
- **Uzun Mod (*Büyük Zirve*, ~30–40 dk):**
  - 6 tur.
  - **3 Dünya Göstergesi** (*Barış, Ekonomi, Kaos*, 0–100, başlangıç 50) aktif.
  - **Gizli Pakt & İhanet** sistemi açık.
  - 4. turda yüksek puanlı **Sürpriz Zirve Krizi** (`2x` etki/puan).
  - Oyuncu başı **4 MUN kartı**.
  - Tur zamanlayıcıları: Kriz `15 sn`, Önerge `90 sn`, Eleme (varsa) `20 sn`, Kulis `120 sn`, Oylama `45 sn`, Bülten & Ödül `25 sn`.
- **Host Kontrolü:** Sohbet uzarsa veya herkes hazırsa host `+30 sn` ekleyebilir ya da sonraki faza geçebilir.

## 3. Ülkeler (10 Şablon + Özel İsim)
Oyuncular lobide 10 hazır ülkeden birini seçer ve isterse ülke adını kendi uydurduğu isimle değiştirebilir:
1. **ABD:** Oyun boyu 1 kez kendi oyunu `2x` saydırır.
2. **İsviçre:** *Çekimser* bastığı her oylamada `+15` puan alır.
3. **Kuzey Kore:** Turda en az bir önerge reddedilir/vetolanırsa `+15` puan alır (Uzun modda Kaos `+10` artar).
4. **Türkiye:** Turda kabul edilen ilk gizli pakttan ekstra `+20` puan alır.
5. **Vatikan:** "En İyi Diplomat" oylamasında aldığı her oy ekstra `+10` puan verir.
6. **Japonya:** Başkasının önergesine *Evet* deyip o önerge geçerse `+15` puan alır (tur başı maks `+30`).
7. **Fransa:** Oyun boyu 1 kez bir oyuncunun o turdaki tüm oylarını *Çekimser*'e çevirir.
8. **İngiltere:** Oyun boyu 1 kez bir oylamanın sonucundan kendini muaf tutup `+20` puan alır.
9. **Brezilya:** Kendi önergesi oylamaya (gündeme) seçilirse otomatik `+15` puan alır.
10. **Rusya:** *Veto* kullandığında prestij puanı kaybetmez (diğer ülkeler `-10` öder).

## 4. MUN Aksiyon Kartları
- **VETO:** Oylama fazında önergeyi anında düşürür (`-10` puan maliyeti, Rusya hariç).
- **AMENDMENT (Ek Madde):** Kulis fazında oylamaya çıkacak bir önergenin sonuna tek cümlelik absürt ekleme yapıştırır.
- **POINT OF ORDER (Usul İtirazı):** Kulis fazında bir ülkeye ekranda büyük kırmızı damga basar (20 sn savunma baskısı) ve o turda kart kullanmasını kilitler.
- **LOBİ BASKISI *(Uzun Mod)*:** Seçtiğin bir ülkenin gizli ajandasının kategorisini sana açar.

## 5. Tur Akışı
1. **CRISIS_BRIEFING:** Resmi BM telgrafı formatında absürt bir küresel kriz düşer.
2. **PROPOSAL:** Herkes 1–2 cümlelik çözüm maddesi yazar ve tonunu seçer (*Barışçıl / Ekonomik / Kaotik*). Hiç önerge yazılmazsa otomatik yedek önerge eklenir.
3. **SHORTLIST *(4'ten fazla önerge varsa)*:** Hızlı oylama ile en çok destek alan 3 önerge gündeme alınır.
4. **CAUCUS:** Önergeler ekrandadır, Discord'da tartışma döner. Yan panelden 1'e 1 **Gizli Kulis (DM)** ve Uzun Mod'da **Gizli Pakt Teklifi** atılır; *Amendment* ve *Point of Order* burada oynanır.
5. **VOTING:** *Evet / Hayır / Çekimser* oyları toplanır, Veto ve ülke aktif güçleri (ABD/Fransa/İngiltere) kullanılır. Çoğunluk (`YES > NO`) sağlanırsa ve Veto yoksa önerge geçer.
6. **BULLETIN_AWARD:** Geçen/reddedilen kararlara göre mizahi **"BM Son Dakika Bülteni"** çıkar; oyuncular o turun **"En İyi Konuşma / En Komik Madde"** ödülünü oylar (`+20` puan).

## 6. Gizli Ajandalar (Otomatik Ölçüm)
Chair (hakem) gerekmez. Tüm ajandalar sunucu tarafından otomatik değerlendirilir:
- **Kelime (`word`):** Geçen bir önergede belirli kelime geçsin.
- **Oylama (`vote_own_pass`, `vote_none_pass`, `vote_target_fail`):** Kendi önergen geçsin, turda hiç önerge geçmesin veya hedef ülkenin önergesi reddedilsin.
- **Diplomasi *(Uzun Mod)* (`pact_count`, `pact_betray`):** 2 farklı ülkeyle pakt kur veya bir pakta ihanet et.
- **Dünya Göstergesi *(Uzun Mod)* (`meter_target`):** Oyun sonunda Barış/Ekonomi/Kaos hedefini tuttur.

## 7. Görsel Tasarım & Teknik Mimari
- **Tema:** Ciddi BM Genel Kurulu & Resmi Dosya — koyu lacivert zemin (`#0B192C`), krem belge kartları (`#F6F1E7`), altın vurgular (`#C9A227`), resmi kırmızı/yeşil mürekkep damgaları.
- **Mimari:** `konsey/` altında npm workspaces (`shared`, `server`, `client`). Bellek içi oda yönetimi, `sessionToken` ile F5 koruması, `buildClientState(room, playerId)` ile gizli veri izolasyonu.
- **v1 Kapsam Dışı:** Üyelik/kayıt, veritabanı, oyun içi sesli sohbet, harici AI API.
