const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const fetch = require('node-fetch');
const { nanoid } = require('nanoid');
const db = require('./db');
const { generateInviteHtml, THEMES } = require('./templates');

const app = express();
const PORT = process.env.PORT || 3000;
const BOT_TOKEN = process.env.BOT_TOKEN || ''; // BotFather'dan olingan token, Render'da Environment Variable sifatida qo'yiladi

// --- Upload sozlamalari (rasm yuklash) ---
const uploadsDir = path.join(__dirname, 'public', 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });
const upload = multer({
  storage: multer.diskStorage({
    destination: uploadsDir,
    filename: (req, file, cb) => cb(null, nanoid(10) + path.extname(file.originalname))
  }),
  limits: { fileSize: 8 * 1024 * 1024 }
});

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function humanDate(iso){
  try{
    const d = new Date(iso);
    const months = ['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'];
    return `${d.getFullYear()}-yil ${d.getDate()}-${months[d.getMonth()]}, soat ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
  }catch(e){ return iso; }
}

// --- Mini App: yaratish formasi ---
app.get('/create', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

// --- Taklifnoma yaratish ---
app.post('/api/invitations', upload.fields([
  { name: 'photo1', maxCount: 1 }, { name: 'photo2', maxCount: 1 }, { name: 'photo3', maxCount: 1 }
]), (req, res) => {
  const b = req.body;
  const slug = (b.slug || `${b.groom_name}-${b.bride_name}`)
    .toLowerCase().trim().replace(/[^a-z0-9\-]+/g, '-').replace(/-+/g, '-') + '-' + nanoid(5);
  const editToken = nanoid(24);
  const photoPath = f => f && f[0] ? `/uploads/${f[0].filename}` : '';

  db.prepare(`INSERT INTO invitations
    (slug, edit_token, theme, groom_name, bride_name, parent_names, event_date,
     venue_name, venue_map_link, phone, telegram_chat_id, telegram_group_link, photo1, photo2, photo3)
    VALUES (@slug,@edit_token,@theme,@groom_name,@bride_name,@parent_names,@event_date,
     @venue_name,@venue_map_link,@phone,@telegram_chat_id,@telegram_group_link,@photo1,@photo2,@photo3)`
  ).run({
    slug, edit_token: editToken,
    theme: b.theme || 'milliy',
    groom_name: b.groom_name, bride_name: b.bride_name,
    parent_names: b.parent_names || '', event_date: b.event_date,
    venue_name: b.venue_name || '', venue_map_link: b.venue_map_link || '',
    phone: b.phone || '', telegram_chat_id: b.telegram_chat_id || '',
    telegram_group_link: b.telegram_group_link || '',
    photo1: photoPath(req.files?.photo1), photo2: photoPath(req.files?.photo2), photo3: photoPath(req.files?.photo3)
  });

  res.json({
    slug,
    view_url: `${req.protocol}://${req.get('host')}/t/${slug}`,
    edit_url: `${req.protocol}://${req.get('host')}/edit/${slug}?token=${editToken}`
  });
});

// --- Tahrirlash formasi (token orqali himoyalangan) ---
app.get('/edit/:slug', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'app.html'));
});

app.get('/api/invitations/:slug', (req, res) => {
  const inv = db.prepare('SELECT * FROM invitations WHERE slug = ?').get(req.params.slug);
  if (!inv || inv.edit_token !== req.query.token) return res.status(403).json({ error: 'forbidden' });
  res.json(inv);
});

app.put('/api/invitations/:slug', upload.fields([
  { name: 'photo1', maxCount: 1 }, { name: 'photo2', maxCount: 1 }, { name: 'photo3', maxCount: 1 }
]), (req, res) => {
  const inv = db.prepare('SELECT * FROM invitations WHERE slug = ?').get(req.params.slug);
  if (!inv || inv.edit_token !== req.query.token) return res.status(403).json({ error: 'forbidden' });
  const b = req.body;
  const photoPath = (f, old) => f && f[0] ? `/uploads/${f[0].filename}` : old;

  db.prepare(`UPDATE invitations SET theme=@theme, groom_name=@groom_name, bride_name=@bride_name,
    parent_names=@parent_names, event_date=@event_date, venue_name=@venue_name, venue_map_link=@venue_map_link,
    phone=@phone, telegram_chat_id=@telegram_chat_id, telegram_group_link=@telegram_group_link,
    photo1=@photo1, photo2=@photo2, photo3=@photo3 WHERE slug=@slug`
  ).run({
    slug: inv.slug, theme: b.theme || inv.theme,
    groom_name: b.groom_name || inv.groom_name, bride_name: b.bride_name || inv.bride_name,
    parent_names: b.parent_names ?? inv.parent_names, event_date: b.event_date || inv.event_date,
    venue_name: b.venue_name ?? inv.venue_name, venue_map_link: b.venue_map_link ?? inv.venue_map_link,
    phone: b.phone ?? inv.phone, telegram_chat_id: b.telegram_chat_id ?? inv.telegram_chat_id,
    telegram_group_link: b.telegram_group_link ?? inv.telegram_group_link,
    photo1: photoPath(req.files?.photo1, inv.photo1), photo2: photoPath(req.files?.photo2, inv.photo2),
    photo3: photoPath(req.files?.photo3, inv.photo3)
  });
  res.json({ ok: true });
});

// --- Ommaviy taklifnoma sahifasi ---
app.get('/t/:slug', (req, res) => {
  const inv = db.prepare('SELECT * FROM invitations WHERE slug = ?').get(req.params.slug);
  if (!inv) return res.status(404).send('Taklifnoma topilmadi.');
  inv.event_date_human = humanDate(inv.event_date);
  res.send(generateInviteHtml(inv));
});

// --- RSVP qabul qilish va botga yuborish ---
app.post('/api/rsvp/:slug', async (req, res) => {
  const inv = db.prepare('SELECT * FROM invitations WHERE slug = ?').get(req.params.slug);
  if (!inv) return res.status(404).json({ error: 'not found' });
  const { guest_name, response } = req.body;
  db.prepare('INSERT INTO rsvps (slug, guest_name, response) VALUES (?,?,?)').run(inv.slug, guest_name || '', response);

  if (BOT_TOKEN && inv.telegram_chat_id) {
    const label = response === 'yes' ? "✅ TO'YGA BORADI" : "❌ KELA OLMAYDI";
    const text = `${inv.groom_name} & ${inv.bride_name} taklifnomasi\nMehmon: ${guest_name || 'Ism kiritilmagan'}\n${label}`;
    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: inv.telegram_chat_id, text })
      });
    } catch (e) { console.error('Telegram yuborish xatosi:', e.message); }
  }
  res.json({ ok: true });
});

app.get('/', (req, res) => res.redirect('/create'));

app.listen(PORT, () => console.log(`Server ${PORT}-portda ishga tushdi`));
