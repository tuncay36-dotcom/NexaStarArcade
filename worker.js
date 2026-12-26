<!DOCTYPE html>
<html lang="tr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<title>NEXA STAR • Airdrop</title>
<script src="https://telegram.org"></script>
<link href="https://googleapis.com" rel="stylesheet">
<style>
  :root {
    --bg: #edf3fb;
    --card: rgba(255, 255, 255, 0.88);
    --solid: #ffffff;
    --blue: #007aff;
    --cyan: #00c6ff;
    --gold: #f59e0b;
    --dark: #0b132b;
    --muted: #64748b;
    --green: #10b981;
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    font-family: 'Inter', sans-serif;
  }

  body {
    background: linear-gradient(180deg, #dbeafe 0%, #f1f6fd 45%, #edf3fb 100%);
    color: var(--dark);
    min-height: 100vh;
    padding: 16px 16px 32px;
    position: relative;
    overflow-x: hidden;
  }

  /* Yumuşak Arka Plan Işık Küreleri */
  .glow-top {
    position: fixed;
    top: -100px;
    left: -60px;
    width: 280px;
    height: 280px;
    background: radial-gradient(circle, rgba(56, 189, 248, 0.35), transparent 70%);
    pointer-events: none;
    z-index: 0;
  }
  .glow-right {
    position: fixed;
    top: 120px;
    right: -80px;
    width: 260px;
    height: 260px;
    background: radial-gradient(circle, rgba(250, 204, 21, 0.25), transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  .wrap {
    position: relative;
    z-index: 2;
    max-width: 440px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  /* Üst Kullanıcı Barı */
  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .user-badge {
    display: flex;
    align-items: center;
    gap: 9px;
    background: var(--card);
    backdrop-filter: blur(12px);
    border: 1px solid #fff;
    padding: 5px 14px 5px 5px;
    border-radius: 99px;
    box-shadow: 0 4px 12px rgba(15, 23, 42, 0.04);
  }

  .ava {
    width: 30px;
    height: 30px;
    border-radius: 50%;
    background: linear-gradient(135deg, #007aff, #00c6ff);
    color: #fff;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    font-size: 13px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .uname {
    font-size: 13px;
    font-weight: 700;
  }

  .live-tag {
    display: flex;
    align-items: center;
    gap: 6px;
    background: #ecfdf5;
    border: 1px solid #a7f3d0;
    color: #059669;
    padding: 5px 11px;
    border-radius: 99px;
    font-size: 11px;
    font-weight: 700;
  }
  .dot {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: #10b981;
    animation: pulse 1.6s infinite;
  }
  @keyframes pulse {
    0% { box-shadow: 0 0 0 0 rgba(16,185,129,0.6); }
    70% { box-shadow: 0 0 0 6px rgba(16,185,129,0); }
    100% { box-shadow: 0 0 0 0 rgba(16,185,129,0); }
  }

  /* Ana Tek Parça Airdrop Kartı */
  .main-card {
    background: linear-gradient(165deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.82) 100%);
    backdrop-filter: blur(18px);
    border: 1.5px solid #ffffff;
    border-radius: 28px;
    padding: 22px 18px;
    box-shadow: 0 18px 36px rgba(0, 122, 255, 0.08);
    text-align: center;
    position: relative;
    overflow: hidden;
  }

  .coin-logo {
    width: 66px;
    height: 66px;
    margin: 0 auto 10px;
    filter: drop-shadow(0 10px 16px rgba(0, 122, 255, 0.25));
    animation: floatCoin 3s ease-in-out infinite;
  }
  @keyframes floatCoin {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-6px); }
  }

  .lbl {
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
  }

  .big-balance {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 42px;
    font-weight: 700;
    letter-spacing: -1px;
    margin: 2px 0 16px;
  }
  .big-balance span {
    font-size: 18px;
    color: var(--blue);
    letter-spacing: 0;
  }

  /* Pasif Node Bölümü */
  .node-strip {
    background: #f1f6fd;
    border: 1px solid rgba(0, 122, 255, 0.14);
    border-radius: 18px;
    padding: 12px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: left;
  }
  .node-strip small {
    display: block;
    font-size: 11px;
    font-weight: 600;
    color: var(--muted);
  }
  .node-strip strong {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 16px;
    color: var(--blue);
  }

  /* Standart Beyaz Bloklar */
  .block-card {
    background: var(--solid);
    border: 1px solid rgba(15, 23, 42, 0.06);
    border-radius: 22px;
    padding: 16px;
    box-shadow: 0 6px 18px rgba(15, 23, 42, 0.03);
  }

  .row-between {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
  }

  .info-col h4 {
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 2px;
  }
  .info-col p {
    font-size: 12px;
    color: var(--muted);
    font-weight: 500;
  }

  /* Butonlar */
  .btn-blue {
    background: linear-gradient(135deg, #007aff, #00c6ff);
    color: #fff;
    border: none;
    border-radius: 13px;
    padding: 10px 16px;
    font-size: 12.5px;
    font-weight: 700;
    cursor: pointer;
    box-shadow: 0 6px 14px rgba(0, 122, 255, 0.25);
    transition: transform 0.12s;
    white-space: nowrap;
  }
  .btn-blue:active { transform: scale(0.95); }
  .btn-blue:disabled {
    background: #e2e8f0;
    color: #94a3b8;
    box-shadow: none;
    cursor: default;
  }

  .btn-dark {
    background: var(--dark);
    color: #fff;
    border: none;
    border-radius: 13px;
    padding: 10px 16px;
    font-size: 12.5px;
    font-weight: 700;
    cursor: pointer;
    white-space: nowrap;
  }
  .btn-dark:active { transform: scale(0.95); }

  /* Cüzdan Input */
  .wallet-field {
    width: 100%;
    background: #f8fafc;
    border: 1.5px solid #cbd5e1;
    border-radius: 14px;
    padding: 12px 14px;
    font-size: 13px;
    font-weight: 600;
    color: var(--dark);
    margin: 12px 0 10px;
    outline: none;
  }
  .wallet-field:focus {
    border-color: var(--blue);
    background: #fff;
  }

  /* Bildirim Hapı */
  .toast {
    position: fixed;
    top: 16px;
    left: 50%;
    transform: translateX(-50%) translateY(-80px);
    background: var(--dark);
    color: #fff;
    padding: 10px 18px;
    border-radius: 99px;
    font-size: 12.5px;
    font-weight: 600;
    z-index: 99;
    transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: 0 10px 25px rgba(0,0,0,0.2);
  }
  .toast.show {
    transform: translateX(-50%) translateY(0);
  }
</style>
</head>
<body>

  <div class="glow-top"></div>
  <div class="glow-right"></div>
  <div class="toast" id="toast">İşlem Tamamlandı</div>

  <div class="wrap">
    <!-- Üst Bilgi -->
    <div class="top-row">
      <div class="user-badge">
        <div class="ava" id="ava">N</div>
        <span class="uname" id="uname">Nexa Üyesi</span>
      </div>
      <div class="live-tag">
        <span class="dot"></span>
        <span>AIRDROP AKTİF</span>
      </div>
    </div>

    <!-- 1. Ana Bakiye ve Pasif Node Kartı -->
    <div class="main-card">
      <svg class="coin-logo" viewBox="0 0 80 80">
        <defs>
          <linearGradient id="gBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#007aff"/>
          </linearGradient>
          <linearGradient id="gGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fef08a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
        </defs>
        <circle cx="40" cy="40" r="36" fill="url(#gBlue)" stroke="#fff" stroke-width="3"/>
        <polygon points="40,16 47,31 63,33 51,44 54,60 40,52 26,60 29,44 17,33 33,31" fill="url(#gGold)" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>
      </svg>

      <div class="lbl">Toplam Nexa Star Bakiyesi</div>
      <div class="big-balance"><span id="bal">500</span> <span>NEXA</span></div>

      <div class="node-strip">
        <div>
          <small>Otomatik Node Kazancı (+150/saat)</small>
          <strong id="node-val">0.00 NEXA</strong>
        </div>
        <button class="btn-blue" onclick="claimNode()">Topla</button>
      </div>
    </div>

    <!-- 2. Günlük Check-in -->
    <div class="block-card row-between">
      <div class="info-col">
        <h4>Günlük Giriş Bonusu</h4>
        <p>Her gün giriş yap, anında +500 NEXA kazan</p>
      </div>
      <button class="btn-blue" id="daily-btn" onclick="claimDaily()">+500 Al</button>
    </div>

    <!-- 3. Tek Tıkla Referans Daveti -->
    <div class="block-card row-between">
      <div class="info-col">
        <h4>Arkadaşını Davet Et (<span id="ref-cnt">0</span>)</h4>
        <p>Her davet için +2.000 NEXA anında eklenir</p>
      </div>
      <button class="btn-dark" onclick="copyInvite()">Linki Kopyala</button>
    </div>

    <!-- 4. Cüzdan Bağlantısı (Telegram Stars Yok) -->
    <div class="block-card">
      <div class="row-between">
        <div class="info-col">
          <h4>Airdrop Cüzdan Adresi</h4>
          <p>Dağıtım için TON veya USDT (TRC20) adresinizi kaydedin</p>
        </div>
      </div>
      <input type="text" id="wallet-in" class="wallet-field" placeholder="UQ... veya T... cüzdan adresiniz">
      <button class="btn-blue" style="width:100%; padding:12px;" onclick="saveWallet()">Cüzdanı Kaydet</button>
    </div>
  </div>

<script>
  const tg = window.Telegram?.WebApp;
  let user = { id: '1001', first_name: 'Nexa Üyesi' };

  if (tg) {
    tg.ready();
    tg.expand();
    if (tg.initDataUnsafe?.user) {
      user = tg.initDataUnsafe.user;
    }
  }

  const name = user.first_name || 'Nexa Üyesi';
  document.getElementById('uname').innerText = name;
  document.getElementById('ava').innerText = name[0].toUpperCase();

  let state = JSON.parse(localStorage.getItem('nexaSinglePage_v1')) || {
    balance: 500,
    nodeTime: Date.now(),
    lastDaily: '',
    refs: 0,
    wallet: ''
  };

  function save() {
    localStorage.setItem('nexaSinglePage_v1', JSON.stringify(state));
    render();
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2300);
  }

  function getNodeAmount() {
    const sec = Math.min((Date.now() - state.nodeTime) / 1000, 6 * 3600);
    return Math.max(0, (sec / 3600) * 150);
  }

  setInterval(() => {
    document.getElementById('node-val').innerText = getNodeAmount().toFixed(2) + ' NEXA';
  }, 1000);

  function claimNode() {
    const amt = Math.floor(getNodeAmount());
    if (amt < 1) {
      showToast('En az 1.00 NEXA birikmesini bekleyin.');
      return;
    }
    state.balance += amt;
    state.nodeTime = Date.now();
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    showToast(`+${amt} NEXA bakiyeye aktarıldı!`);
    save();
  }

  function claimDaily() {
    const today = new Date().toDateString();
    if (state.lastDaily === today) return;
    state.lastDaily = today;
    state.balance += 500;
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    showToast('+500 NEXA günlük ödül alındı!');
    save();
  }

  function copyInvite() {
    const link = `https://t.me{user.id || '1001'}`;
    if (navigator.clipboard) navigator.clipboard.writeText(link);
    showToast('Davet linkin panoya kopyalandı!');
  }

  function saveWallet() {
    const val = document.getElementById('wallet-in').value.trim();
    if (val.length < 14) {
      showToast('Lütfen geçerli bir TON veya TRC20 adresi girin.');
      return;
    }
    state.wallet = val;
    if (tg?.HapticFeedback) tg.HapticFeedback.notificationOccurred('success');
    showToast('Cüzdan adresiniz kaydedildi!');
    save();
  }

  function render() {
    document.getElementById('bal').innerText = state.balance.toLocaleString();
    document.getElementById('ref-cnt').innerText = state.refs;
    if (state.wallet) document.getElementById('wallet-in').value = state.wallet;

    const today = new Date().toDateString();
    const dBtn = document.getElementById('daily-btn');
    if (state.lastDaily === today) {
      dBtn.innerText = 'Alındı ✓';
      dBtn.disabled = true;
    } else {
      dBtn.innerText = '+500 Al';
      dBtn.disabled = false;
    }
  }

  render();
</script>
</body>
</html>
