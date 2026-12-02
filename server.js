const express = require('express');
const https = require('https');
const app = express();
app.use(express.json());

// ==========================================
// ⚙️ CONFIGURATION - CHANGE EVERYTHING HERE
// ==========================================
const CONFIG = {
  // --- Telegram Alerts ---
  TELEGRAM_BOT_TOKEN: '9153285276:AAEmDSgTZfHTGAKFMElZr-iWUCfLCu-37Q8',
  TELEGRAM_CHAT_ID: '8726000240',
  
  // --- Security & Redirect ---
  CORRECT_CODE: '2027896',
  TARGET_URL: 'https://12344444.com/',

  // --- Bidding Settings ---
  biddingDays: 14,
  bidStart: '2026-12-01T09:08:00',
  timeZone: 'America/Chicago',

  // --- Branding & Images ---
  constructionImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop', 
  projectReference: '248395',
  accessCode: '2027896',

  // --- Marquee ---
  tickerSpeed: 25,
  news: [
    '📢 CMHC RFP 248395 — Bid documents now available for authorized contractors.',
    '📅 Infrastructure tender window opens December 1, 2026 at 09:08 CST.',
    '⚠️ All submissions must be received before the countdown expires.',
    '🤝 Site visits can be scheduled through the procurement office.',
    '📄 Bonding and insurance certificates required with final submission.'
  ],

  // --- EDITTING MODE: Write-ups ---
  text: {
    brandName: 'Bid Invitation',
    brandTag: 'Secure Portal',
    pill: 'Protected Document',
    titleMain: 'CMHC',
    titleAccent: 'RFP',
    description: 'Secure access to your proposal documentation. Only authorized parties with valid credentials may view these records.',
    timerTitle: 'Bidding Period Remaining',
    formEyebrow: 'Authorized Access Only',
    formTitle: 'Enter the password to view',
    formSubtitle: 'This document requires a valid access code to proceed. Your Access Code: 2027896',
    formDescription: 'This file is locked for client review. Enter the password you were given to open the document securely.',
    formLabel: 'Document Password',
    formButton: 'Unlock Document',
    formFooter: 'The file stays on this page until it is unlocked'
  }
};

// ==========================================
// 📨 TELEGRAM HELPER (Native & Reliable)
// ==========================================
function sendTelegramAlert(message) {
  const token = CONFIG.TELEGRAM_BOT_TOKEN;
  const chatId = CONFIG.TELEGRAM_CHAT_ID;
  
  if (!token || !chatId) {
    console.log('⚠️ Missing Telegram Token or Chat ID in CONFIG.');
    return;
  }

  const data = JSON.stringify({ chat_id: chatId, text: message });

  const options = {
    hostname: 'api.telegram.org',
    port: 443,
    path: `/bot${token}/sendMessage`,
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': data.length
    }
  };

  const req = https.request(options, (res) => {
    let body = '';
    res.on('data', (chunk) => body += chunk);
    res.on('end', () => {
      try {
        const response = JSON.parse(body);
        if (response.ok) {
          console.log('✅ Telegram Alert Sent successfully!');
        } else {
          console.error('❌ Telegram API Error:', response.description);
        }
      } catch (e) {
        console.error('❌ Telegram Parse Error:', e.message);
      }
    });
  });

  req.on('error', (err) => {
    console.error('❌ Network Error:', err.message);
  });

  req.write(data);
  req.end();
}

// ==========================================
// YOUR HTML (REBUILT & TESTED)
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
      --primary: #2563eb;
      --accent: #f59e0b;
      --accent-hover: #d97706;
      --text-dark: #0f172a;
      --text-muted: #64748b;
      --bg-light: #f8fafc;
      --border: #e2e8f0;
    }
    body {
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      height: 100vh; overflow: hidden; background: var(--bg-light);
    }
    .container { display: flex; height: 100vh; }

    /* Left Side - Bright Image & Layout */
    .image-section {
      flex: 1; position: relative;
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.4) 0%, rgba(15, 23, 42, 0.7) 100%), url('${CONFIG.constructionImage}');
      background-size: cover; 
      background-position: center;
      display: flex; flex-direction: column; justify-content: space-between;
      padding: 48px 56px; color: white; overflow: hidden;
    }
    
    .brand { position: relative; z-index: 2; display: flex; align-items: center; gap: 14px; }
    .brand-icon {
      width: 48px; height: 48px; background: rgba(255,255,255,0.2); backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.3); border-radius: 12px; display: flex; align-items: center; justify-content: center;
    }
    .brand-icon svg { width: 24px; height: 24px; fill: white; }
    .brand-name { font-size: 18px; font-weight: 700; letter-spacing: 0.02em; }
    .brand-tag { font-size: 11px; font-weight: 500; color: #f8fafc; text-transform: uppercase; letter-spacing: 0.15em; margin-top: 2px; }

    /* Center Content */
    .hero-content { position: relative; z-index: 2; max-width: 580px; margin-top: auto; margin-bottom: auto; padding-right: 20px; }
    .pill {
      display: inline-flex; align-items: center; gap: 8px; background: rgba(245, 158, 11, 0.9);
      color: white; border: 1px solid rgba(245, 158, 11, 1); padding: 6px 16px; border-radius: 100px;
      font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 24px;
    }
    .pill::before { content: ''; width: 6px; height: 6px; background: white; border-radius: 50%; }
    
    .document-title { font-size: 56px; font-weight: 800; margin-bottom: 16px; line-height: 1.05; letter-spacing: -0.03em; text-shadow: 0 2px 10px rgba(0,0,0,0.3); }
    .document-title .accent { color: #fcd34d; display: block; }
    .document-description { font-size: 18px; color: #f1f5f9; line-height: 1.6; margin-bottom: 40px; text-shadow: 0 1px 4px rgba(0,0,0,0.3); }

    /* Date & Time Grid */
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-bottom: 32px; }
    .info-box { background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(12px); border: 1px solid rgba(255,255,255,0.2); border-radius: 12px; padding: 20px; }
    .info-label { font-size: 11px; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; margin-bottom: 8px; }
    .info-value { font-size: 18px; font-weight: 700; color: white; display: flex; align-items: center; gap: 8px; }
    .info-value svg { width: 18px; height: 18px; fill: #fcd34d; }

    /* Timer Box - Clean Grid */
    .timer-card {
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.8) 0%, rgba(30, 41, 59, 0.9) 100%);
      border: 2px solid #f59e0b; border-radius: 16px; padding: 24px;
      display: flex; flex-direction: column; gap: 8px; margin-bottom: 32px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.2);
    }
    .timer-title { font-size: 13px; font-weight: 700; color: #fcd34d; text-transform: uppercase; letter-spacing: 0.1em; }
    .timer-value { font-size: 32px; font-weight: 800; color: white; font-variant-numeric: tabular-nums; }

    /* Stats */
    .stats-row { display: flex; gap: 32px; border-top: 1px solid rgba(255,255,255,0.2); padding-top: 24px; }
    .stat { flex: 1; }
    .stat-value { font-size: 26px; font-weight: 800; margin-bottom: 4px; color: white; }
    .stat-label { font-size: 12px; color: #cbd5e1; text-transform: uppercase; letter-spacing: 0.1em; font-weight: 600; }

    /* Marquee */
    .marquee-wrap {
      position: relative; z-index: 2; overflow: hidden; padding: 12px 0;
      border-top: 1px solid rgba(255,255,255,0.2); border-bottom: 1px solid rgba(255,255,255,0.2);
      background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(4px);
    }
    .marquee { display: inline-block; white-space: nowrap; font-size: 14px; font-weight: 500; color: #f8fafc; animation: marquee ${CONFIG.tickerSpeed}s linear infinite; }
    .marquee span { margin-right: 48px; }
    .marquee span::before { content: '•'; color: #fcd34d; margin-right: 12px; font-size: 18px; vertical-align: middle; }

    /* Footer */
    .footer-info { position: relative; z-index: 2; display: flex; gap: 32px; font-size: 13px; color: #e2e8f0; margin-top: 24px; }
    .footer-info-item { display: flex; align-items: center; gap: 8px; font-weight: 600; }
    .footer-info-item svg { width: 16px; height: 16px; fill: #10b981; }

    /* Right Side - Form */
    .form-section {
      width: 560px; background: white; padding: 64px 56px;
      display: flex; flex-direction: column; justify-content: center; position: relative;
    }
    .form-header { margin-bottom: 32px; }
    .form-eyebrow { display: inline-block; font-size: 12px; font-weight: 700; color: var(--primary); text-transform: uppercase; letter-spacing: 0.1em; margin-bottom: 12px; }
    .form-title { font-size: 32px; font-weight: 800; color: var(--text-dark); margin-bottom: 12px; letter-spacing: -0.02em; line-height: 1.2; }
    .form-subtitle { font-size: 15px; color: var(--text-muted); line-height: 1.6; }
    
    .form-description { background: var(--bg-light); border-left: 4px solid var(--accent); padding: 16px; border-radius: 8px; font-size: 14px; color: #475569; line-height: 1.6; margin-bottom: 32px; }

    .form-group { margin-bottom: 24px; }
    .form-label { display: block; font-size: 13px; font-weight: 700; color: var(--text-dark); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
    .input-wrapper { position: relative; }
    .input-icon { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); width: 20px; height: 20px; fill: var(--text-muted); pointer-events: none; }
    .form-input { width: 100%; height: 56px; padding: 0 48px 0 48px; border: 2px solid var(--border); border-radius: 10px; font-size: 16px; color: var(--text-dark); background: white; outline: none; font-family: inherit; transition: all 0.2s; }
    .form-input:focus { border-color: var(--primary); box-shadow: 0 0 0 4px rgba(37, 99, 235, 0.1); }
    .form-input::placeholder { color: #94a3b8; }

    .toggle-visibility { position: absolute; right: 16px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; padding: 4px; display: flex; align-items: center; justify-content: center; }
    .toggle-visibility svg { width: 20px; height: 20px; fill: var(--text-muted); }
    .toggle-visibility:hover svg { fill: var(--primary); }

    .submit-btn {
      width: 100%; height: 56px; background: linear-gradient(135deg, var(--accent) 0%, var(--accent-hover) 100%);
      color: white; border: none; border-radius: 10px; font-size: 16px; font-weight: 700; cursor: pointer;
      transition: all 0.25s; display: flex; align-items: center; justify-content: center; gap: 12px;
      box-shadow: 0 4px 16px rgba(245, 158, 11, 0.3); margin-top: 8px;
    }
    .submit-btn svg { width: 20px; height: 20px; fill: white; transition: transform 0.2s; }
    .submit-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(245, 158, 11, 0.4); }
    .submit-btn:hover svg { transform: translateX(4px); }

    .form-footer { margin-top: 32px; display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 13px; color: var(--text-muted); font-weight: 500; }
    .form-footer svg { width: 16px; height: 16px; fill: #10b981; }
    .error-message { color: #dc2626; font-size: 14px; margin-top: 8px; min-height: 20px; font-weight: 500; }

    @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }

    @media (max-width: 1200px) { .form-section { width: 480px; padding: 48px 40px; } .document-title { font-size: 46px; } }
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
          <div class="brand-name">${CONFIG.text.brandName}</div>
          <div class="brand-tag">${CONFIG.text.brandTag}</div>
        </div>
      </div>

      <div class="hero-content">
        <div class="pill">${CONFIG.text.pill}</div>
        <h1 class="document-title">${CONFIG.text.titleMain} <br> <span class="accent">${CONFIG.text.titleAccent}</span></h1>
        <p class="document-description">${CONFIG.text.description}</p>

        <div class="info-grid">
          <div class="info-box">
            <div class="info-label">Today's Date</div>
            <div class="info-value" id="live-date">
              <svg viewBox="0 0 24 24"><path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11z"/></svg>
              <span>Loading...</span>
            </div>
          </div>
          <div class="info-box">
            <div class="info-label">Current Time</div>
            <div class="info-value" id="live-clock">
              <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
              <span>Loading...</span>
            </div>
          </div>
        </div>

        <div class="timer-card">
          <div class="timer-title">${CONFIG.text.timerTitle}</div>
          <div class="timer-value" id="countdown">Loading...</div>
        </div>

        <div class="stats-row">
          <div class="stat"><div class="stat-value">${CONFIG.projectReference}</div><div class="stat-label">Reference</div></div>
          <div class="stat"><div class="stat-value">${CONFIG.accessCode}</div><div class="stat-label">Access Code</div></div>
          <div class="stat"><div class="stat-value">BID</div><div class="stat-label">Status</div></div>
        </div>
      </div>

      <div class="marquee-wrap">
        <div class="marquee">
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
        <span class="form-eyebrow">${CONFIG.text.formEyebrow}</span>
        <h2 class="form-title">${CONFIG.text.formTitle}</h2>
        <p class="form-subtitle">${CONFIG.text.formSubtitle}</p>
      </div>

      <div class="form-description">
        ${CONFIG.text.formDescription}
      </div>

      <form id="access-form">
        <div class="form-group">
          <label class="form-label" for="access-code">${CONFIG.text.formLabel}</label>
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
          ${CONFIG.text.formButton}
          <svg viewBox="0 0 24 24"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/></svg>
        </button>
      </form>

      <p class="form-footer">
        <svg viewBox="0 0 24 24"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"/></svg>
        ${CONFIG.text.formFooter}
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
// THE BACKEND API & VISITOR TRACKING
// ==========================================
app.post('/verify', (req, res) => {
  const { code } = req.body;
  const linkId = req.query.id || 'Direct';
  const ip = req.headers['x-forwarded-for'] || req.ip || 'Unknown IP';
  
  const now = new Date().toLocaleString('en-US', { timeZone: CONFIG.timeZone });

  if (code === CONFIG.CORRECT_CODE) {
    sendTelegramAlert(`✅ DOCUMENT UNLOCKED\n🌍 IP: ${ip}\n🕒 Time: ${now}\n🔑 Code: ${code}`);
    return res.json({ success: true, redirectUrl: CONFIG.TARGET_URL });
  }

  sendTelegramAlert(`❌ WRONG CODE ATTEMPT\n🌍 IP: ${ip}\n🕒 Time: ${now}\n🔑 Tried: ${code}`);
  return res.status(401).json({ success: false, message: "That access code is incorrect. Try again." });
});

// Serve the HTML on the homepage & report visitor details
app.get('/', async (req, res) => {
  const ip = req.headers['x-forwarded-for'] || req.ip || 'Unknown IP';
  const ua = req.headers['user-agent'] || 'Unknown Browser';
  
  // Get visitor country using a free IP API
  let country = 'Unknown Country';
  try {
    const ipRes = await fetch(`http://ip-api.com/json/${ip}`);
    if (ipRes.ok) {
      const ipData = await ipRes.json();
      if (ipData.status === 'success') country = ipData.country;
    }
  } catch (e) {}

  const now = new Date().toLocaleString('en-US', { timeZone: CONFIG.timeZone });

  sendTelegramAlert(`👀 NEW VISITOR\n🌍 Country: ${country}\n📡 IP: ${ip}\n🕒 Time: ${now}\n💻 Browser: ${ua.slice(0, 40)}...`);
  
  res.send(myHTML);
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
