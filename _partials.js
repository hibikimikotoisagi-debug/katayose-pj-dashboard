// Common header/footer/styles loader for case dashboards
function injectCommon(opts) {
  const { caseNum, title, subtitle } = opts;
  document.title = `事例${caseNum} ${title} ｜ プロフェッショナルマーケティング株式会社`;

  // Tailwind
  const tw = document.createElement('script');
  tw.src = 'https://cdn.tailwindcss.com';
  document.head.appendChild(tw);

  // Style
  const css = document.createElement('style');
  css.textContent = `
    body { font-family:'Hiragino Kaku Gothic Pro','Yu Gothic',-apple-system,sans-serif; background:#050E25; color:#fff; }
    .navy{background:#0B1E3F;}.navy-deep{background:#050E25;}.navy-mid{background:#1F3A6A;}
    .gold{color:#C9A961;}.gold-bg{background:#C9A961;}.gold-light{color:#E6D5A1;}
    .accent-bar{background:#C9A961;height:6px;}
    .card{background:linear-gradient(135deg,#0B1E3F 0%,#15294F 100%);border:1px solid #1F3A6A;}
    .kpi-big{font-size:3rem;font-weight:bold;color:#C9A961;line-height:1;}
    .kpi-label{font-size:.875rem;color:#E6D5A1;margin-top:.5rem;}
    .pulse{animation:pulse 2s infinite;}
    @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:.6;} }
    .live-dot{width:8px;height:8px;background:#5AD896;border-radius:50%;display:inline-block;margin-right:6px;animation:pulse 1.5s infinite;}
  `;
  document.head.appendChild(css);

  // Header
  const header = `
    <div class="accent-bar"></div>
    <header class="navy-deep py-8 px-6">
      <div class="max-w-7xl mx-auto">
        <a href="index.html" class="gold-light text-sm hover:underline">← ダッシュボード一覧へ戻る</a>
        <div class="flex items-center gap-4 mt-3">
          <span class="gold-bg text-slate-900 font-bold w-14 h-14 rounded-full flex items-center justify-center text-2xl">${caseNum}</span>
          <div>
            <h1 class="text-3xl md:text-4xl font-bold">${title}</h1>
            <p class="text-sm gold-light mt-1">${subtitle}</p>
          </div>
        </div>
        <div class="mt-4 text-xs gold-light"><span class="live-dot"></span>LIVE  ｜  最終更新：<span id="last-update"></span>  ｜  提案先：医療機器メーカー様向け補助資料  ｜  Confidential（数値はサンプル値を含む）</div>
      </div>
    </header>
  `;
  document.body.insertAdjacentHTML('afterbegin', header);
  setInterval(() => {
    const now = new Date();
    const fmt = now.toLocaleString('ja-JP', { month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', second:'2-digit' });
    const el = document.getElementById('last-update');
    if (el) el.textContent = fmt;
  }, 1000);

  // Footer (deferred to end of body)
  document.addEventListener('DOMContentLoaded', () => {
    const footer = document.createElement('footer');
    footer.className = 'navy-deep py-6 px-6 mt-12 border-t border-slate-700';
    footer.innerHTML = `
      <div class="max-w-7xl mx-auto text-center text-xs gold-light">
        <p>提案者：片寄  ｜  技術パートナー：プロフェッショナルマーケティング株式会社</p>
        <p class="mt-1">本ダッシュボードは医療機器メーカー様向け提案資料の補助デモです。表示データには自社実証値とサンプル値が含まれます。</p>
      </div>
      <div class="accent-bar mt-6"></div>
    `;
    document.body.appendChild(footer);
  });
}
