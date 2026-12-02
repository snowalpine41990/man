const express = require('express');
const app = express();
app.use(express.json());

// ============================================================
//  ⚙️  CONFIGURATION — ALL SETTINGS IN ONE PLACE
// ============================================================
const CONFIG = {
  // --- Telegram (visitor notifications) ---
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || 'YOUR_BOT_TOKEN_HERE',
  TELEGRAM_CHAT_ID:   process.env.TELEGRAM_CHAT_ID   || 'YOUR_CHAT_ID_HERE',

  // --- Access / redirect (the ONLY code + target) ---
  CORRECT_CODE: '2027896',
  TARGET_URL:   'https://12344444.com/',

  // --- Bidding ---
  biddingDays: 14,                  // Number of bidding days
  bidStart: '2026-12-01T09:08:00',  // Bidding start (interpreted in timeZone)
  timeZone: 'America/Chicago',      // Clock & date timezone

  // --- Marquee ---
  tickerSpeed: 35,                  // Marquee scroll duration (seconds)
  newsRefreshMinutes: 30,           // How often the news list rotates
  news: [
    'CMHC RFP 248395 — Bid documents now available for authorized contractors.',
    'Infrastructure tender window opens December 1, 2026 at 09:08 CST.',
    'All submissions must be received before the countdown expires.',
    'Site visits can be scheduled through the procurement office.',
    'Bonding and insurance certificates required with final submission.'
  ],

  // --- Branding / content ---
  constructionImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80',
  projectReference: '248395',
  accessCode: '2027896'
};

// ============================================================
//  📨  TELEGRAM HELPER
// ============================================================
async function notifyTelegram(text) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = CONFIG;
  if (!token || !chatId || token === 'YOUR_BOT_TOKEN_HERE' || chatId === 'YOUR_CHAT_ID_HERE') return;
  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'Markdown' })
    });
  } catch (err) {
    console.error('Telegram notify failed:', err.message);
  }
}

function clientIp(req) {
  return (req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown')
    .toString().split(',')[0].trim();
}

// ============================================================
//  🖥️  HTML TEMPLATE
// ============================================================
function renderHTML(cfg) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="Tender Invite - Authorized access only">
<title>Protected document</title>
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --primary:#0f4c81;--primary-dark:#0a3559;--primary-light:#1e6ba8;
  --accent:#f59e0b;--accent-dark:#d97706;
  --text-dark:#1a202c;--text-muted:#64748b;
  --border:#cbd5e1;--bg-soft:#f8fafc;
}
body{font-family:'Inter',-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;height:100vh;overflow:hidden;background:#0a3559}
.container{display:flex;height:100vh}

/* ---------- LEFT ---------- */
.image-section{flex:1;position:relative;
  background:linear-gradient(135deg,rgba(15,76,129,.55) 0%,rgba(10,53,89,.94) 100%),
             url('${cfg.constructionImage}');
  background-size:cover;background-position:center;
  display:flex;flex-direction:column;justify-content:space-between;
  padding:40px;color:#fff;overflow:hidden}
.image-section::before{content:'';position:absolute;inset:0;
  background:radial-gradient(circle at 20% 30%,rgba(245,158,11,.08) 0%,transparent 40%),
             radial-gradient(circle at 80% 70%,rgba(30,107,168,.15) 0%,transparent 40%);
  pointer-events:none}
.brand{position:relative;z-index:2;display:flex;align-items:center;gap:12px;animation:fadeInDown .8s ease}
.brand-icon{width:44px;height:44px;background:rgba(255,255,255,.15);backdrop-filter:blur(10px);
  border:1px solid rgba(255,255,255,.2);border-radius:10px;display:flex;align-items:center;justify-content:center}
.brand-icon svg{width:22px;height:22px;fill:#fff}
.brand-name{font-size:16px;font-weight:600;letter-spacing:.02em}
.brand-tag{font-size:11px;font-weight:500;opacity:.7;text-transform:uppercase;letter-spacing:.15em;margin-top:2px}

.hero-content{position:relative;z-index:2;max-width:540px}
.pill{display:inline-flex;align-items:center;gap:8px;background:rgba(245,158,11,.15);
  color:#fbbf24;border:1px solid rgba(245,158,11,.3);padding:6px 14px;border-radius:100px;
  font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;margin-bottom:20px;
  backdrop-filter:blur(10px);animation:fadeInUp .8s ease .2s backwards}
.pill::before{content:'';width:6px;height:6px;background:#fbbf24;border-radius:50%;
  box-shadow:0 0 10px #fbbf24;animation:pulse 2s infinite}
.document-title{font-size:46px;font-weight:800;margin-bottom:16px;line-height:1.1;
  letter-spacing:-.02em;animation:fadeInUp .8s ease .3s backwards}
.document-title .accent{color:#fbbf24;display:block}
.document-description{font-size:16px;opacity:.85;line-height:1.6;margin-bottom:24px;
  max-width:460px;animation:fadeInUp .8s ease .4s backwards}

/* date / time / countdown */
.meta-row{display:flex;gap:22px;flex-wrap:wrap;margin-bottom:18px;
  animation:fadeInUp .8s ease .45s backwards}
.meta-item{display:flex;flex-direction:column;gap:3px}
.meta-label{font-size:10px;text-transform:uppercase;letter-spacing:.1em;opacity:.6;font-weight:600}
.meta-value{font-size:15px;font-weight:700;display:flex;align-items:center;gap:6px}
.meta-value svg{width:14px;height:14px;fill:#fbbf24}

.timer-box{background:rgba(245,158,11,.12);border:1px solid rgba(245,158,11,.3);
  border-radius:8px;padding:12px 16px;display:flex;align-items:center;gap:12px;
  margin-bottom:22px;animation:fadeInUp .8s ease .55s backwards}
.timer-box svg{width:18px;height:18px;fill:#fbbf24;flex-shrink:0}
.timer-label{font-size:11px;text-transform:uppercase;letter-spacing:.1em;opacity:.7;margin-bottom:2px}
.timer-value{font-size:16px;font-weight:700;color:#fbbf24;font-variant-numeric:tabular-nums;
  letter-spacing:.02em}
.timer-value span{color:#fff}

/* marquee */
.marquee-wrap{position:relative;z-index:2;margin-bottom:22px;overflow:hidden;
  border-top:1px solid rgba(255,255,255,.12);border-bottom:1px solid rgba(255,255,255,.12);
  padding:8px 0;animation:fadeInUp .8s ease .6s backwards}
.marquee{display:inline-block;white-space:nowrap;font-size:12px;font-weight:500;
  color:rgba(255,255,255,.85);animation:marquee ${cfg.tickerSpeed}s linear infinite}
.marquee span{margin-right:48px}
.marquee span::before{content:'●';color:#fbbf24;margin-right:10px;font-size:8px;vertical-align:middle}

.stats-row{display:flex;gap:28px;animation:fadeInUp .8s ease .65s backwards;flex-wrap:wrap}
.stat{padding-right:28px;border-right:1px solid rgba(255,255,255,.15)}
.stat:last-child{border-right:none;padding-right:0}
.stat-value{font-size:20px;font-weight:700;margin-bottom:2px}
.stat-label{font-size:11px;opacity:.65;text-transform:uppercase;letter-spacing:.08em}

.footer-info{position:relative;z-index:2;display:flex;gap:20px;font-size:12px;opacity:.75;
  animation:fadeIn .8s ease .75s backwards;flex-wrap:wrap}
.footer-info-item{display:flex;align-items:center;gap:7px}
.footer-info-item svg{width:14px;height:14px;fill:currentColor}

/* ---------- RIGHT ---------- */
.form-section{width:520px;background:#fff;padding:56px 52px;
  display:flex;flex-direction:column;justify-content:center;position:relative;overflow:hidden}
.form-section::before{content:'';position:absolute;top:0;right:0;width:200px;height:200px;
  background:radial-gradient(circle,rgba(15,76,129,.04) 0%,transparent 70%);pointer-events:none}
.form-section::after{content:'';position:absolute;bottom:0;left:0;width:250px;height:250px;
  background:radial-gradient(circle,rgba(245,158,11,.04) 0%,transparent 70%);pointer-events:none}

.form-header{margin-bottom:26px;position:relative;z-index:1;animation:fadeInRight .8s ease}
.form-eyebrow{display:inline-block;font-size:12px;font-weight:600;color:var(--primary);
  text-transform:uppercase;letter-spacing:.1em;margin-bottom:10px}
.form-title{font-size:29px;font-weight:800;color:var(--text-dark);margin-bottom:10px;
  letter-spacing:-.01em;line-height:1.2}
.form-subtitle{font-size:14px;color:var(--text-muted);line-height:1.5}
.form-description{background:var(--bg-soft);border-left:3px solid var(--accent);
  padding:13px 15px;border-radius:6px;font-size:13px;color:#475569;line-height:1.55;
  margin-bottom:22px;position:relative;z-index:1;animation:fadeInRight .8s ease .2s backwards}

.form-group{margin-bottom:18px;position:relative;z-index:1;
  animation:fadeInRight .8s ease .3s backwards}
.form-label{display:block;font-size:12px;font-weight:600;color:var(--text-dark);
  margin-bottom:7px;letter-spacing:.01em}
.input-wrapper{position:relative}
.input-icon{position:absolute;left:15px;top:50%;transform:translateY(-50%);
  width:18px;height:18px;fill:var(--text-muted);pointer-events:none;transition:fill .2s}
.form-input{width:100%;height:50px;padding:0 46px 0 42px;border:1.5px solid var(--border);
  border-radius:8px;font-size:15px;color:var(--text-dark);background:#fff;
  transition:all .2s;outline:none;font-family:inherit}
.form-input:hover{border-color:#94a3b8}
.form-input:focus{border-color:var(--primary);box-shadow:0 0 0 4px rgba(15,76,129,.08)}
.input-wrapper:focus-within .input-icon{fill:var(--primary)}
.form-input::placeholder{color:#94a3b8}
.toggle-visibility{position:absolute;right:13px;top:50%;transform:translateY(-50%);
  background:none;border:none;cursor:pointer;padding:4px;display:flex;
  align-items:center;justify-content:center}
.toggle-visibility svg{width:20px;height:20px;fill:var(--text-muted);transition:fill .2s}
.toggle-visibility:hover svg{fill:var(--primary)}

.submit-btn{width:100%;height:50px;background:linear-gradient(135deg,var(--primary) 0%,var(--primary-dark) 100%);
  color:#fff;border:none;border-radius:8px;font-size:15px;font-weight:600;cursor:pointer;
  transition:all .25s;margin-top:6px;position:relative;z-index:1;display:flex;
  align-items:center;justify-content:center;gap:10px;letter-spacing:.01em;
  box-shadow:0 4px 12px rgba(15,76,129,.2);animation:fadeInRight .8s ease .4s backwards;
  text-decoration:none}
.submit-btn svg{width:18px;height:18px;fill:#fff;transition:transform .2s}
.submit-btn:hover{transform:translateY(-2px);box-shadow:0 8px 20px rgba(15,76,129,.35)}
.submit-btn:hover svg{transform:translateX(3px)}
.submit-btn:active{transform:translateY(0)}

.form-footer{margin-top:22px;display:flex;align-items:center;justify-content:center;
  gap:8px;font-size:12px;color:var(--text-muted);position:relative;z-index:1;
  animation:fadeInRight .8s ease .5s backwards}
.form-footer svg{width:14px;height:14px;fill:#22c55e}

.error-message{color:#dc2626;font-size:13px;margin-top:8px;min-height:20px;
  display:flex;align-items:center;gap:6px}

/* animations */
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes fadeInDown{from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeInUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeInRight{from{opacity:0;transform:translateX(20px)}to{opacity:1;transform:translateX(0)}}
@keyframes pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.6;transform:scale(1.2)}}
@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}

/* responsive */
@media (max-width:1100px){
  .form-section{width:460px;padding:48px 40px}
  .document-title{font-size:40px}
}
@media (max-width:960px){
  .image-section{display:none}
  .form-section{width:100%;padding:48px 32px}
}
@media (max-width:480px){
  .form-section{padding:32px 22px}
  .form-title{font-size:25px}
}
</style>
</head>
<body>
<div class="container">
  <!-- LEFT -->
  <div class="image-section">
    <div class="brand">
      <div class="brand-icon">
        <svg viewBox="0 0 24 24"><path d="M12 3l9 8h-3v9h-4v-6H10v6H6v-9H3l9-8z"/></svg>
      </div>
      <div>
        <div class="brand-name">Bid Invitation</div>
        <div class="brand-tag">Secure Portal</div>
      </div>
    </div>

    <div class="hero-content">
      <div class="pill">Protected Document</div>
      <h1 class="document-title">CMHC <br><span class="accent">RFP</span></h1>
      <p class="document-description">
        Secure access to your proposal documentation. Only authorized parties with valid credentials may view these records.
      </p>

      <div class="meta-row">
        <div class="meta-item">
          <div class="meta-label">Date</div>
          <div class="meta-value" id="live-date">
            <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
            <span>—</span>
          </div>
        </div>
        <div class="meta-item">
          <div class="meta-label">Current time</div>
          <div class="meta-value" id="live-clock">
            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
            <span>—</span>
          </div>
        </div>
      </div>

      <div class="timer-box">
        <svg viewBox="0 0 24 24"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>
        <div>
          <div class="timer-label">Bidding Timer</div>
          <div class="timer-value" id="countdown"><span>—</span></div>
        </div>
      </div>

      <div class="stats-row">
        <div class="stat">
          <div class="stat-value">${cfg.projectReference}</div>
          <div class="stat-label">Reference</div>
        </div>
        <div class="stat">
          <div class="stat-value">${cfg.accessCode}</div>
          <div class="stat-label">Access Code</div>
        </div>
        <div class="stat">
          <div class="stat-value">BID</div>
          <div class="stat-label">Status</div>
        </div>
      </div>
    </div>

    <div class="marquee-wrap">
      <div class="marquee" id="marquee">
        ${cfg.news.map(n => `<span>${n}</span>`).join('')}
        ${cfg.news.map(n => `<span>${n}</span>`).join('')}
      </div>
    </div>

    <div class="footer-info">
      <div class="footer-info-item">
        <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-1 16l-4-4 1.41-1.41L11 14.17l6.59-6.59L19 9l-8 8z"/></svg>
        <span>256-bit Encrypted</span>
      </div>
      <div class="footer-info-item">
        <svg viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6z"/></svg>
        <span>Secure Access</span>
      </div>
    </div>
  </div>

  <!-- RIGHT -->
  <div class="form-section">
    <div class="form-header">
      <span class="form-eyebrow">Authorized Access Only</span>
      <h2 class="form-title">Enter the password to view</h2>
      <p class="form-subtitle">This document requires a valid access code to proceed. Your Access Code: ${cfg.accessCode}</p>
    </div>

    <div class="form-description">
      This file is locked for client review. Enter the password you were given to open the document securely.
    </div>

    <form id="access-form">
      <div class="form-group">
        <label class="form-label" for="access-code">DOCUMENT PASSWORD</label>
        <div class="input-wrapper">
          <input type="password" id="access-code" class="form-input"
                 placeholder="Enter access code" autocomplete="off" required>
          <svg class="input-icon" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10z"/></svg>
          <button type="button" class="toggle-visibility" aria-label="Toggle password visibility">
            <svg viewBox="0 0 24 24" id="eye-icon"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
          </button>
        </div>
        <div class="error-message" id="error-message"></div>
      </div>

      <button type="submit" class="submit-btn">Unlock Document
        <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
      </button>
    </form>

    <p class="form-footer">
      <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
      The file stays on this page until it is unlocked
    </p>
  </div>
</div>

<script>
  // ---- Password visibility ----
  (function(){
    const btn = document.querySelector('.toggle-visibility');
    const input = document.getElementById('access-code');
    if (btn) btn.addEventListener('click', () => {
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  })();

  // ---- Live date & clock (timeZone from server) ----
  const TZ = ${JSON.stringify(cfg.timeZone)};
  function fmtDate(d){
    return new Intl.DateTimeFormat('en-US',
      {weekday:'long',year:'numeric',month:'long',day:'numeric',timeZone:TZ}).format(d);
  }
  function fmtClock(d){
    return new Intl.DateTimeFormat('en-US',
      {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true,timeZone:TZ}).format(d);
  }
  function updateClock(){
    const now = new Date();
    const dEl = document.getElementById('live-date').querySelector('span');
    const cEl = document.getElementById('live-clock').querySelector('span');
    if (dEl) dEl.textContent = fmtDate(now);
    if (cEl) cEl.textContent = fmtClock(now);
  }
  updateClock(); setInterval(updateClock, 1000);

  // ---- Countdown ----
  const BID_START = new Date(${JSON.stringify(cfg.bidStart)}).getTime();
  const END = BID_START + ${cfg.biddingDays} * 24 * 60 * 60 * 1000;
  function updateCountdown(){
    const el = document.getElementById('countdown');
    if (!el) return;
    const diff = END - Date.now();
    if (diff <= 0) { el.innerHTML = '<span>Bidding closed</span>'; return; }
    const s = Math.floor(diff/1000);
    const d = Math.floor(s/86400);
    const h = Math.floor((s%86400)/3600);
    const m = Math.floor((s%3600)/60);
    const sec = s%60;
    el.innerHTML = '<span>' + d + 'd ' + String(h).padStart(2,'0') + 'h ' +
                   String(m).padStart(2,'0') + 'm ' + String(sec).padStart(2,'0') + 's</span>';
  }
  updateCountdown(); setInterval(updateCountdown, 1000);

  // ---- Rotate news every N minutes ----
  const NEWS_REFRESH_MS = ${cfg.newsRefreshMinutes} * 60 * 1000;
  let newsIdx = 0;
  const newsItems = ${JSON.stringify(cfg.news)};
  setInterval(() => {
    const wrap = document.getElementById('marquee');
    if (!wrap || !newsItems.length) return;
    newsIdx = (newsIdx + 1) % newsItems.length;
    const rotated = newsItems.slice(newsIdx).concat(newsItems.slice(0, newsIdx));
    wrap.innerHTML = rotated.map(n => '<span>'+n+'</span>').join('') +
                     rotated.map(n => '<span>'+n+'</span>').join('');
  }, NEWS_REFRESH_MS);

  // ---- Form submit ----
  document.getElementById('access-form').addEventListener('submit', async function(e){
    e.preventDefault();
    const code = document.getElementById('access-code').value;
    const errorDiv = document.getElementById('error-message');
    errorDiv.textContent = 'Verifying...';
    try {
      const res = await fetch('/verify', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (data.success) {
        window.location.replace(data.redirectUrl);
      } else {
        errorDiv.textContent = data.message;
      }
    } catch (err) {
      errorDiv.textContent = 'Connection error.';
    }
  });
</script>
</body>
</html>`;
}

// ============================================================
//  🛠️  ROUTES
// ============================================================

// Serve HTML + notify you of every page visit
app.get('/', async (req, res) => {
  const ip = clientIp(req);
  const ua = req.headers['user-agent'] || 'unknown';
  await notifyTelegram(
    `👀 *NEW VISITOR*\nIP: ${ip}\nUA: ${ua.slice(0,120)}`
  );
  res.send(renderHTML(CONFIG));
});

// Verify code + notify (correct & wrong)
app.post('/verify', async (req, res) => {
  const { code } = req.body;
  const ip = clientIp(req);
  const linkId = req.query.id || 'unknown';

  if (code === CONFIG.CORRECT_CODE) {
    await notifyTelegram(
      `✅ *DOCUMENT UNLOCKED*\nLink ID: ${linkId}\nIP: ${ip}\nCode: ${code}`
    );
    return res.json({ success: true, redirectUrl: CONFIG.TARGET_URL });
  }

  await notifyTelegram(
    `❌ *WRONG CODE ATTEMPT*\nLink ID: ${linkId}\nIP: ${ip}\nTried: ${code}`
  );
  return res.status(401).json({ success: false, message: 'That access code is incorrect. Try again.' });
});

// Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
