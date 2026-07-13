// Har bir uslub uchun rang/shrift sozlamalari
const THEMES = {
  milliy: {
    label: "Milliy/An'anaviy",
    cream: "#FBF3E2", maroon: "#7C2029", maroonDark: "#5A1620",
    gold: "#C79A34", goldLight: "#E7C878", teal: "#1F5C4F", ink: "#2B2119",
    displayFont: "'Cormorant Garamond', serif", scriptFont: "'Marck Script', cursive"
  },
  minimalist: {
    label: "Zamonaviy minimalist",
    cream: "#FAFAF8", maroon: "#2E2E2E", maroonDark: "#181818",
    gold: "#9B9B93", goldLight: "#D8D8D2", teal: "#4A4A45", ink: "#1E1E1E",
    displayFont: "'Cormorant Garamond', serif", scriptFont: "'Cormorant Garamond', serif"
  },
  classic: {
    label: "Nafis/klassik (oq-oltin)",
    cream: "#FFFDF8", maroon: "#8A6D1F", maroonDark: "#5F4A12",
    gold: "#D4AF37", goldLight: "#F0DFA0", teal: "#8A6D1F", ink: "#2B2519",
    displayFont: "'Cormorant Garamond', serif", scriptFont: "'Marck Script', cursive"
  },
  romantic: {
    label: "Romantik (gullar, pastel)",
    cream: "#FFF6F6", maroon: "#C7708A", maroonDark: "#9C4F66",
    gold: "#E3A6B5", goldLight: "#F3D3DC", teal: "#8A9E7E", ink: "#3A2C2F",
    displayFont: "'Cormorant Garamond', serif", scriptFont: "'Marck Script', cursive"
  }
};

function esc(s=''){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function generateInviteHtml(inv, botUsername){
  const t = THEMES[inv.theme] || THEMES.milliy;
  const photos = [inv.photo1, inv.photo2, inv.photo3].filter(Boolean);
  const g = (i, icon) => photos[i]
    ? `<img src="${esc(photos[i])}" alt="">`
    : `<div class="g-placeholder"><span class="g-icon">${icon}</span>Rasm</div>`;

  return `<!DOCTYPE html>
<html lang="uz">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(inv.groom_name)} va ${esc(inv.bride_name)} — To'y taklifnomasi</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,500&family=Marck+Script&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
  :root{ --cream:${t.cream}; --maroon:${t.maroon}; --maroon-dark:${t.maroonDark};
    --gold:${t.gold}; --gold-light:${t.goldLight}; --teal:${t.teal}; --ink:${t.ink}; }
  *{margin:0;padding:0;box-sizing:border-box;}
  body{background:var(--cream);color:var(--ink);font-family:'Montserrat',sans-serif;overflow-x:hidden;}
  .wrap{max-width:520px;margin:0 auto;padding:48px 24px 100px;}
  .hero{text-align:center;}
  .eyebrow{font-size:12px;letter-spacing:5px;text-transform:uppercase;color:var(--maroon);font-weight:600;}
  .names{font-family:${t.displayFont};font-size:44px;font-weight:600;color:var(--maroon-dark);line-height:1.15;margin-top:14px;}
  .amp{display:block;font-family:${t.scriptFont};font-size:28px;color:var(--gold);margin:6px 0;}
  .parents-line{margin-top:22px;font-size:14px;line-height:1.7;opacity:0.85;}
  .parents-names{font-family:${t.displayFont};font-style:italic;font-size:19px;color:var(--teal);}
  .gallery{margin:40px 0 0;display:grid;grid-template-columns:1.2fr 1fr;grid-template-rows:120px 120px;gap:10px;}
  .g-item{position:relative;border-radius:14px;overflow:hidden;border:2px solid var(--gold-light);
    background:linear-gradient(135deg,var(--gold-light),var(--cream));display:flex;align-items:center;justify-content:center;}
  .g-item img{width:100%;height:100%;object-fit:cover;display:block;}
  .g-item.tall{grid-row:span 2;}
  .g-placeholder{text-align:center;color:var(--maroon);opacity:0.55;font-size:11px;}
  .g-placeholder .g-icon{font-size:22px;display:block;margin-bottom:4px;}
  .arch{margin:40px auto 0;max-width:420px;background:#fff;border:1px solid var(--gold-light);
    border-radius:20px;padding:36px 26px;box-shadow:0 10px 30px rgba(0,0,0,0.06);}
  .arch-label{text-align:center;font-size:12px;letter-spacing:3px;text-transform:uppercase;color:var(--maroon);font-weight:600;margin-bottom:16px;}
  .countdown{display:flex;justify-content:center;gap:12px;margin:6px 0 24px;}
  .cd-box{background:var(--maroon);color:var(--cream);border-radius:10px;width:62px;padding:10px 0;text-align:center;}
  .cd-num{font-family:${t.displayFont};font-size:24px;font-weight:600;}
  .cd-label{font-size:9px;letter-spacing:1px;text-transform:uppercase;opacity:0.8;}
  .detail-row{display:flex;gap:14px;padding:14px 0;border-bottom:1px dashed rgba(0,0,0,0.1);}
  .detail-row:last-child{border-bottom:none;}
  .detail-icon{width:32px;height:32px;flex-shrink:0;border-radius:50%;background:var(--teal);
    display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;}
  .detail-title{font-size:11px;text-transform:uppercase;letter-spacing:1.5px;color:var(--maroon);font-weight:600;margin-bottom:3px;}
  .detail-value{font-size:16px;font-weight:500;}
  .map-btn{display:block;text-align:center;text-decoration:none;margin-top:8px;padding:11px 16px;
    border-radius:30px;font-size:13px;font-weight:600;background:var(--teal);color:#fff;}
  .rsvp-card{margin:28px auto 0;max-width:420px;background:#fff;border:1px solid var(--gold-light);border-radius:16px;padding:24px;text-align:center;}
  .rsvp-input{width:100%;padding:11px 14px;border-radius:10px;border:1px solid var(--gold-light);font-size:14px;margin-bottom:12px;background:var(--cream);color:var(--ink);}
  .rsvp-choices{display:flex;gap:10px;}
  .rsvp-choice{flex:1;padding:12px 8px;border-radius:10px;border:1.5px solid var(--gold-light);background:#fff;font-size:13px;font-weight:600;cursor:pointer;}
  .rsvp-choice.yes.active{background:var(--teal);color:#fff;border-color:var(--teal);}
  .rsvp-choice.no.active{background:var(--maroon);color:var(--cream);border-color:var(--maroon);}
  .rsvp-send{display:block;width:100%;margin-top:12px;padding:13px;border:none;border-radius:30px;background:var(--gold);color:#fff;font-weight:600;cursor:pointer;}
  .rsvp-result{margin-top:12px;font-size:13px;font-weight:500;display:none;}
  .wishes-card{margin:20px auto 0;max-width:420px;text-align:center;background:linear-gradient(135deg,var(--maroon),var(--maroon-dark));border-radius:16px;padding:26px;color:var(--cream);}
  .tg-btn{display:inline-flex;gap:8px;text-decoration:none;background:var(--gold);color:#fff;padding:12px 22px;border-radius:30px;font-size:13px;font-weight:600;margin-top:12px;}
  .footer-line{text-align:center;margin-top:36px;font-family:${t.displayFont};font-style:italic;font-size:15px;color:var(--maroon-dark);opacity:0.9;}
</style>
</head>
<body>
<div class="wrap">
  <div class="hero">
    <div class="eyebrow">To'y taklifnomasi</div>
    <div class="names">${esc(inv.groom_name)}<span class="amp">va</span>${esc(inv.bride_name)}</div>
    ${inv.parent_names ? `<div class="parents-line"><span class="parents-names">${esc(inv.parent_names)}</span> farzandlarining to'y marosimiga sizni taklif etadi</div>` : ''}
  </div>

  <div class="gallery">
    <div class="g-item tall">${g(0,'📷')}</div>
    <div class="g-item">${g(1,'💍')}</div>
    <div class="g-item">${g(2,'🌸')}</div>
  </div>

  <div class="arch">
    <div class="arch-label">To'ygacha</div>
    <div class="countdown" id="countdown">
      <div class="cd-box"><div class="cd-num" id="cd-days">00</div><div class="cd-label">kun</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-hours">00</div><div class="cd-label">soat</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-mins">00</div><div class="cd-label">daqiqa</div></div>
      <div class="cd-box"><div class="cd-num" id="cd-secs">00</div><div class="cd-label">soniya</div></div>
    </div>
    <div class="detail-row">
      <div class="detail-icon">📅</div>
      <div><div class="detail-title">Sana va vaqt</div><div class="detail-value">${esc(inv.event_date_human)}</div></div>
    </div>
    ${inv.venue_name ? `
    <div class="detail-row">
      <div class="detail-icon">📍</div>
      <div style="flex:1"><div class="detail-title">Manzil</div><div class="detail-value">${esc(inv.venue_name)}</div>
        ${inv.venue_map_link ? `<a class="map-btn" href="${esc(inv.venue_map_link)}" target="_blank" rel="noopener">Xaritada ko'rish</a>` : ''}
      </div>
    </div>` : ''}
    ${inv.phone ? `
    <div class="detail-row">
      <div class="detail-icon">📞</div>
      <div><div class="detail-title">Aloqa uchun</div><div class="detail-value">${esc(inv.phone)}</div></div>
    </div>` : ''}
  </div>

  <div class="rsvp-card">
    <div class="arch-label">Kelishingizni tasdiqlang</div>
    <input type="text" class="rsvp-input" id="guestName" placeholder="Ismingiz">
    <div class="rsvp-choices">
      <button class="rsvp-choice yes" id="rsvpYes" type="button">✅ Albatta boraman</button>
      <button class="rsvp-choice no" id="rsvpNo" type="button">❌ Kela olmayman</button>
    </div>
    <button class="rsvp-send" id="rsvpSend" type="button">Yuborish</button>
    <div class="rsvp-result" id="rsvpResult"></div>
  </div>

  ${inv.telegram_group_link ? `
  <div class="wishes-card">
    <div class="arch-label">Tilaklar</div>
    <div>Iliq tilaklaringizni qoldiring va yangiliklardan xabardor bo'ling</div>
    <a class="tg-btn" href="${esc(inv.telegram_group_link)}" target="_blank" rel="noopener">✈️ Telegram guruhga qo'shilish</a>
  </div>` : ''}

  <div class="footer-line">"Baxtli oila — ikki qalbning bir yo'lda birlashuvi"</div>
</div>

<script>
  const target = new Date(${JSON.stringify(inv.event_date)});
  function tick(){
    let diff = target - new Date(); if(diff<0) diff=0;
    document.getElementById('cd-days').textContent = String(Math.floor(diff/86400000)).padStart(2,'0');
    document.getElementById('cd-hours').textContent = String(Math.floor(diff/3600000)%24).padStart(2,'0');
    document.getElementById('cd-mins').textContent = String(Math.floor(diff/60000)%60).padStart(2,'0');
    document.getElementById('cd-secs').textContent = String(Math.floor(diff/1000)%60).padStart(2,'0');
  }
  tick(); setInterval(tick,1000);

  let choice=null;
  const yesBtn=document.getElementById('rsvpYes'), noBtn=document.getElementById('rsvpNo');
  const sendBtn=document.getElementById('rsvpSend'), result=document.getElementById('rsvpResult');
  const nameInput=document.getElementById('guestName');
  yesBtn.onclick=()=>{choice='yes';yesBtn.classList.add('active');noBtn.classList.remove('active');};
  noBtn.onclick=()=>{choice='no';noBtn.classList.add('active');yesBtn.classList.remove('active');};
  sendBtn.onclick=async ()=>{
    const name=nameInput.value.trim();
    if(!choice){ result.style.display='block'; result.textContent='Iltimos, javobingizni tanlang.'; return; }
    try{
      await fetch('/api/rsvp/${esc(inv.slug)}', {
        method:'POST', headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ guest_name: name, response: choice })
      });
    }catch(e){}
    result.style.display='block';
    result.textContent = choice==='yes'
      ? (name? name+', r':'R')+"ahmat! Sizni to'yimizda kutamiz 🎉"
      : (name? name+', t':'T')+"ushunarli, sizni sog'inib qolamiz 💐";
    sendBtn.disabled=true; sendBtn.textContent='Yuborildi ✓';
  };
</script>
</body>
</html>`;
}

module.exports = { THEMES, generateInviteHtml, esc };
