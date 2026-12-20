# KONSEY

**KONSEY**, Discord sesli sohbeti eşliğinde tarayıcıdan oynanan 3–10 kişilik Türkçe bir MUN (Model United Nations) parti oyunudur. Birleşmiş Milletler Genel Kurulu ciddiyetiyle absürt küresel krizleri, gizli ajandaları ve diplomatik blöfleri bir araya getirir.

## Özellikler
- **İki Oyun Modu:**
  - **Acil Oturum (Kısa Mod, 3 Tur):** Hızlı parti temposu, saf kaos ve oylama.
  - **Büyük Zirve (Uzun Mod, 6 Tur):** *Barış / Ekonomi / Kaos* dünya göstergeleri, Gizli Pakt & İhanet mekaniği ve 4. turda 2x puanlı Sürpriz Zirve Krizi.
- **10 Ülke & Özel Güçler:** ABD (`2x Oy`), İsviçre (*Çekimser* puanı), Kuzey Kore (Ret + Kaos), Türkiye (İlk Pakt bonusu), Vatikan (Ödül bonusu), Japonya (Uzlaşı puanı), Fransa (*Diplomatik Grev*), Birleşik Krallık (*Acil Brexit*), Brezilya (Gündem puanı), Rusya (Ücretsiz Veto). Lobide tek tıkla **Rastgele Dağıtım** veya özel ülke adı tanımlama.
- **MUN Aksiyon Kartları:** `VETO`, `AMENDMENT` (Ek Madde), `POINT OF ORDER` (Usul İtirazı — 20 sn savunma & kart kilidi) ve `LOBİ BASKISI` (İstihbarat).
- **Gizli Kulis & Otomatik Ajandalar:** 1'e 1 özel mesajlaşma, gizli pakt teklifleri ve hakem (Chair) gerektirmeyen sunucu taraflı otomatik ajanda değerlendirmesi.

## Teknoloji Yığını
- **Monorepo:** npm workspaces (`shared`, `server`, `client`)
- **Backend:** Node.js, Express, Socket.IO, TypeScript, Vitest
- **Frontend:** React, Vite, TypeScript, Tailwind CSS

## Kurulum & Çalıştırma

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
