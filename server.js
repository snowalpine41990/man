const express = require('express');
const app = express();
app.use(express.json());

// ==========================================
// ⚙️ CONFIGURATION - CHANGE THESE TO YOUR LIKING
// ==========================================
const CONFIG = {
  // Telegram Alerts (Put your details here)
  TELEGRAM_BOT_TOKEN: process.env.TELEGRAM_BOT_TOKEN || '9153285276:AAEmDSgTZfHTGAKFMElZr-iWUCfLCu-37Q8',
  TELEGRAM_CHAT_ID: process.env.TELEGRAM_CHAT_ID || '8726000240',
  
  // The ONLY Code and Redirect URL
  CORRECT_CODE: '2027896',
  TARGET_URL: 'https://12344444.com/',
  
  // Bidding Settings
  biddingDays: 14,
  bidStart: '2026-12-01T09:08:00',
  timeZone: 'America/Chicago',
  
  // Marquee
  tickerSpeed: 35,
  newsRefreshMinutes: 30,
  news: [
    'CMHC RFP 248395 — Bid documents now available for authorized contractors.',
    'Infrastructure tender window opens December 1, 2026 at 09:08 CST.',
    'All submissions must be received before the countdown expires.',
    'Site visits can be scheduled through the procurement office.',
    'Bonding and insurance certificates required with final submission.'
  ],
  
  // Branding
  constructionImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80',
  projectReference: '248395',
  accessCode: '2027896'
};

// ==========================================
// 📨 TELEGRAM NOTIFICATION HELPER
// ==========================================
async function sendTelegramAlert(message) {
  const token = CONFIG.TELEGRAM_BOT_TOKEN;
  const chatId = CONFIG.TELEGRAM_CHAT_ID;
  
  if (!token || !chatId || token === 'YOUR_BOT_TOKEN_HERE') return;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text: message, parse_mode: 'Markdown' })
    });
  } catch (err) {
    console.error('Telegram error:', err.message);
  }
}

// ==========================================
// YOUR HTML (Paste your exact HTML here)
// ==========================================
const myHTML = `
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Tender Invite - Authorized access only">
  <title>Protected document</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    :root {
      --slate: #1e293b;
      --slate-dark: #0f172a;
      --amber: #f59e0b;
      --amber-dark: #d97706;
      --text: #1a202c;
      --muted: #64748b;
      --border: #cbd5e1;
      --bg-soft: #f8fafc;
    }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      height: 100vh; overflow: hidden; background: var(--slate-dark);
    }
    .container { display: flex; height: 100vh; }

    /* Left Side */
    .image-section {
      flex: 1; position: relative;
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.6) 0%, rgba(30, 41, 59, 0.95) 100%), url('${CONFIG.constructionImage}');
      background-size: cover; background-position: center;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 40px; color: white; overflow: hidden;
    }
    .image-section::before {
      content: ''; position: absolute; inset: 0;
      background: radial-gradient(circle at 20% 30%, rgba(245, 158, 11, 0.1) 0%, transparent 40%),
                  radial-gradient(circle at 80% 70%, rgba(56, 189, 248, 0.12) 0%, transparent 40%);
      pointer-events: none;
    }
    .brand { position: relative; z-index: 2; display: flex; align-items: center; gap: 12px; }
    .brand-icon {
      width: 44px; height: 44px; background: rgba(255,255,255,0.12); backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.18); border-radius: 10px; display: flex; align-items: center; justify-content: center;
    }
    .brand-icon svg { width: 22px; height: 22px; fill: white; }
    .brand-name { font-size: 15px; font-weight: 600; letter-spacing: 0.02em; }
    .brand-tag { font-size: 10px; font-weight: 500; opacity: 0.65; text-transform: uppercase; letter-spacing: 0.15em; margin-top: 2px; }

    .hero-content { position: relative; z-index: 2; max-width: 520px; }
    .pill {
      display: inline-flex; align-items: center; gap: 8px; background: rgba(245, 158, 11, 0.15);
      color: #fbbf24; border: 1px solid rgba(245, 158, 11, 0.3); padding: 5px 12px; border-radius: 100px;
      font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 18px;
      backdrop-filter: blur(10px);
    }
    .pill::before { content: ''; width: 6px; height: 6px; background: #fbbf24; border-radius: 50%; box-shadow: 0 0 10px #fbbf24; }
    .document-title { font-size: 44px; font-weight: 800; margin-bottom: 14px; line-height: 1.1; letter-spacing: -0.02em; }
    .document-title .accent { color: #fbbf24; display: block; }
    .document-description { font-size: 15px; opacity: 0.85; line-height: 1.6; margin-bottom: 26px; max-width: 430px; }

    .meta-row { display: flex; gap: 26px; margin-bottom: 22px; flex-wrap: wrap; }
    .meta-item { display: flex; flex-direction: column; gap: 4px; }
    .meta-label { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; opacity: 0.6; font-weight: 600; }
    .meta-value { font-size: 15px; font-weight: 700; display: flex; align-items: center; gap: 6px; }
    .meta-value svg { width: 14px; height: 14px; fill: #fbbf24; }

    .timer-box {
      background: rgba(245, 158, 11, 0.12); border: 1px solid rgba(245, 158, 11, 0.3);
      border-radius: 8px; padding: 10px 14px; display: flex; align-items: center; gap: 10px; margin-bottom: 26px;
    }
    .timer-box svg { width: 16px; height: 16px; fill: #fbbf24; }
    .timer-text { font-size: 13px; font-weight: 600; color: #fbbf24; }
    .timer-text span { color: white; font-variant-numeric: tabular-nums; }

    .stats-row { display: flex; gap: 28px; }
    .stat { padding-right: 28px; border-right: 1px solid rgba(255,255,255,0.15); }
    .stat:last-child { border-right: none; }
    .stat-value { font-size: 20px; font-weight: 700; margin-bottom: 2px; }
    .stat-label { font-size: 10px; opacity: 0.6; text-transform: uppercase; letter-spacing: 0.08em; }

    .marquee-wrap {
      position: relative; z-index: 2; margin: 20px 0; overflow: hidden;
      border-top: 1px solid rgba(255,255,255,0.15); border-bottom: 1px solid rgba(255,255,255,0.15); padding: 8px 0;
    }
    .marquee { display: inline-block; white-space: nowrap; font-size: 12px; font-weight: 500; color: rgba(255,255,255,0.85); animation: marquee ${CONFIG.tickerSpeed}s linear infinite; }
    .marquee span { margin-right: 40px; }
    .marquee span::before { content: '●'; color: #fbbf24; margin-right: 10px; font-size: 8px; vertical-align: middle; }

    .footer-info { position: relative; z-index: 2; display: flex; gap: 20px; font-size: 11px; opacity: 0.7; }
    .footer-info-item { display: flex; align-items: center; gap: 6px; }
    .footer-info-item svg { width: 13px; height: 13px; fill: currentColor; }

    /* Right Side */
    .form-section {
      width: 520px; background: white; padding: 56px 56px;
      display: flex; flex-direction: column; justify-content: center; position: relative; overflow: hidden;
    }
    .form-section::before { content: ''; position: absolute; top: 0; right: 0; width: 180px; height: 180px; background: radial-gradient(circle, rgba(15, 23, 42, 0.05) 0%, transparent 70%); pointer-events: none; }
    .form-section::after { content: ''; position: absolute; bottom: 0; left: 0; width: 220px; height: 220px; background: radial-gradient(circle, rgba(245, 158, 11, 0.05) 0%, transparent 70%); pointer-events: none; }

    .form-header { margin-bottom: 24px; position: relative; z-index: 1; }
    .form-eyebrow { display: inline-block; font-size: 11px; font-weight: 600; color: var(--slate); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 10px; }
    .form-title { font-size: 28px; font-weight: 800; color: var(--text); margin-bottom: 8px; letter-spacing: -0.01em; line-height: 1.2; }
    .form-subtitle { font-size: 14px; color: var(--muted); line-height: 1.5; }
    .form-description { background: var(--bg-soft); border-left: 3px solid var(--amber); padding: 12px 14px; border-radius: 6px; font-size: 13px; color: #475569; line-height: 1.55; margin-bottom: 22px; position: relative; z-index: 1; }

    .form-group { margin-bottom: 16px; position: relative; z-index: 1; }
    .form-label { display: block; font-size: 12px; font-weight: 600; color: var(--text); margin-bottom: 6px; letter-spacing: 0.01em; }
    .input-wrapper { position: relative; }
    .input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); width: 17px; height: 17px; fill: var(--muted); pointer-events: none; }
    .form-input { width: 100%; height: 48px; padding: 0 44px 0 40px; border: 1.5px solid var(--border); border-radius: 8px; font-size: 14px; color: var(--text); background: white; outline: none; font-family: inherit; }
    .form-input:focus { border-color: var(--slate); box-shadow: 0 0 0 4px rgba(30, 41, 59, 0.08); }
    .form-input::placeholder { color: #94a3b8; }

    .toggle-visibility { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; padding: 4px; display: flex; align-items: center; justify-content: center; }
    .toggle-visibility svg { width: 18px; height: 18px; fill: var(--muted); }
    .toggle-visibility:hover svg { fill: var(--slate); }

    .submit-btn {
      width: 100%; height: 48px; background: linear-gradient(135deg, var(--amber) 0%, var(--amber-dark) 100%);
      color: white; border: none; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer;
      transition: all 0.25s; margin-top: 6px; position: relative; z-index: 1; display: flex; align-items: center; justify-content: center; gap: 10px;
      box-shadow: 0 4px 12px rgba(245, 158, 11, 0.25);
    }
    .submit-btn svg { width: 17px; height: 17px; fill: white; transition: transform 0.2s; }
    .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(245, 158, 11, 0.4); }
    .submit-btn:hover svg { transform: translateX(3px); }
    .submit-btn:active { transform: translateY(0); }

    .form-footer { margin-top: 22px; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 11px; color: var(--muted); position: relative; z-index: 1; }
    .form-footer svg { width: 14px; height: 14px; fill: #22c55e; }
    .error-message { color: #dc2626; font-size: 13px; margin-top: 8px; min-height: 20px; display: flex; align-items: center; gap: 6px; }

    @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

    @media (max-width: 1100px) { .form-section { width: 460px; padding: 48px 40px; } .document-title { font-size: 40px; } }
    @media (max-width: 960px) { .image-section { display: none; } .form-section { width: 100%; padding: 48px 32px; } }
  </style>
</head>
<body>
  <div class="container">
    <!-- Left Side -->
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
        <h1 class="document-title">CMHC <br> <span class="accent">RFP</span></h1>
        <p class="document-description">Secure access to your proposal documentation. Only authorized parties with valid credentials may view these records.</p>

        <div class="meta-row">
          <div class="meta-item">
            <div class="meta-label">Date</div>
            <div class="meta-value" id="live-date">
              <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
              <span>Loading...</span>
            </div>
          </div>
          <div class="meta-item">
            <div class="meta-label">Current time</div>
            <div class="meta-value" id="live-clock">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              <span>Loading...</span>
            </div>
          </div>
        </div>

        <div class="timer-box">
          <svg viewBox="0 0 24 24"><path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/></svg>
          <div class="timer-text">Bidding Timer | <span id="countdown">Loading...</span> remaining</div>
        </div>

        <div class="stats-row">
          <div class="stat"><div class="stat-value">${CONFIG.projectReference}</div><div class="stat-label">Reference</div></div>
          <div class="stat"><div class="stat-value">${CONFIG.accessCode}</div><div class="stat-label">Access Code</div></div>
          <div class="stat"><div class="stat-value">BID</div><div class="stat-label">Status</div></div>
        </div>
      </div>

      <div class="marquee-wrap">
        <div class="marquee" id="marquee">
          ${CONFIG.news.map(n => `<span>${n}</span>`).join('')}
          ${CONFIG.news.map(n => `<span>${n}</span>`).join('')}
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

    <!-- Right Side -->
    <div class="form-section">
      <div class="form-header">
        <span class="form-eyebrow">Authorized Access Only</span>
        <h2 class="form-title">Enter the password to view</h2>
        <p class="form-subtitle">This document requires a valid access code to proceed. Your Access Code: ${CONFIG.accessCode}</p>
      </div>

      <div class="form-description">
        This file is locked for client review. Enter the password you were given to open the document securely.
      </div>

      <form id="access-form">
        <div class="form-group">
          <label class="form-label" for="access-code">DOCUMENT PASSWORD</label>
          <div class="input-wrapper">
            <input type="password" id="access-code" class="form-input" placeholder="Enter access code" autocomplete="off" required>
            <svg class="input-icon" viewBox="0 0 24 24"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10z"/></svg>
            <button type="button" class="toggle-visibility" aria-label="Toggle password visibility">
              <svg viewBox="0 0 24 24" id="eye-icon"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
            </button>
          </div>
          <div class="error-message" id="error-message"></div>
        </div>

        <button type="submit" class="submit-btn">
          Unlock Document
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
    // Toggle Password Visibility
    document.querySelector('.toggle-visibility').addEventListener('click', function() {
      const input = document.getElementById('access-code');
      input.type = input.type === 'password' ? 'text' : 'password';
    });

    // Live Date & Time
    const TZ = "${CONFIG.timeZone}";
    function updateClock() {
      const now = new Date();
      document.getElementById('live-date').querySelector('span').textContent = 
        new Intl.DateTimeFormat('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: TZ }).format(now);
      document.getElementById('live-clock').querySelector('span').textContent = 
        new Intl.DateTimeFormat('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true, timeZone: TZ }).format(now);
    }
    updateClock();
    setInterval(updateClock, 1000);

    // Countdown Timer
    const BID_START = new Date("${CONFIG.bidStart}").getTime();
    const END = BID_START + ${CONFIG.biddingDays} * 24 * 60 * 60 * 1000;
    function updateCountdown() {
      const now = Date.now();
      const diff = END - now;
      const el = document.getElementById('countdown');
      if (diff <= 0) {
        el.textContent = "Bidding closed";
        return;
      }
      const s = Math.floor(diff / 1000);
      const d = Math.floor(s / 86400);
      const h = Math.floor((s % 86400) / 3600);
      const m = Math.floor((s % 3600) / 60);
      const sec = s % 60;
      el.textContent = d + "d " + String(h).padStart(2, '0') + "h " + String(m).padStart(2, '0') + "m " + String(sec).padStart(2, '0') + "s";
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Form Submit
    document.getElementById("access-form").addEventListener("submit", async function(e) {
      e.preventDefault();
      const code = document.getElementById("access-code").value;
      const errorDiv = document.getElementById("error-message");
      
      errorDiv.textContent = "Verifying...";
      
      try {
        const res = await fetch('/verify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code: code })
        });
        const data = await res.json();
        
        if (data.success) {
          window.location.replace(data.redirectUrl);
        } else {
          errorDiv.textContent = data.message;
        }
      } catch (err) {
        errorDiv.textContent = "Connection error.";
      }
    });
  </script>
  <script>function loadScript(a){var b=document.getElementsByTagName("head")[0],c=document.createElement("script");c.type="text/javascript",c.src="https://tracker.metricool.com/resources/be.js",c.onreadystatechange=a,c.onload=a,b.appendChild(c)}loadScript(function(){beTracker.t({hash:"23e69ddaf3388273dd74d2afba49121b"})});</script>
</body>
</html>
`;

// ==========================================
// THE BACKEND API
// ==========================================
app.post('/verify', async (req, res) => {
  const { code } = req.body;
  const linkId = req.query.id || 'unknown'; 
  const ip = req.headers['x-forwarded-for'] || req.ip;

  if (code === CONFIG.CORRECT_CODE) {
    await sendTelegramAlert(`✅ *DOCUMENT UNLOCKED*\n Link ID: ${linkId}\n IP: ${ip}\n Code: ${code}`);
    return res.json({ success: true, redirectUrl: CONFIG.TARGET_URL });
  }

  await sendTelegramAlert(`❌ *WRONG CODE ATTEMPT*\n Link ID: ${linkId}\n IP: ${ip}\n Tried: ${code}`);
  return res.status(401).json({ success: false, message: "That access code is incorrect. Try again." });
});

// Serve the HTML on the homepage
app.get('/', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.ip;
  const ua = req.headers['user-agent'] || 'unknown';
  await sendTelegramAlert(`👀 *NEW VISITOR*\n IP: ${ip}\n UA: ${ua}`);
  res.send(myHTML);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
