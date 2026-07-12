/* AEGIS — AegisExplorer Browser (IE6-style)
   A simulated browser that shows AEGIS passport verification
   when visiting sites that require identity checks. */

Apps.browser = {
  title: 'AegisExplorer',
  icon: 'IE',
  render(container, opts) {
    const pages = {
      home: {
        title: 'AEGIS Home - AegisExplorer',
        url: 'aegis://home',
        content: () => `
          <div style="background:#fff;min-height:100%;font-family:'MS Sans Serif',Arial,sans-serif;">
            <!-- Header -->
            <div style="background:linear-gradient(90deg,#000080 0%,#1f4fb8 60%,#4080ff 100%);padding:8px 16px;display:flex;align-items:center;justify-content:space-between;">
              <div style="display:flex;align-items:center;gap:10px;">
                <div style="font-size:28px;font-weight:900;color:#fff;letter-spacing:3px;font-family:'Trebuchet MS';">AEGIS</div>
                <div style="font-size:10px;color:#acd4ff;border-left:1px solid rgba(255,255,255,0.3);padding-left:10px;">Universal AI Identity Portal · AegisExplorer v1.0</div>
              </div>
              <div style="font-size:10px;color:#afffaf;font-weight:bold;">🔒 PASSPORT ACTIVE</div>
            </div>

            <!-- Search bar -->
            <div style="background:#f0f4ff;border-bottom:2px solid #c0c8e8;padding:12px 20px;display:flex;gap:8px;align-items:center;">
              <span style="font-size:13px;">🔍</span>
              <input id="home-search" style="flex:1;height:24px;border:2px inset #808080;font-size:12px;padding:2px 8px;font-family:'MS Sans Serif',Arial;"
                placeholder='Search the web... e.g. "best headphones under 5000"'
                onkeydown="if(event.key==='Enter')Apps.browser._loadSearch(this.value,Apps.browser._container)">
              <button style="height:26px;padding:0 16px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #808080;border-bottom:2px solid #808080;font-size:11px;font-weight:bold;cursor:pointer;"
                onclick="Apps.browser._loadSearch(document.getElementById('home-search').value,Apps.browser._container)">Search</button>
            </div>

            <!-- Quick links -->
            <div style="padding:12px 16px;display:grid;grid-template-columns:1fr 1fr;gap:8px;max-width:700px;">
              ${[
                {icon:'🛍️',title:'AEGIS ShopZone',sub:'Indian products · Passport verified',page:'shop',color:'#fff3e0'},
                {icon:'📰',title:'AI News Daily',sub:'Latest AI identity & tech news',page:'news',color:'#e8f5e9'},
                {icon:'🛡️',title:'Passport Checker',sub:'Verify any AEGIS passport ID',page:'passport-check',color:'#e3f2fd'},
                {icon:'📚',title:'Developer Docs',sub:'API reference & guides',page:'docs',color:'#fce4ec'},
              ].map(c=>`
                <div onclick="Apps.browser._navigate('${c.page}',Apps.browser._container)"
                  style="background:${c.color};border:2px outset #c0c0c0;padding:10px 12px;cursor:pointer;display:flex;gap:10px;align-items:center;"
                  onmouseover="this.style.borderStyle='inset'" onmouseout="this.style.borderStyle='outset'">
                  <div style="font-size:28px;line-height:1;">${c.icon}</div>
                  <div>
                    <div style="font-size:12px;font-weight:bold;color:#000080;">${c.title}</div>
                    <div style="font-size:10px;color:#444;margin-top:2px;">${c.sub}</div>
                  </div>
                </div>`).join('')}
            </div>

            <!-- Partner sites -->
            <div style="padding:0 16px 16px;">
              <div style="font-size:11px;font-weight:bold;color:#000080;border-bottom:2px solid #000080;padding-bottom:3px;margin-bottom:8px;">🔗 Trusted Partner Sites</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px;">
                ${[
                  {label:'Amazon India',domain:'amazon.in',color:'#ff9900'},
                  {label:'Flipkart',domain:'flipkart.com',color:'#2874f0'},
                  {label:'Google',domain:'google.com',color:'#4285f4'},
                  {label:'Meesho',domain:'meesho.com',color:'#9c27b0'},
                  {label:'GitHub',domain:'github.com',color:'#333'},
                  {label:'Microsoft',domain:'microsoft.com',color:'#00a4ef'},
                ].map(s=>`
                  <div onclick="Apps.browser._navigate('external:${s.domain}',Apps.browser._container)"
                    style="padding:4px 12px;background:#c0c0c0;border-top:1px solid #fff;border-left:1px solid #fff;border-right:1px solid #808080;border-bottom:1px solid #808080;font-size:11px;cursor:pointer;display:flex;align-items:center;gap:5px;"
                    onmouseover="this.style.background='#000080';this.style.color='#fff'" onmouseout="this.style.background='#c0c0c0';this.style.color=''">
                    <span style="color:#1a5a1a;font-weight:bold;">✓</span> ${s.label}
                  </div>`).join('')}
              </div>
            </div>
          </div>`,
      },
      shop: {
        title: 'AEGIS ShopZone - AegisExplorer',
        url: 'aegis://shopzone.com',
        content: () => Apps.browser._shopPage(container),
      },
      news: {
        title: 'AI News Daily - AegisExplorer',
        url: 'https://ainews.aegis.net',
        content: () => `
          <div style="background:#fff; padding:20px; font-size:11px;">
            <div style="font-size:18px; font-weight:bold; color:#003c8c; border-bottom:2px solid #1f4fb8; padding-bottom:6px; margin-bottom:12px;">AI News Daily</div>
            ${[
              {h:'AEGIS Passport Standard Adopted by 47 Major Platforms',d:'July 11, 2026 — Amazon, Google, Microsoft and 44 other platforms announced integration with the AEGIS AI Passport standard...'},
              {h:'Gemma 3 Reasoning Engine Powers Next-Gen Agent Verification',d:'July 9, 2026 — Google DeepMind released Gemma 3 with enhanced multi-step reasoning capabilities for AEGIS trust decisions...'},
              {h:'AI Shopping Agents Now Require Valid Passport for Checkout',d:'July 7, 2026 — Following a series of fraudulent AI purchases, major e-commerce platforms now enforce passport verification...'},
              {h:'ZYANIX Wins Top Infrastructure Award at AI World Summit 2026',d:'July 5, 2026 — ZYANIX, creator of the AEGIS AI Passport, received the Global AI Infrastructure Excellence Award...'},
            ].map(a=>`
              <div style="border-bottom:1px solid #e0e0e0; padding:10px 0;">
                <div style="font-weight:bold; color:#1f4fb8; cursor:pointer;">${a.h}</div>
                <div style="color:#555; margin-top:4px; line-height:1.5;">${a.d}</div>
              </div>`).join('')}
          </div>`,
      },
      'passport-check': {
        title: 'Passport Verifier - AegisExplorer',
        url: 'https://verify.aegis.net',
        content: () => Apps.browser._passportCheckPage(container),
      },
      docs: {
        title: 'AEGIS Developer Docs',
        url: 'https://docs.aegis.net',
        content: () => `
          <div style="background:#fff; padding:20px; font-size:11px; line-height:1.7;">
            <div style="font-size:16px; font-weight:bold; color:#003c8c; margin-bottom:12px;">AEGIS Developer Documentation</div>
            <div style="background:#fffbe6; border:1px solid #c89020; padding:8px 12px; margin-bottom:12px; font-size:10px;">
              <strong>Version 1.0</strong> — Last updated July 11, 2026
            </div>
            <div style="font-weight:bold; color:#003c8c; margin-bottom:6px;">Quick Start</div>
            <pre style="background:#1a1a1a; color:#6cb6ff; padding:12px; font-size:10px; overflow:auto;">// Verify an AI agent passport
const res = await aegis.verify({
  passportId: "AEGIS-7K9P3M2X8B4Q",
  action:     "PURCHASE",
  target:     "shopzone.com",
  amount:     29.99
});
// res.decision: "approve" | "warn" | "deny"
// res.riskScore: 0-100</pre>
          </div>`,
      },
    };

    let currentPage = opts.startPage || 'home';
    let history = [currentPage];
    let histIdx = 0;

    Apps.browser._navigate = (page, cont) => {
      const c = cont || Apps.browser._container;
      if (page.startsWith('external:')) {
        const domain = page.replace('external:', '');
        Apps.browser._loadExternal(domain, c);
        return;
      }
      currentPage = page;
      history = history.slice(0, histIdx + 1);
      history.push(currentPage);
      histIdx = history.length - 1;
      Apps.browser._renderPage(c, pages, currentPage, history, histIdx);
    };

    Apps.browser._renderPage(container, pages, currentPage, history, histIdx);
  },

  _renderPage(container, pages, currentPage, history, histIdx) {
    const page = pages[currentPage] || pages.home;
    const url = page.url || 'aegis://home';

    container.innerHTML = `
      <div style="display:flex;flex-direction:column;height:100%;background:#c0c0c0;">

        <!-- Nav + Address bar -->
        <div style="background:#c0c0c0;border-bottom:2px solid #808080;padding:3px 4px;display:flex;align-items:center;gap:2px;flex-shrink:0;">
          <button class="browser-navbtn" onclick="Apps.browser._goBack()" ${histIdx<=0?'disabled':''} title="Back" style="width:26px;height:22px;font-size:12px;font-weight:bold;">◀</button>
          <button class="browser-navbtn" onclick="Apps.browser._goFwd()" ${histIdx>=history.length-1?'disabled':''} title="Forward" style="width:26px;height:22px;font-size:12px;font-weight:bold;">▶</button>
          <button class="browser-navbtn" onclick="Apps.browser._navigate(Apps.browser._currentHistory[Apps.browser._histIdx]||'home',Apps.browser._container)" title="Refresh" style="width:26px;height:22px;font-size:14px;">⟳</button>
          <button class="browser-navbtn" onclick="Apps.browser._navigate('home',Apps.browser._container)" title="Home" style="width:26px;height:22px;font-size:13px;">⌂</button>
          <div style="width:1px;height:18px;background:#808080;margin:0 4px;"></div>
          <span style="font-size:11px;font-weight:bold;color:#000;white-space:nowrap;">Address:</span>
          <input id="browser-addr" class="xp-input" style="flex:1;font-size:11px;height:20px;padding:1px 5px;"
            value="${url}"
            onkeydown="if(event.key==='Enter')Apps.browser._goAddr(this.value,Apps.browser._container);">
          <button class="xp-btn xp-btn-primary" style="padding:1px 12px;font-size:11px;height:22px;white-space:nowrap;"
            onclick="Apps.browser._goAddr(document.getElementById('browser-addr').value,Apps.browser._container)">Go</button>
          <div style="width:1px;height:18px;background:#808080;margin:0 4px;"></div>
          <div style="display:flex;align-items:center;gap:3px;padding:1px 8px;background:#000080;">
            <span style="font-size:11px;font-weight:bold;color:#fff;letter-spacing:1px;">AEGIS</span>
            <span style="font-size:9px;color:#afffaf;font-weight:bold;">SECURE</span>
          </div>
        </div>

        <!-- Menu bar -->
        <div style="background:#c0c0c0;border-bottom:1px solid #808080;padding:1px 2px;display:flex;flex-shrink:0;">
          ${['File','Edit','View','Favorites','Tools','Help'].map(m=>`
            <span style="padding:2px 8px;font-size:11px;cursor:pointer;color:#000;"
              onmouseover="this.style.background='#000080';this.style.color='#fff'"
              onmouseout="this.style.background='';this.style.color='#000'">${m}</span>`).join('')}
        </div>

        <!-- Page content -->
        <div id="browser-content" style="flex:1;overflow:auto;background:#fff;">${page.content()}</div>

        <!-- Status bar -->
        <div style="background:#c0c0c0;border-top:2px solid #808080;padding:1px 4px;display:flex;justify-content:space-between;align-items:center;flex-shrink:0;height:18px;">
          <div style="display:flex;gap:4px;align-items:center;">
            <div style="border:1px inset #808080;padding:0 8px;font-size:10px;height:14px;line-height:14px;" id="browser-status">Done</div>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <span style="font-size:9px;color:#1a5a1a;font-weight:bold;">🔒 AEGIS Verified</span>
            <div style="border:1px inset #808080;padding:0 8px;font-size:9px;height:14px;line-height:14px;">Internet zone</div>
          </div>
        </div>
      </div>
    `;
    Apps.browser._currentHistory = history;
    Apps.browser._histIdx = histIdx;
    Apps.browser._pages = pages;
    Apps.browser._container = container;
    const st = container.querySelector('#browser-status');
    if (st) st.textContent = 'Done - ' + page.title;
  },

  _goBack() {
    if (Apps.browser._histIdx <= 0) return;
    Apps.browser._histIdx--;
    const p = Apps.browser._currentHistory[Apps.browser._histIdx];
    Apps.browser._renderPage(Apps.browser._container, Apps.browser._pages, p, Apps.browser._currentHistory, Apps.browser._histIdx);
  },

  _goFwd() {
    if (Apps.browser._histIdx >= Apps.browser._currentHistory.length - 1) return;
    Apps.browser._histIdx++;
    const p = Apps.browser._currentHistory[Apps.browser._histIdx];
    Apps.browser._renderPage(Apps.browser._container, Apps.browser._pages, p, Apps.browser._currentHistory, Apps.browser._histIdx);
  },

  _goAddr(val, container) {
    val = val.trim().toLowerCase();
    if (!val) return;
    // Internal pages
    if (val.includes('shopzone') || val.includes('shop') || val === 'aegis://shop') { Apps.browser._navigate('shop', container); return; }
    if (val.includes('news') || val.includes('ainews')) { Apps.browser._navigate('news', container); return; }
    if (val.includes('verify') || val.includes('passport-check')) { Apps.browser._navigate('passport-check', container); return; }
    if (val.includes('docs') || val.includes('developer')) { Apps.browser._navigate('docs', container); return; }
    if (val === 'aegis://home' || val === '' || val === 'about:home' || val === 'home') { Apps.browser._navigate('home', container); return; }
    // Known external domains
    const knownDomains = ['amazon','google','github','microsoft','flipkart','meesho','youtube','wikipedia'];
    const matched = knownDomains.find(d => val.includes(d));
    if (matched) { Apps.browser._loadExternal(matched + '.com', container); return; }
    // Treat as search query
    Apps.browser._loadSearch(val, container);
  },

  _loadSearch(query, container) {
    const c = container || Apps.browser._container;
    const addrEl = c.querySelector('#browser-addr');
    const statusEl = c.querySelector('#browser-status');
    const contentEl = c.querySelector('#browser-content');
    if (addrEl) addrEl.value = 'aegis://search?q=' + encodeURIComponent(query);
    if (statusEl) statusEl.textContent = 'Searching...';
    if (contentEl) contentEl.innerHTML = `<div style="padding:40px;text-align:center;color:#444;">
      <div style="font-size:24px;margin-bottom:8px;">🔍</div>
      <div style="font-size:12px;font-weight:bold;">Searching via AEGIS...</div>
    </div>`;
    setTimeout(() => Apps.browser._showFallbackResults(query, c), 700);
  },

  _showFallbackResults(query, container) {
    const c = container || Apps.browser._container;
    const agent = AEGIS.agents[0];
    const contentEl = c ? c.querySelector('#browser-content') : null;
    const statusEl = c ? c.querySelector('#browser-status') : null;
    if (statusEl) statusEl.textContent = 'Done - Search Results';
    const results = Apps.browser._generateSearchResults(query);
    if (contentEl) contentEl.innerHTML = `
      <div style="background:#fff;padding:14px 16px;font-size:11px;">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid #e0e0e0;">
          <span style="font-size:20px;font-weight:900;color:#4285f4;">G</span><span style="font-size:20px;font-weight:900;color:#ea4335;">o</span><span style="font-size:20px;font-weight:900;color:#fbbc05;">o</span><span style="font-size:20px;font-weight:900;color:#4285f4;">g</span><span style="font-size:20px;font-weight:900;color:#34a853;">l</span><span style="font-size:20px;font-weight:900;color:#ea4335;">e</span>
          <input style="flex:1;margin-left:8px;height:22px;border:2px inset #808080;font-size:11px;padding:1px 6px;" value="${query}"
            onkeydown="if(event.key==='Enter')Apps.browser._loadSearch(this.value,Apps.browser._container)">
          <button style="height:22px;padding:0 10px;background:#c0c0c0;border-top:2px solid #fff;border-left:2px solid #fff;border-right:2px solid #808080;border-bottom:2px solid #808080;font-size:10px;cursor:pointer;"
            onclick="Apps.browser._loadSearch(this.previousElementSibling.value,Apps.browser._container)">Search</button>
        </div>
        <div style="color:#555;font-size:10px;margin-bottom:10px;">
          About ${Math.floor(Math.random()*900+100)},000 results &nbsp;·&nbsp; 🛡 AEGIS Verified &nbsp;·&nbsp; Agent: <strong>${agent?agent.name:'None'}</strong>
        </div>
        ${results.map(r=>`
          <div style="margin-bottom:14px;">
            <div style="font-size:10px;color:#006621;">${r.domain}</div>
            <div style="color:#1a0dab;font-size:13px;cursor:pointer;font-weight:500;" onclick="Apps.browser._loadExternal('${r.domain}',Apps.browser._container)">${r.title}</div>
            <div style="color:#444;font-size:11px;margin-top:2px;line-height:1.5;">${r.snippet}</div>
          </div>`).join('')}
        <div style="margin-top:14px;padding:8px;background:#f0f8ff;border:1px solid #b0c8ff;font-size:10px;">
          🛡 <strong>AEGIS Verified Search</strong> — Passport: <span style="font-family:monospace;">${agent?agent.passportId:'N/A'}</span>
        </div>
      </div>`;
  },

  _generateSearchResults(query) {
    const q = query.toLowerCase();
    const results = [];
    // Shopping related
    if (q.match(/buy|shop|price|best|cheap|under|₹|rs|headphone|phone|laptop|watch|shoes|camera|keyboard/)) {
      results.push(
        { title: `Buy ${query} Online at Best Price - Amazon India`, domain: 'amazon.in', snippet: `Shop ${query} at Amazon India. Get great deals, fast delivery & easy returns. AEGIS verified merchant.` },
        { title: `${query} - Lowest Price in India - Flipkart`, domain: 'flipkart.com', snippet: `${query} with great offers. Free delivery on orders above ₹500. Flipkart Plus member benefits.` },
        { title: `${query} Price, Specs & Reviews - 91mobiles`, domain: '91mobiles.com', snippet: `Complete specs, price comparison and expert reviews for ${query}. Compare prices across 10+ stores.` },
      );
    }
    // AI / Tech
    if (q.match(/ai|artificial intelligence|machine learning|model|gpt|gemma|llm|passport|agent/)) {
      results.push(
        { title: `${query} - Latest News & Research 2026`, domain: 'techcrunch.com', snippet: `The latest developments in ${query}. Industry experts weigh in on what this means for AI safety and identity.` },
        { title: `What is ${query}? Complete Guide - Wikipedia`, domain: 'en.wikipedia.org', snippet: `${query.charAt(0).toUpperCase()+query.slice(1)} is a concept in artificial intelligence that refers to...` },
        { title: `${query} Documentation & API Reference`, domain: 'developers.google.com', snippet: `Official documentation, quickstart guides and API reference for ${query}.` },
      );
    }
    // Generic fallback — always add these
    results.push(
      { title: `${query} - Wikipedia`, domain: 'en.wikipedia.org', snippet: `${query.charAt(0).toUpperCase()+query.slice(1)} — comprehensive information from the free encyclopedia. History, details, and references.` },
      { title: `${query} - Google Search Results`, domain: 'google.com', snippet: `Find the best results for "${query}" across the web. News, images, videos and more.` },
      { title: `${query} - YouTube Videos`, domain: 'youtube.com', snippet: `Watch videos about ${query}. Tutorials, reviews, guides and more from top creators.` },
      { title: `${query} - Reddit Discussion`, domain: 'reddit.com', snippet: `Community discussion about ${query}. See what people are saying, asking and recommending.` },
    );
    return results.slice(0, 6);
  },

  _loadExternal(domain, container) {
    const c = container || Apps.browser._container;
    const agent = AEGIS.agents[0];
    const statusEl = c.querySelector('#browser-status');
    const contentEl = c.querySelector('#browser-content');
    const addrEl = c.querySelector('#browser-addr');
    if (addrEl) addrEl.value = 'https://' + domain;
    if (statusEl) statusEl.textContent = 'Connecting...';
    if (contentEl) {
      contentEl.innerHTML = `<div style="padding:40px; text-align:center; color:#444;">
        <div class="xp-spinner-lg" style="margin:0 auto 16px;"></div>
        <div style="font-size:12px; font-weight:bold;">Connecting to ${domain}...</div>
        <div style="font-size:10px; color:#888; margin-top:6px;">AEGIS verifying agent identity...</div>
      </div>`;
    }
    setTimeout(() => {
      const passportId = agent ? agent.passportId : 'AEGIS-XXXXXXXXX';
      const trust = agent ? agent.trustScore : 50;
      const grantedIcon = trust >= 50 ? '✓' : '✗';
      const grantedColor = trust >= 50 ? '#2d8a2d' : '#c02020';
      const grantedText = trust >= 50 ? 'ACCESS GRANTED' : 'ACCESS LIMITED';
      if (statusEl) statusEl.textContent = 'Done - ' + domain;
      if (contentEl) {
        contentEl.innerHTML = `
          <div style="background:#fff; padding:20px; font-size:11px;">
            <div style="background:linear-gradient(135deg,#1f4fb8 0%,#245edb 100%); color:#fff; padding:12px 16px; margin-bottom:14px; display:flex; align-items:center; gap:12px;">
              <div style="font-size:28px;">🌐</div>
              <div>
                <div style="font-size:14px; font-weight:bold;">${domain}</div>
                <div style="font-size:10px; opacity:0.8;">External Website</div>
              </div>
              <div style="margin-left:auto; background:rgba(0,0,0,0.3); padding:6px 12px; border-radius:3px; text-align:center;">
                <div style="font-size:18px; color:${grantedColor}; font-weight:bold;">${grantedIcon}</div>
                <div style="font-size:9px; color:${grantedColor}; font-weight:bold;">${grantedText}</div>
              </div>
            </div>
            <div style="background:#f5f9e8; border:1px solid #2d8a2d; padding:10px 14px; margin-bottom:12px;">
              <div style="font-weight:bold; color:#1a5a1a; margin-bottom:4px;">AEGIS Passport Verified</div>
              <div style="display:flex; gap:20px; font-size:10px;">
                <div><span style="color:#555;">Agent:</span> <strong>${agent ? agent.name : 'None'}</strong></div>
                <div><span style="color:#555;">Passport:</span> <strong style="font-family:monospace;">${passportId}</strong></div>
                <div><span style="color:#555;">Trust:</span> <strong>${trust}/100</strong></div>
              </div>
            </div>
            <div style="color:#888; text-align:center; padding:30px; border:2px dashed #ccc; font-size:12px;">
              <div style="font-size:24px; margin-bottom:8px;">&#127760;</div>
              <div style="font-weight:bold; margin-bottom:4px;">${domain}</div>
              <div style="font-size:10px;">External site content loaded via AEGIS secure proxy.</div>
              <div style="font-size:10px; color:#aaa; margin-top:4px;">This is a simulated browser in the AEGIS demo environment.</div>
            </div>
          </div>`;
      }
    }, 900);
  },

  _shopPage(container) {
    const products = [
      { id: 'p1', name: 'boAt Rockerz 450 Headphones', price: 1299, img: '🎧', cat: 'Electronics' },
      { id: 'p2', name: 'Fastrack Reflex Smartwatch', price: 2995, img: '⌚', cat: 'Wearables' },
      { id: 'p3', name: 'Prestige 750W Mixer Grinder', price: 2199, img: '🌀', cat: 'Kitchen' },
      { id: 'p4', name: 'Milton Thermosteel Flask', price: 449, img: '🍶', cat: 'Accessories' },
      { id: 'p5', name: 'Fujifilm Instax Mini 12', price: 5999, img: '📷', cat: 'Electronics' },
      { id: 'p6', name: "Levi's 511 Slim Fit Jeans", price: 1799, img: '👖', cat: 'Clothing' },
    ];
    return `
      <div style="background:#fff; min-height:100%;">
        <div style="background:linear-gradient(180deg,#ff6600 0%,#cc4400 100%); padding:10px 16px; color:#fff; display:flex; align-items:center; justify-content:space-between;">
          <div style="font-size:18px; font-weight:900; font-family:'Trebuchet MS'; letter-spacing:2px;">AEGIS ShopZone</div>
          <div style="font-size:10px; background:rgba(0,0,0,0.2); padding:4px 10px; display:flex; align-items:center; gap:6px;">
            <span style="color:#afffaf; font-weight:bold;">&#10003; AEGIS PARTNER</span>
            <span style="opacity:0.7;">Passport-Verified Commerce</span>
          </div>
        </div>
        <div style="background:#fff8f0; border-bottom:1px solid #ffc080; padding:6px 16px; font-size:10px; color:#884400;">
          All purchases verified via AEGIS AI Passport · Spend limit: ₹${(AEGIS.agents[0] && AEGIS.agents[0].limits && AEGIS.agents[0].limits.spending ? AEGIS.agents[0].limits.spending.perRequest : 10000).toLocaleString('en-IN')} per transaction
        </div>
        <div style="padding:16px; display:grid; grid-template-columns:repeat(3,1fr); gap:10px;">
          ${products.map(p => `
            <div style="background:#fff; border:2px solid #808080; padding:0;">
              <div style="font-size:36px; text-align:center; padding:12px; background:#f5f5f5;">${p.img}</div>
              <div style="padding:8px;">
                <div style="font-size:10px; color:#888;">${p.cat}</div>
                <div style="font-weight:bold; margin:2px 0; font-size:11px;">${p.name}</div>
                <div style="font-size:13px; color:#c04000; font-weight:bold; margin-bottom:6px;">₹${p.price.toLocaleString('en-IN')}</div>
                <button class="xp-btn xp-btn-primary" style="width:100%; font-size:10px; padding:4px;"
                  onclick="Apps.browser._addToCart('${p.id}', '${p.name}', ${p.price})">
                  Add to Cart
                </button>
              </div>
            </div>`).join('')}
        </div>
        <div id="shop-cart-area" style="padding:0 16px 16px;"></div>
      </div>`;
  },

  _addToCart(id, name, price) {
    if (!Apps.browser._cart) Apps.browser._cart = [];
    const existing = Apps.browser._cart.find(i => i.id === id);
    if (existing) existing.qty++;
    else Apps.browser._cart.push({ id, name, price, qty: 1 });
    Apps.browser._renderCart(Apps.browser._container);
  },

  _renderCart(container) {
    if (!container) return;
    const cart = Apps.browser._cart || [];
    const area = container.querySelector('#shop-cart-area');
    if (!area) return;
    if (!cart.length) { area.innerHTML = ''; return; }
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    area.innerHTML = `
      <div style="background:#fff8e0; border:2px solid #c89020; padding:12px;">
        <div style="font-weight:bold; color:#664400; margin-bottom:8px;">🛒 Cart (${cart.length} item${cart.length>1?'s':''})</div>
        ${cart.map(i=>`<div style="display:flex; justify-content:space-between; padding:3px 0; border-bottom:1px solid #eee; font-size:10px;">
          <span>${i.name} x${i.qty}</span><span>₹${(i.price*i.qty).toLocaleString('en-IN')}</span></div>`).join('')}
        <div style="display:flex; justify-content:space-between; font-weight:bold; margin-top:8px; font-size:12px;">
          <span>Total:</span><span style="color:#c04000;">₹${total.toLocaleString('en-IN')}</span>
        </div>
        <button class="xp-btn xp-btn-primary" style="margin-top:8px; width:100%;"
          onclick="Apps.browser._startCheckout(${total})">
          Proceed to Checkout
        </button>
      </div>`;
  },

  _startCheckout(total) {
    const agent = AEGIS.agents[0];
    if (!agent) {
      notify({ type: 'warn', title: 'No Passport', text: 'Register an AI agent first to shop with passport verification.' });
      return;
    }
    // Run through Gemma analysis
    const analysis = Gemma.analyze({ agent, action: 'PURCHASE', target: 'shopzone.com', amount: total });
    const status = analysis.decision === 'deny' ? 'rejected' : analysis.decision === 'review' ? 'pending' : 'approved';
    AEGIS.addActivity({
      agentId: agent.id, agentName: agent.name,
      action: 'PURCHASE', target: 'shopzone.com',
      icon: '🛒', amount: total, status,
      reasoning: analysis.summary, gemma: analysis,
    });

    // Show checkout dialog
    const dialog = document.createElement('div');
    dialog.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.5);z-index:99999;display:flex;align-items:center;justify-content:center;';
    const decisionColor = analysis.decision === 'approve' ? '#2d8a2d' : analysis.decision === 'deny' ? '#c02020' : '#c89020';
    const decisionIcon = analysis.decision === 'approve' ? '&#10003;' : analysis.decision === 'deny' ? '&#10007;' : '&#9888;';
    const issued = new Date(agent.issuedAt);
    const expiry = new Date(agent.issuedAt + 365*24*60*60*1000);

    dialog.innerHTML = `
      <div style="background:#ece9d8; border:3px solid #0055ea; width:480px; max-width:95vw; border-radius:8px 8px 0 0; box-shadow:2px 2px 20px rgba(0,0,0,0.5);">
        <div style="background:linear-gradient(180deg,#0997ff 0%,#0051d0 100%); color:#fff; padding:5px 10px; font-weight:bold; display:flex; align-items:center; justify-content:space-between; border-radius:5px 5px 0 0;">
          <span>&#128274; Secure Checkout — AEGIS Passport Verification</span>
          <button style="background:linear-gradient(180deg,#e08585 0%,#c83939 100%); border:1px solid #501010; color:#fff; font-weight:bold; width:20px; height:20px; cursor:pointer; border-radius:2px;" onclick="this.closest('[style*=position]').remove(); Apps.browser._cart=[];">&#10005;</button>
        </div>
        <div style="padding:14px;">
          <div style="text-align:center; margin-bottom:12px;">
            <div style="font-size:10px; color:#555; margin-bottom:4px;">Presenting AEGIS AI Passport for verification...</div>
            <div style="background:linear-gradient(135deg,#0a1850 0%,#1f4fb8 40%,#2860c8 60%,#1f4fb8 100%); border-radius:8px; padding:12px 16px; color:#fff; text-align:left; border:1px solid #6cb6ff; position:relative; overflow:hidden;">
              <div style="position:absolute; top:0; left:0; right:0; height:50%; background:linear-gradient(180deg,rgba(255,255,255,0.08) 0%,transparent 100%); pointer-events:none;"></div>
              <div style="display:flex; align-items:center; gap:12px; margin-bottom:10px;">
                <div style="font-size:28px; background:rgba(255,255,255,0.15); width:48px; height:48px; display:flex; align-items:center; justify-content:center; border-radius:4px; border:1px solid rgba(255,255,255,0.3);">&#129302;</div>
                <div>
                  <div style="font-size:14px; font-weight:bold; letter-spacing:1px;">${agent.name}</div>
                  <div style="font-size:10px; opacity:0.7;">${agent.owner}</div>
                  <div style="font-size:9px; opacity:0.6; margin-top:2px;">${agent.organization}</div>
                </div>
                <div style="margin-left:auto; text-align:right;">
                  <div style="font-size:20px; font-weight:bold; color:#ffd700;">${agent.trustScore}</div>
                  <div style="font-size:8px; opacity:0.7;">TRUST SCORE</div>
                </div>
              </div>
              <div style="display:flex; gap:12px; font-size:9px; opacity:0.8; border-top:1px solid rgba(255,255,255,0.2); padding-top:8px;">
                <div><div style="opacity:0.6;">PASSPORT ID</div><div style="font-family:monospace; letter-spacing:1px;">${agent.passportId}</div></div>
                <div><div style="opacity:0.6;">ISSUED</div><div>${issued.toLocaleDateString()}</div></div>
                <div><div style="opacity:0.6;">EXPIRES</div><div>${expiry.toLocaleDateString()}</div></div>
              </div>
              <div style="background:rgba(0,0,0,0.3); margin-top:8px; padding:4px 6px; font-family:monospace; font-size:8px; letter-spacing:1px; opacity:0.7;">
                P&lt;AEGIS${agent.name.toUpperCase().padEnd(20).slice(0,20)}&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
              </div>
            </div>
          </div>
          <div style="background:${analysis.decision==='approve'?'#f0fff0':analysis.decision==='deny'?'#fff0f0':'#fffbe0'}; border:2px solid ${decisionColor}; padding:10px; margin-bottom:12px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="font-size:24px; color:${decisionColor}; font-weight:bold;">${decisionIcon}</div>
              <div>
                <div style="font-weight:bold; color:${decisionColor}; font-size:12px;">AEGIS Decision: ${analysis.decision.toUpperCase()}</div>
                <div style="font-size:10px; color:#555; margin-top:2px;">${analysis.summary}</div>
              </div>
              <div style="margin-left:auto; text-align:center;">
                <div style="font-size:16px; font-weight:bold; color:${decisionColor};">${analysis.riskScore}</div>
                <div style="font-size:8px; color:#888;">RISK</div>
              </div>
            </div>
          </div>
          ${analysis.decision !== 'deny' ? `
          <div style="display:flex; justify-content:space-between; align-items:center; font-size:12px; margin-bottom:12px;">
            <span style="font-weight:bold;">Order Total:</span>
            <span style="font-size:16px; color:#c04000; font-weight:bold;">₹${parseFloat(total).toLocaleString('en-IN')}</span>
          </div>
          <button class="xp-btn xp-btn-primary" style="width:100%; font-size:12px; padding:6px;" onclick="Apps.browser._confirmOrder(${total}, this)">
            &#128274; Confirm Payment — ₹${parseFloat(total).toLocaleString('en-IN')}
          </button>` : `
          <div style="text-align:center; padding:10px; color:#c02020; font-weight:bold;">
            Purchase blocked by AEGIS. Enable purchase permissions or increase trust score.
          </div>
          <button class="xp-btn" style="width:100%;" onclick="this.closest('[style*=position]').remove();">Close</button>`}
        </div>
      </div>`;
    document.body.appendChild(dialog);
    Apps.browser._cart = [];
  },

  _confirmOrder(total, btn) {
    btn.textContent = 'Processing...';
    btn.disabled = true;
    setTimeout(() => {
      const days = Math.floor(Math.random() * 5) + 2;
      const deliveryDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toLocaleDateString();
      btn.closest('[style*=position]').innerHTML = `
        <div style="background:#ece9d8; border:3px solid #2d8a2d; padding:24px; text-align:center; border-radius:8px;">
          <div style="font-size:48px; margin-bottom:8px;">&#127881;</div>
          <div style="font-size:16px; font-weight:bold; color:#1a5a1a; margin-bottom:8px;">Order Confirmed!</div>
          <div style="font-size:11px; color:#444; margin-bottom:12px;">Your order of <strong>₹${parseFloat(total).toLocaleString('en-IN')}</strong> has been placed.</div>
          <div style="background:#fff; border:1px solid #2d8a2d; padding:10px; font-size:11px; margin-bottom:16px;">
            <div style="color:#2d8a2d; font-weight:bold; margin-bottom:4px;">&#10003; Verified via AEGIS AI Passport</div>
            <div>Estimated delivery: <strong>${deliveryDate}</strong></div>
            <div style="font-size:9px; color:#888; margin-top:4px;">Transaction logged in AEGIS Activity Ledger.</div>
          </div>
          <button class="xp-btn xp-btn-primary" onclick="this.closest('[style*=position]').remove(); notify({type:'success',title:'Order Placed',text:'Your order will arrive by ${deliveryDate}.'})">Done</button>
        </div>`;
    }, 1500);
  },

  _passportCheckPage(container) {
    return `<div style="padding:20px; font-size:11px;">
      <div style="font-size:16px; font-weight:bold; color:#003c8c; margin-bottom:12px;">AEGIS Passport Verifier</div>
      <div style="background:#f5f5f5; border:1px solid #ccc; padding:12px; margin-bottom:12px;">
        <div style="margin-bottom:8px; font-weight:bold;">Enter Passport ID:</div>
        <div style="display:flex; gap:8px;">
          <input class="xp-input" id="passport-verify-input" placeholder="AEGIS-XXXXXXXXXXXX" style="flex:1;">
          <button class="xp-btn xp-btn-primary" onclick="Apps.browser._verifyPassport()">Verify</button>
        </div>
        ${AEGIS.agents.length ? `<div style="margin-top:6px; font-size:10px; color:#555;">Registered: ${AEGIS.agents.map(a=>`<span style="cursor:pointer;color:#1f4fb8;" onclick="document.getElementById('passport-verify-input').value='${a.passportId}'">${a.passportId}</span>`).join(', ')}</div>` : ''}
      </div>
      <div id="passport-verify-result"></div>
    </div>`;
  },

  _verifyPassport() {
    const val = document.getElementById('passport-verify-input')?.value?.trim();
    const res = document.getElementById('passport-verify-result');
    if (!res) return;
    const agent = AEGIS.agents.find(a => a.passportId === val);
    if (!agent) {
      res.innerHTML = `<div style="background:#fff0f0; border:1px solid #c02020; padding:10px; color:#c02020;"><strong>&#10007; Not Found</strong> — Passport ID "${val}" is not registered on the AEGIS network.</div>`;
      return;
    }
    const issued = new Date(agent.issuedAt).toLocaleDateString();
    const expiry = new Date(agent.issuedAt + 365*24*60*60*1000).toLocaleDateString();
    res.innerHTML = `
      <div style="background:#f0fff0; border:2px solid #2d8a2d; padding:12px;">
        <div style="color:#1a5a1a; font-weight:bold; margin-bottom:8px;">&#10003; VALID AEGIS PASSPORT</div>
        <table class="xp-table" style="font-size:10px;">
          <tr><th style="width:140px;">Agent Name</th><td>${agent.name}</td></tr>
          <tr><th>Owner</th><td>${agent.owner}</td></tr>
          <tr><th>Trust Score</th><td><strong>${agent.trustScore}/100</strong> (${agent.trustLevel})</td></tr>
          <tr><th>Issued</th><td>${issued}</td></tr>
          <tr><th>Expires</th><td>${expiry}</td></tr>
          <tr><th>Signature</th><td style="font-family:monospace; font-size:9px; color:#2d8a2d;">VALID &#10003;</td></tr>
        </table>
      </div>`;
  },
};

window.Apps = window.Apps || {};
