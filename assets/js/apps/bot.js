/* AEGIS — ZYANIX Bot (AI Command Assistant)
   A conversational AI bot that understands commands, simulates
   actions (browsing, shopping), and shows passport verification
   in real time. Styled like an MSN Messenger / early chat client. */

Apps.bot = {
  title: 'ZYANIX Assistant',
  icon: 'ZA',
  _messages: [],
  _typing: false,

  render(container, opts) {
    Apps.bot._messages = [];
    Apps.bot._container = container;

    container.innerHTML = `
      <div style="display:flex; flex-direction:column; height:100%; background:#c0c0c0;">
        <div style="background:#000080; padding:4px 8px; color:#fff; display:flex; align-items:center; gap:8px; flex-shrink:0; border-bottom:2px solid #000;">
          <div style="width:24px; height:24px; background:#c0c0c0; border-top:1px solid #fff; border-left:1px solid #fff; border-right:1px solid #808080; border-bottom:1px solid #808080; display:flex; align-items:center; justify-content:center; font-size:13px; font-weight:900; color:#000080; font-family:Arial;">Z</div>
          <div>
            <div style="font-size:11px; font-weight:bold;">ZYANIX Assistant</div>
            <div style="font-size:9px; opacity:0.8;">AEGIS AI Agent &#9632; Online</div>
          </div>
          <div style="margin-left:auto; font-size:9px; background:rgba(0,128,0,0.4); padding:2px 6px; border:1px solid #00ff00;">
            &#9632; AEGIS ON
          </div>
        </div>
        <div style="background:#ffffe0; border-bottom:2px solid #808080; border-top:1px solid #fff; padding:3px 8px; font-size:10px; color:#000; flex-shrink:0;">
          Try: <strong>"buy headphones"</strong>, <strong>"order laptop"</strong>, <strong>"my orders"</strong>, <strong>"show passport"</strong>
        </div>
        <div id="bot-messages" style="flex:1; overflow:auto; padding:6px; display:flex; flex-direction:column; gap:4px; background:#fff; border-top:2px solid #808080; border-left:2px solid #808080; border-right:2px solid #fff; border-bottom:2px solid #fff; margin:4px;"></div>
        <div id="bot-typing" style="padding:2px 10px; font-size:10px; color:#000080; font-style:italic; min-height:16px; flex-shrink:0;"></div>
        <div style="background:#c0c0c0; border-top:1px solid #808080; padding:4px 6px; display:flex; gap:4px; flex-shrink:0;">
          <input id="bot-input" class="xp-input" placeholder="Type a command..." style="flex:1;" onkeydown="if(event.key==='Enter'){Apps.bot._sendMessage();}">
          <button class="xp-btn" onclick="Apps.bot._sendMessage()" style="padding:2px 12px; font-size:11px; font-weight:bold;">Send</button>
        </div>
        <div style="background:#c0c0c0; border-top:1px solid #808080; padding:3px 4px; display:flex; gap:3px; flex-wrap:wrap; flex-shrink:0;">
          ${['Buy Headphones','Buy Watch','Order Laptop','My Orders','Show Passport','Shop Now','Trust Score'].map(c=>`
            <span class="bot-quick-cmd" onclick="Apps.bot._quickCmd('${c}')">${c}</span>`).join('')}
          <span class="bot-quick-cmd" style="background:#800000;color:#fff;margin-left:auto;" onclick="Apps.bot._resetSystem()">⟳ Reset System</span>
        </div>
      </div>`;

    // Welcome message
    setTimeout(() => {
      Apps.bot._addMessage('bot', `Hello! I am the <strong>ZYANIX Assistant</strong>, your AEGIS-powered AI agent.
      <br><br>I can help you:
      <ul style="margin:4px 0 4px 16px;">
        <li>Browse the web with passport verification</li>
        <li>Shop online and pay securely using your AEGIS passport</li>
        <li>Show and verify your digital passport</li>
        <li>Check trust scores and activity logs</li>
        <li>Manage agent permissions</li>
      </ul>
      What would you like to do?`);
    }, 300);
  },

  _quickCmd(cmd) {
    const input = document.getElementById('bot-input');
    if (input) input.value = cmd;
    Apps.bot._sendMessage();
  },

  _sendMessage() {
    const input = document.getElementById('bot-input');
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    Apps.bot._addMessage('user', text);
    Apps.bot._processCommand(text);
  },

  _addMessage(from, html) {
    const area = document.getElementById('bot-messages');
    if (!area) return;
    const msg = document.createElement('div');
    msg.style.cssText = `display:flex; align-items:flex-start; gap:6px; margin-bottom:2px; ${from==='user' ? 'flex-direction:row-reverse;' : ''}`;

    const avatar = document.createElement('div');
    avatar.style.cssText = `width:22px; height:22px; flex-shrink:0; display:flex; align-items:center; justify-content:center; font-size:10px; font-weight:bold; color:#fff; font-family:Arial; ${from==='bot' ? 'background:#000080;' : 'background:#800000;'} border-top:1px solid ${from==='bot'?'#4040ff':'#ff4040'}; border-left:1px solid ${from==='bot'?'#4040ff':'#ff4040'}; border-right:1px solid #000; border-bottom:1px solid #000;`;
    avatar.textContent = from === 'bot' ? 'Z' : 'U';

    const bubble = document.createElement('div');
    bubble.style.cssText = `max-width:82%; padding:5px 8px; font-size:11px; line-height:1.5; border-top:2px solid ${from==='bot'?'#fff':'#808080'}; border-left:2px solid ${from==='bot'?'#fff':'#808080'}; border-right:2px solid ${from==='bot'?'#808080':'#fff'}; border-bottom:2px solid ${from==='bot'?'#808080':'#fff'}; background:${from==='bot'?'#c0c0c0':'#000080'}; color:${from==='bot'?'#000':'#fff'};`;
    bubble.innerHTML = html;

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    area.appendChild(msg);
    area.scrollTop = area.scrollHeight;
  },

  _showTyping() {
    const el = document.getElementById('bot-typing');
    if (el) el.textContent = 'ZYANIX is typing...';
  },

  _hideTyping() {
    const el = document.getElementById('bot-typing');
    if (el) el.textContent = '';
  },

  _processCommand(text) {
    const t = text.toLowerCase().trim();
    Apps.bot._showTyping();
    const delay = 600 + Math.random() * 400;
    setTimeout(() => {
      Apps.bot._hideTyping();

      // ── 1. CLEAR ORDERS ──
      if (t === 'clear orders' || t === 'delete orders' || t === 'remove orders' || t.includes('clear order') || t.includes('delete order') || t.includes('orders hatao') || t.includes('order delete') || t.includes('reset orders')) {
        AEGIS.activity = AEGIS.activity.filter(a => a.action !== 'PURCHASE');
        AEGIS.save();
        Apps.bot._addMessage('bot', '🗑️ All orders cleared successfully!');
        return;
      }

      // ── 2. MY ORDERS (must be FIRST before any "order" keyword check) ──
      if (t === 'my orders' || t === 'orders' || t === 'my purchases' ||
          t.includes('show orders') || t.includes('order history') ||
          t.includes('order list') || t.includes('past orders') ||
          (t.includes('my') && t.includes('order')) ||
          (t.includes('order') && t.includes('history'))) {
        const purchases = AEGIS.activity.filter(a => a.action === 'PURCHASE').slice(0, 10);
        if (!purchases.length) {
          Apps.bot._addMessage('bot', '📦 No orders placed yet. Say <strong>"buy headphones"</strong> to place your first order!');
          return;
        }
        const rows = purchases.map(p => {
          const d = new Date(p.timestamp);
          const dateStr = d.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
          const statusColor = p.status === 'approved' ? '#1a5a1a' : '#800000';
          const statusIcon = p.status === 'approved' ? '✅' : '⛔';
          return `<div style="display:grid;grid-template-columns:20px 1fr 80px 55px;gap:4px;align-items:center;padding:5px 0;border-bottom:1px solid #e0e0e0;font-size:10px;">
            <div>${p.icon || '🛒'}</div>
            <div><div style="font-weight:bold;">${(p.target||'Item').split('/').pop().trim()}</div><div style="color:#555;font-size:9px;">${dateStr}</div></div>
            <div style="font-weight:bold;color:#800000;">₹${(p.amount||0).toLocaleString('en-IN')}</div>
            <div style="color:${statusColor};font-weight:bold;font-size:9px;">${statusIcon} ${p.status==='approved'?'Done':'Blocked'}</div>
          </div>`;
        }).join('');
        Apps.bot._addMessage('bot', `<div style="font-weight:bold;margin-bottom:8px;">📦 Your Orders (${purchases.length})</div>${rows}<div style="display:flex;gap:6px;margin-top:8px;"><button class="xp-btn" style="font-size:10px;flex:1;" onclick="openWindow('activity')">Full Log</button><button class="xp-btn xp-btn-danger" style="font-size:10px;" onclick="Apps.bot._quickCmd('clear orders')">🗑️ Clear All</button></div>`);
        return;
      }

      // ── 2. BROWSER ──
      if (t.includes('browser') || t.includes('open browser') || t.includes('internet')) {
        Apps.bot._addMessage('bot', 'Opening <strong>AegisExplorer</strong>...');
        setTimeout(() => openWindow('browser'), 400);
        return;
      }

      // ── 3. SHOW PASSPORT ──
      if (t.includes('passport') || t.includes('show passport') || t.includes('my passport') || t.includes('identity')) {
        const agent = AEGIS.agents[0];
        if (!agent) { Apps.bot._addMessage('bot', 'No passport. <button class="xp-btn xp-btn-primary" style="font-size:10px;" onclick="openWindow(\'registry\')">Register Agent</button>'); return; }
        const issued = new Date(agent.issuedAt).toLocaleDateString('en-IN');
        const expiry = new Date(agent.issuedAt + 365*24*60*60*1000).toLocaleDateString('en-IN');
        Apps.bot._addMessage('bot', `<div style="background:linear-gradient(135deg,#0a1850 0%,#1f4fb8 100%);color:#fff;padding:12px;margin-top:6px;font-size:10px;border:1px solid #6cb6ff;">
          <div style="font-size:13px;font-weight:bold;letter-spacing:1px;margin-bottom:4px;">🛡 ${agent.name}</div>
          <div style="opacity:0.8;margin-bottom:4px;">${agent.owner} · ${agent.organization}</div>
          <div style="font-family:monospace;color:#ffd700;margin:4px 0;">${agent.passportId}</div>
          <div style="display:flex;gap:12px;font-size:9px;opacity:0.8;border-top:1px solid rgba(255,255,255,0.2);padding-top:6px;margin-top:6px;">
            <span>Issued: ${issued}</span><span>Expires: ${expiry}</span><span>Trust: <b style="color:#ffd700;">${agent.trustScore}/100</b></span>
          </div>
          <div style="margin-top:6px;font-size:9px;opacity:0.7;">Limit: ₹${(agent.limits&&agent.limits.spending?agent.limits.spending.perRequest:10000).toLocaleString('en-IN')} · makePurchases ✅</div>
        </div>
        <button class="xp-btn xp-btn-primary" style="margin-top:8px;font-size:10px;" onclick="openWindow('passportMgr')">View Full Passport</button>`);
        return;
      }

      // ── 4. TRUST SCORE ──
      if (t.includes('trust') || t.includes('score') || t.includes('reputation')) {
        const a = AEGIS.agents[0];
        if (!a) { Apps.bot._addMessage('bot', 'No agents registered.'); return; }
        Apps.bot._addMessage('bot', `<div style="padding:8px;font-size:11px;"><div style="font-weight:bold;margin-bottom:6px;">Trust Score: ${a.name}</div>
          <div style="display:flex;align-items:center;gap:8px;">
            <div style="flex:1;height:12px;background:#ddd;"><div style="width:${a.trustScore}%;height:100%;background:${a.trustScore>=70?'#1a5a1a':'#c89020'};"></div></div>
            <span style="font-weight:bold;color:${a.trustScore>=70?'#1a5a1a':'#c89020'};">${a.trustScore}/100</span>
          </div>
          <div style="margin-top:4px;font-size:10px;color:#555;">✅ ${a.approvedCount} approved &nbsp; ⛔ ${a.rejectedCount} rejected</div>
        </div><button class="xp-btn" style="margin-top:4px;font-size:10px;" onclick="openWindow('trust')">Open Trust Network</button>`);
        return;
      }

      // ── 5. LAPTOP ──
      if (t.includes('laptop') || t.includes('notebook') || t.includes('pc order')) {
        Apps.bot._addMessage('bot', '🤝 Opening AI Price Negotiator for laptop — watch me get you the best deal!');
        setTimeout(() => {
          openWindow('negotiate');
          setTimeout(() => Apps.negotiate._selectProductByKeyword('laptop'), 800);
        }, 400);
        return;
      }

      // ── 6. BUY / ORDER any item — route through negotiator ──
      const buyTriggers = ['buy','purchase','krder','kharido','chahiye','lena hai','manga','book','get me','find me','krdo','order kro','order kar','mujhe','mere liye'];
      if (buyTriggers.some(w => t.includes(w)) || (t.includes('order') && !t.includes('my order') && !t.includes('order history'))) {
        Apps.bot._addMessage('bot', `🤝 Opening <strong>AI Price Negotiator</strong> — I'll negotiate the best price for you first, then order!`);
        setTimeout(() => {
          openWindow('negotiate');
          setTimeout(() => Apps.negotiate._selectProductByKeyword(text), 800);
        }, 400);
        return;
      }

      // ── 7. SHOP NOW ──
      if (t.includes('shop') || t.includes('shopping') || t === 'shop now') {
        openWindow('browser', { startPage: 'shop' });
        Apps.bot._addMessage('bot', 'Opening <strong>AEGIS ShopZone</strong>...');
        return;
      }

      // ── 8. ACTIVITY LOG ──
      if (t.includes('activity') || t.includes('log') || t.includes('history')) {
        Apps.bot._addMessage('bot', 'Opening Activity Log...');
        setTimeout(() => openWindow('activity'), 300);
        return;
      }

      // ── 9. GEMMA / SIMULATE ──
      if (t.includes('gemma') || t.includes('simulate') || t.includes('analyze')) {
        Apps.bot._addMessage('bot', 'Running Gemma AI verification...');
        setTimeout(() => { simulateRandomRequest(); openWindow('gemma'); }, 400);
        return;
      }

      // ── 10. SHOPPING HINTS (Hinglish fallback) ──
      const shoppingHints = ['chahiye','lena','manga','krder','kharido','under','₹','rs ','rupee','accha','sasta','cheap','best','wala','wali'];
      if (shoppingHints.some(w => t.includes(w))) {
        Apps.bot._autoOrderItem(text); return;
      }

      // ── DEFAULT ──
      Apps.bot._addMessage('bot', `Try: <strong>"buy headphones"</strong>, <strong>"order laptop"</strong>, or click <strong>My Orders</strong> to see past orders.`);

    }, delay);
  },
};

// _autoOrderLaptop — bot picks a laptop, places full order with AEGIS passport verification
Apps.bot._autoOrderLaptop = function() {
  const agent = AEGIS.agents[0];
  if (!agent) {
    Apps.bot._addMessage('bot', '<strong>No AEGIS passport found!</strong> Please register an agent first.<br><button class="xp-btn xp-btn-primary" style="margin-top:6px;" onclick="openWindow(\'registry\')">Register Agent</button>');
    return;
  }
  const laptops = [
    { name: 'HP 15s Intel Core i3 Laptop', price: 38999, specs: 'Intel Core i3-1215U, 8GB RAM, 512GB SSD, Windows 11', store: 'Amazon India' },
    { name: 'Lenovo IdeaPad Slim 3 (Ryzen 5)', price: 42999, specs: 'AMD Ryzen 5 7520U, 8GB RAM, 512GB SSD, 15.6"', store: 'Flipkart' },
    { name: 'ASUS VivoBook 15 (i3)', price: 35999, specs: 'Intel Core i3, 8GB RAM, 512GB SSD, 15.6" FHD', store: 'Amazon India' },
    { name: 'Acer Aspire Lite AMD Ryzen 3', price: 29999, specs: 'AMD Ryzen 3 7320U, 8GB RAM, 512GB SSD, thin & light', store: 'Flipkart' },
    { name: 'Dell Inspiron 15 Core i5', price: 58999, specs: 'Intel Core i5-1334U, 16GB RAM, 512GB SSD, backlit KB', store: 'Amazon India' },
  ];

  const spendLimit = agent.limits && agent.limits.spending ? agent.limits.spending.perRequest : 10000;
  // Pick one within budget if possible, else pick cheapest
  const affordable = laptops.filter(l => l.price <= spendLimit);
  const chosen = affordable.length
    ? affordable[Math.floor(Math.random() * affordable.length)]
    : laptops.reduce((a, b) => a.price < b.price ? a : b);

  Apps.bot._addMessage('bot', 'Searching AEGIS ShopZone for the best laptop...');

  setTimeout(() => {
    Apps.bot._addMessage('bot', `Found a great match!<div style="background:#f0f4ff;border:1px solid #b0c0e0;padding:8px 10px;margin-top:6px;font-size:11px;"><div style="font-weight:bold;font-size:12px;color:#003c8c;">${chosen.name}</div><div style="color:#555;margin:3px 0;font-size:10px;">${chosen.specs}</div><div style="color:#555;font-size:10px;">📦 ${chosen.store}</div><div style="font-size:15px;font-weight:bold;color:#c04000;margin-top:4px;">₹${chosen.price.toLocaleString('en-IN')}</div></div>`);
  }, 700);

  setTimeout(() => {
    Apps.bot._addMessage('bot', `Presenting your AEGIS passport for payment authorization...<div style="background:#fff8e0;border:1px solid #c89020;padding:6px 10px;margin-top:6px;font-size:10px;"><div style="font-weight:bold;color:#664400;">🛡 Passport Verification</div><div>Agent: <strong>${agent.name}</strong></div><div>Passport: <strong style="font-family:monospace;">${agent.passportId}</strong></div><div>Trust Score: <strong>${agent.trustScore}/100</strong></div><div>Spend Limit: <strong>₹${spendLimit.toLocaleString('en-IN')}</strong></div></div>`);
  }, 1600);

  setTimeout(() => {
    const analysis = Gemma.analyze({ agent, action: 'PURCHASE', target: chosen.store.toLowerCase().replace(' ', '.') + '.com', amount: chosen.price });
    const status = analysis.decision === 'deny' ? 'rejected' : analysis.decision === 'review' ? 'pending' : 'approved';
    AEGIS.addActivity({ agentId: agent.id, agentName: agent.name, action: 'PURCHASE', target: chosen.store + ' / ' + chosen.name, icon: '💻', amount: chosen.price, status, reasoning: analysis.summary, gemma: analysis });

    const dc = analysis.decision === 'approve' ? '#1a5a1a' : analysis.decision === 'deny' ? '#800000' : '#664400';
    const di = analysis.decision === 'approve' ? '✅' : analysis.decision === 'deny' ? '⛔' : '⚠';
    Apps.bot._addMessage('bot', `Gemma AI decision:<div style="background:${analysis.decision==='approve'?'#f0fff0':analysis.decision==='deny'?'#fff0f0':'#fffbe0'};border:2px solid ${dc};padding:8px;margin-top:6px;font-size:10px;"><div style="font-weight:bold;color:${dc};">${di} ${analysis.decision.toUpperCase()} — Risk Score: ${analysis.riskScore}/100</div><div style="margin-top:4px;">${analysis.summary}</div></div>`);

    if (analysis.decision === 'deny') {
      Apps.bot._addMessage('bot', `⛔ Order blocked by AEGIS.<br>Reason: ₹${chosen.price.toLocaleString('en-IN')} exceeds your ₹${spendLimit.toLocaleString('en-IN')} spending limit.<br><button class="xp-btn" style="margin-top:6px;font-size:10px;" onclick="openWindow('passportMgr')">Update Passport Limits</button>`);
      return;
    }

    setTimeout(() => {
      const days = chosen.store === 'Amazon India' ? 2 : 3;
      const deliveryDate = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
      const dn = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
      const mn = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      const dateStr = `${dn[deliveryDate.getDay()]}, ${deliveryDate.getDate()} ${mn[deliveryDate.getMonth()]} ${deliveryDate.getFullYear()}`;
      const orderId = 'ORD-' + Math.random().toString(36).slice(2,8).toUpperCase();

      Apps.bot._addMessage('bot', `<div style="background:#f0fff0;border:2px solid #1a5a1a;padding:12px;font-size:11px;"><div style="font-size:14px;font-weight:bold;color:#1a5a1a;margin-bottom:8px;">🎉 Order Placed Successfully!</div><div style="display:grid;grid-template-columns:130px 1fr;gap:4px;font-size:10px;line-height:1.8;"><div style="color:#555;">Product:</div><div><strong>${chosen.name}</strong></div><div style="color:#555;">Store:</div><div>${chosen.store}</div><div style="color:#555;">Amount Paid:</div><div><strong style="color:#800000;">₹${chosen.price.toLocaleString('en-IN')}</strong></div><div style="color:#555;">Order ID:</div><div style="font-family:monospace;color:#003c8c;">${orderId}</div><div style="color:#555;">Verified By:</div><div>🛡 AEGIS Passport <span style="font-family:monospace;">${agent.passportId}</span></div><div style="color:#555;">📦 Delivery:</div><div style="font-weight:bold;color:#800000;font-size:13px;">${dateStr}</div></div><div style="margin-top:8px;padding-top:6px;border-top:1px solid #aad4aa;font-size:9px;color:#555;">Transaction logged in AEGIS Activity Ledger. Trust score updated.</div></div><div style="margin-top:6px;font-size:11px;">Your <strong>${chosen.name}</strong> will arrive on <strong style="color:#c04000;">${dateStr}</strong>! 🚚</div>`);
      notify({ type: 'success', title: '🛒 Laptop Ordered!', text: chosen.name + ' — Arrives: ' + dateStr, duration: 8000 });
    }, 800);
  }, 2800);
};

// _autoOrderItem — buy any item by keyword with full passport flow
Apps.bot._autoOrderItem = function(text) {
  const agent = AEGIS.agents[0];
  if (!agent) {
    Apps.bot._addMessage('bot', '⛔ No AEGIS passport found. <button class="xp-btn xp-btn-primary" style="font-size:10px;" onclick="openWindow(\'registry\')">Register Agent</button>');
    return;
  }
  const t = text.toLowerCase();
  const catalog = [
    { kw:['headphone','earphone','headset','boat','audio','music','sennheiser','jbl'], name:'boAt Rockerz 450 Bluetooth Headphones', price:1299, store:'Amazon India', emoji:'🎧' },
    { kw:['watch','smartwatch','fastrack','smart watch','wearable','घड़ी'], name:'Fastrack Reflex Beat Smartwatch', price:2995, store:'Meesho', emoji:'⌚' },
    { kw:['shoe','shoes','sneaker','nike','running','footwear','जूते'], name:'Nike Air Max 270 Running Shoes', price:4995, store:'Amazon India', emoji:'👟' },
    { kw:['phone','mobile','redmi','oneplus','smartphone','फोन','moto'], name:'Redmi Note 13 Pro (128GB)', price:17999, store:'Flipkart', emoji:'📱' },
    { kw:['flask','bottle','water bottle','milton','बोतल'], name:'Milton Thermosteel Flask 500ml', price:449, store:'Amazon India', emoji:'🍶' },
    { kw:['mixer','grinder','prestige','kitchen','मिक्सर'], name:'Prestige IRIS 750W Mixer Grinder', price:2199, store:'Flipkart', emoji:'🌀' },
    { kw:['camera','instax','fujifilm','polaroid','कैमरा'], name:'Fujifilm Instax Mini 12 Camera', price:5999, store:'Flipkart', emoji:'📷' },
    { kw:['jeans','denim','levi','clothes','clothing','कपड़े'], name:"Levi's 511 Slim Fit Jeans", price:1799, store:'Flipkart', emoji:'👖' },
    { kw:['keyboard','keybord','kyboard','mechanical','कीबोर्ड'], name:'Portronics Hydra 10 Mechanical Keyboard', price:1499, store:'Amazon India', emoji:'⌨️' },
    { kw:['mouse','mice','gaming mouse','माउस'], name:'Logitech M235 Wireless Mouse', price:999, store:'Amazon India', emoji:'🖱️' },
    { kw:['bag','backpack','laptop bag','बैग'], name:'Wildcraft 30L Laptop Backpack', price:1499, store:'Flipkart', emoji:'🎒' },
    { kw:['charger','cable','usb','adapter','चार्जर'], name:'Anker 65W USB-C Fast Charger', price:1299, store:'Amazon India', emoji:'🔌' },
    { kw:['book','novel','किताब'], name:'Atomic Habits (Hindi Edition)', price:299, store:'Amazon India', emoji:'📚' },
    { kw:['speaker','bluetooth speaker','speakers'], name:'JBL Go 3 Portable Speaker', price:2499, store:'Amazon India', emoji:'🔊' },
  ];

  const spendLimit = agent.limits && agent.limits.spending ? agent.limits.spending.perRequest : 10000;
  let chosen = catalog.find(c => c.kw.some(k => t.includes(k)));
  
  // If no match, extract item name from sentence and create dynamic product
  if (!chosen) {
    // Try to extract meaningful item name
    const stopWords = ['mere','liye','mujhe','accha','saa','sa','ek','krder','kro','krdo','order','buy','purchase','chahiye','lena','under','below','within','budget','good','best','cheap','nice','please','yaar','bhai'];
    const words = t.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w) && !/^\d+$/.test(w));
    const itemName = words.length > 0 ? words[0] : 'item';
    // Pick a random affordable product as stand-in, but label it with the requested item
    const affordable = catalog.filter(c => c.price <= spendLimit);
    const base = affordable.length ? affordable[Math.floor(Math.random() * affordable.length)] : catalog[0];
    chosen = { ...base, name: itemName.charAt(0).toUpperCase() + itemName.slice(1) + ' (Best Match)', emoji: '🛍️' };
  }

  Apps.bot._addMessage('bot', `🔍 Searching for <strong>${text}</strong> on AEGIS ShopZone...`);

  setTimeout(() => {
    Apps.bot._addMessage('bot', `Found: <strong>${chosen.emoji} ${chosen.name}</strong><div style="background:#f0f4ff;border:1px solid #b0c0e0;padding:8px;margin-top:6px;font-size:11px;"><div style="font-weight:bold;color:#003c8c;">${chosen.name}</div><div style="color:#555;font-size:10px;">📦 ${chosen.store}</div><div style="font-size:14px;font-weight:bold;color:#c04000;">₹${chosen.price.toLocaleString('en-IN')}</div></div>`);
    logPassportVerification(agent, spendLimit);
  }, 800);

  setTimeout(() => {
    const analysis = Gemma.analyze({ agent, action: 'PURCHASE', target: chosen.store.toLowerCase().replace(/ /g, '') + '.com', amount: chosen.price });
    const status = analysis.decision === 'deny' ? 'rejected' : 'approved';
    AEGIS.addActivity({ agentId: agent.id, agentName: agent.name, action: 'PURCHASE', target: chosen.store + ' / ' + chosen.name, icon: chosen.emoji, amount: chosen.price, status, reasoning: analysis.summary, gemma: analysis });

    const dc = analysis.decision === 'approve' ? '#1a5a1a' : '#800000';
    const di = analysis.decision === 'approve' ? '✅' : '⛔';
    Apps.bot._addMessage('bot', `Gemma AI: <div style="background:${analysis.decision==='approve'?'#f0fff0':'#fff0f0'};border:2px solid ${dc};padding:8px;margin-top:6px;font-size:10px;"><div style="font-weight:bold;color:${dc};">${di} ${analysis.decision.toUpperCase()} — Risk: ${analysis.riskScore}/100</div><div>${analysis.summary}</div></div>`);

    if (analysis.decision === 'deny') {
      Apps.bot._addMessage('bot', `⛔ Blocked: ₹${chosen.price.toLocaleString('en-IN')} exceeds ₹${spendLimit.toLocaleString('en-IN')} limit.`);
      return;
    }
    setTimeout(() => {
      const days = chosen.store === 'Amazon India' ? 2 : 3;
      const d = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
      const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
      const days2 = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
      const dateStr = `${days2[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
      const orderId = 'ORD-' + Math.random().toString(36).slice(2,8).toUpperCase();
      Apps.bot._addMessage('bot', `<div style="background:#f0fff0;border:2px solid #1a5a1a;padding:12px;font-size:11px;"><div style="font-size:13px;font-weight:bold;color:#1a5a1a;margin-bottom:8px;">🎉 Order Confirmed!</div><div style="display:grid;grid-template-columns:110px 1fr;gap:3px;font-size:10px;line-height:1.8;"><div style="color:#555;">Product:</div><div><strong>${chosen.emoji} ${chosen.name}</strong></div><div style="color:#555;">Paid:</div><div style="color:#800000;font-weight:bold;">₹${chosen.price.toLocaleString('en-IN')}</div><div style="color:#555;">Order ID:</div><div style="font-family:monospace;">${orderId}</div><div style="color:#555;">Auth By:</div><div>🛡 ${agent.passportId}</div><div style="color:#555;">📦 Delivery:</div><div style="font-weight:bold;color:#800000;">${dateStr}</div></div></div>`);
      notify({ type: 'success', title: `${chosen.emoji} Order Placed!`, text: `${chosen.name} — Arrives ${dateStr}`, duration: 8000 });
    }, 600);
  }, 2400);

  function logPassportVerification(agent, spendLimit) {
    Apps.bot._addMessage('bot', `🛡 Presenting AEGIS passport for verification...<div style="background:#fff8e0;border:1px solid #c89020;padding:6px 10px;margin-top:5px;font-size:10px;"><b>Agent:</b> ${agent.name} &nbsp; <b>Trust:</b> ${agent.trustScore}/100<br><b>Passport:</b> <span style="font-family:monospace;">${agent.passportId}</span><br><b>Limit:</b> ₹${spendLimit.toLocaleString('en-IN')} &nbsp; <b>Permission:</b> makePurchases ✅</div>`);
  }
};

// Reset entire system — clears localStorage, reinitializes fresh
Apps.bot._resetSystem = function() {
  if (!confirm('Reset AEGIS system? This will clear all orders and reset the spending limit to ₹10,000.')) return;

  // Clear everything
  localStorage.removeItem('aegis_ai_passport_v1');
  localStorage.removeItem('aegis_data_version');

  // Notify and reload
  notify({ type: 'warn', title: '⟳ System Reset', text: 'Resetting AEGIS... reloading now.', duration: 2000 });
  setTimeout(() => location.reload(), 1500);
};
