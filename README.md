# To'y taklifnoma Mini App

Telegram bot orqali ishlaydigan to'y taklifnomalari yaratish tizimi.

## 1. Loyihani Render.com'ga joylash (bepul)

1. github.com'da bepul hisob oching (agar yo'q bo'lsa)
2. Yangi repository yarating, shu papkadagi barcha fayllarni yuklang
3. render.com'ga kiring → **New +** → **Web Service**
4. GitHub repositoryingizni tanlang
5. Sozlamalar:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. **Environment Variables** bo'limiga qo'shing:
   - `BOT_TOKEN` = sizning bot tokeningiz (masalan `8976352939:AAFF...`)
7. **Create Web Service** bosing — 2-3 daqiqadan so'ng sizga link beriladi:
   `https://sizning-nomingiz.onrender.com`

> Eslatma: Render bepul tarifida server 15 daqiqa ishlatilmasa "uxlab qoladi" va
> keyingi so'rovda 30 soniyacha uyg'onadi. Doimiy ishlashi uchun pullik tarifga
> o'tish yoki UptimeRobot kabi xizmat bilan "uyg'otib turish" mumkin.

## 2. Botni Mini App bilan bog'lash

1. Telegramda **@BotFather** ga kiring
2. `/mybots` → botingizni tanlang → **Bot Settings** → **Menu Button**
3. **Edit Menu Button URL** ni tanlang va shu manzilni kiriting:
   `https://sizning-nomingiz.onrender.com/create`
4. Tugma nomini kiriting, masalan: `Taklifnoma yaratish`

Endi botingizga kirgan har bir kishi pastdagi menyu tugmasi orqali
to'g'ridan-to'g'ri taklifnoma yaratish formasini ochadi.

## 3. Qanday ishlaydi

- **Yaratish:** `/create` sahifasida forma to'ldiriladi → yuboriladi →
  ikkita havola qaytadi: mehmonlar uchun (`/t/slug`) va tahrirlash uchun
  (`/edit/slug?token=...`)
- **Tahrirlash havolasini albatta saqlab qo'ying** — u yo'qolsa, o'sha
  taklifnomani boshqa tahrirlab bo'lmaydi (baza ichida qayta ko'rish mumkin
  bo'lsa ham, xavfsizlik uchun token qayta ko'rsatilmaydi)
- **RSVP:** mehmon "Ha/Yo'q" tugmasini bosganda, taklifnomada ko'rsatilgan
  `telegram_chat_id`ga bot orqali xabar boradi

## 4. Har bir mijoz uchun alohida RSVP xabarlari

Forma to'ldirilayotganda "RSVP xabarlari qayerga kelsin?" maydoniga o'sha
mijozning (yoki sizning) Telegram **chat_id** raqami kiritiladi. Buni olish
uchun avvalgi suhbatimizda ko'rsatilgandek:
`https://api.telegram.org/bot<TOKEN>/getUpdates`

## 5. Lokal test qilish (kompyuteringizda)

```bash
npm install
BOT_TOKEN=sizning_tokeningiz npm start
```

Keyin brauzerda `http://localhost:3000/create` ni oching.

## Fayllar tuzilishi

```
server.js        — asosiy server va API'lar
db.js             — SQLite baza sozlamalari
templates.js      — taklifnoma HTML shablonlari (4 uslub)
public/app.html   — Mini App forma (yaratish + tahrirlash)
public/uploads/   — yuklangan rasmlar shu yerda saqlanadi
data/app.db       — SQLite bazasi (avtomatik yaratiladi)
```
