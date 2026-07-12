/* AEGIS — AI Price Negotiator
   Bot negotiates price with seller, then orders with passport */

Apps.negotiate = {
  title: '🤝 AI Price Negotiator',
  icon: '🤝',

  render(container, opts) {
    const PRODUCTS = [
      { id:'n1', name:'boAt Rockerz 450 Headphones',    original: 2499, img:'🎧', store:'Amazon India' },
      { id:'n2', name:'Fastrack Reflex Smartwatch',      original: 4995, img:'⌚', store:'Meesho' },
      { id:'n3', name:'Portronics Mechanical Keyboard',  original: 2999, img:'⌨️', store:'Amazon India' },
      { id:'n4', name:'JBL Go 3 Bluetooth Speaker',      original: 3499, img:'🔊', store:'Flipkart' },
      { id:'n5', name:'Levi\'s 511 Slim Fit Jeans',       original: 2799, img:'👖', store:'Flipkart' },
      { id:'n6', name:'Milton Thermosteel Flask 1L',      original: 899,  img:'🍶', store:'Amazon India' },
      { id:'n7', name:'Nike Running Shoes (Size 9)',      original: 6999, img:'👟', store:'Amazon India' },
      { id:'n8', name:'Fujifilm Instax Mini 12 Camera',  original: 7499, img:'📷', store:'Flipkart' },
    ];

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item" onclick="openWindow('activity')">📜 Order History</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="openWindow('bot')">🤖 ZYANIX Bot</div>
        <div class="xp-toolbar-btn" onclick="openWindow('passportMgr')">🛡 Passport</div>
      </div>
      <div style="display:flex;flex:1;min-height:0;overflow:hidden;">

        <!-- LEFT: product list -->
        <div style="width:240px;flex-shrink:0;border-right:2px solid #808080;background:#c0c0c0;overflow-y:auto;display:flex;flex-direction:column;">
          <div style="background:#000080;color:#fff;font-size:11px;font-weight:bold;padding:4px 8px;border-bottom:1px solid #000;">
            🛍️ Select Product
          </div>
          <div id="neg-product-list" style="flex:1;overflow-y:auto;padding:4px;">
            ${PRODUCTS.map(p => `
              <div class="neg-prod-item" data-id="${p.id}" onclick="Apps.negotiate._selectProduct('${p.id}')"
                style="padding:8px;margin-bottom:4px;background:#fff;border:2px solid #808080;cursor:pointer;">
                <div style="display:flex;align-items:center;gap:8px;">
                  <div style="font-size:24px;">${p.img}</div>
                  <div style="flex:1;min-width:0;">
                    <div style="font-size:10px;font-weight:bold;color:#000080;line-height:1.3;">${p.name}</div>
                    <div style="font-size:11px;color:#800000;font-weight:bold;margin-top:2px;">₹${p.original.toLocaleString('en-IN')}</div>
                    <div style="font-size:9px;color:#555;">📦 ${p.store}</div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- RIGHT: negotiation chat -->
        <div style="flex:1;display:flex;flex-direction:column;min-width:0;background:#c0c0c0;">
          <div id="neg-main" style="flex:1;overflow:auto;padding:8px;display:flex;flex-direction:column;gap:6px;">
            <div style="text-align:center;padding:40px 20px;color:#444;">
              <div style="font-size:48px;margin-bottom:10px;">🤝</div>
              <div style="font-size:14px;font-weight:bold;color:#000080;">AI Price Negotiator</div>
              <div style="font-size:11px;color:#555;margin-top:6px;">Select a product on the left — AI will negotiate the best price for you!</div>
              <div style="margin-top:12px;font-size:10px;color:#666;background:#fff8e0;border:1px solid #c89020;padding:8px;">
                💡 AI negotiates on your behalf, uses AEGIS passport for verification, then places the order automatically.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section">🤝 AI Price Negotiator</div>
        <div class="xp-statusbar-section" id="neg-status">Select a product to begin</div>
        <div class="xp-statusbar-section"><span class="pulse-dot"></span> AEGIS Online</div>
      </div>
    `;

    Apps.negotiate._products = PRODUCTS;
    Apps.negotiate._container = container;
  },

  _selectProduct(id) {
    const product = Apps.negotiate._products.find(p => p.id === id);
    if (!product) return;

    // Highlight selected
    Apps.negotiate._container.querySelectorAll('.neg-prod-item').forEach(el => {
      el.style.borderColor = el.dataset.id === id ? '#000080' : '#808080';
      el.style.background = el.dataset.id === id ? '#e8f0fc' : '#fff';
    });

    const status = Apps.negotiate._container.querySelector('#neg-status');
    if (status) status.textContent = 'Negotiating: ' + product.name;

    Apps.negotiate._startNegotiation(product);
  },

  _startNegotiation(product) {
    const main = Apps.negotiate._container.querySelector('#neg-main');
    if (!main) return;
    main.innerHTML = '';

    const agent = AEGIS.agents[0];
    // Final negotiated price: original minus random ₹500–₹1500 (min ₹299)
    const discount = Math.floor(Math.random() * 1000) + 500;
    const finalPrice = Math.max(299, product.original - discount);

    // Build conversation script
    const script = Apps.negotiate._buildScript(product, agent, discount, finalPrice);

    // Show product header
    const header = document.createElement('div');
    header.style.cssText = 'background:#000080;color:#fff;padding:10px 12px;display:flex;align-items:center;gap:10px;margin-bottom:6px;flex-shrink:0;';
    header.innerHTML = `
      <div style="font-size:28px;">${product.img}</div>
      <div>
        <div style="font-size:12px;font-weight:bold;">${product.name}</div>
        <div style="font-size:10px;opacity:0.8;">MRP: ₹${product.original.toLocaleString('en-IN')} · ${product.store}</div>
      </div>
      <div style="margin-left:auto;text-align:right;">
        <div style="font-size:10px;opacity:0.7;">Target Price</div>
        <div style="font-size:16px;font-weight:bold;color:#afffaf;">₹${finalPrice.toLocaleString('en-IN')}</div>
      </div>
    `;
    main.appendChild(header);

    // Play messages one by one
    let i = 0;
    const playNext = () => {
      if (i >= script.length) {
        // All messages done — show order window
        setTimeout(() => Apps.negotiate._showOrderResult(product, finalPrice, agent), 600);
        return;
      }
      const msg = script[i++];
      const el = document.createElement('div');
      el.style.cssText = `display:flex;align-items:flex-start;gap:8px;${msg.side==='right'?'flex-direction:row-reverse;':''}`;

      const avatar = document.createElement('div');
      avatar.style.cssText = `width:28px;height:28px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:14px;
        border-top:1px solid #fff;border-left:1px solid #fff;border-right:1px solid #808080;border-bottom:1px solid #808080;
        background:${msg.side==='left'?'#ff6600':'#000080'};`;
      avatar.textContent = msg.side === 'left' ? '🏪' : '🤖';

      const bubble = document.createElement('div');
      bubble.style.cssText = `max-width:75%;padding:7px 10px;font-size:11px;line-height:1.5;
        background:${msg.side==='left'?'#fff8f0':'#e8f0fc'};
        border-top:2px solid ${msg.side==='left'?'#fff':'#fff'};
        border-left:2px solid ${msg.side==='left'?'#fff':'#fff'};
        border-right:2px solid ${msg.side==='left'?'#808080':'#808080'};
        border-bottom:2px solid ${msg.side==='left'?'#808080':'#808080'};`;

      const label = document.createElement('div');
      label.style.cssText = `font-size:9px;font-weight:bold;color:${msg.side==='left'?'#804000':'#000080'};margin-bottom:3px;`;
      label.textContent = msg.side === 'left' ? '🏪 Seller' : '🤖 ShopBot-AEGIS';
      bubble.appendChild(label);

      const text = document.createElement('div');
      text.innerHTML = msg.text;
      bubble.appendChild(text);

      el.appendChild(avatar);
      el.appendChild(bubble);
      main.appendChild(el);
      main.scrollTop = main.scrollHeight;

      setTimeout(playNext, msg.delay || 1200);
    };

    playNext();
  },

  _buildScript(product, agent, discount, finalPrice) {
    const orig = product.original;
    const mid1 = orig - Math.floor(discount * 0.3);
    const mid2 = orig - Math.floor(discount * 0.6);
    const trust = agent ? agent.trustScore : 85;
    const passportId = agent ? agent.passportId : 'AEGIS-XXXXXXXX';

    return [
      { side:'right', delay:800,  text:`Hello! I'm ShopBot-AEGIS, an AI shopping agent. I'm interested in purchasing <strong>${product.name}</strong>. Your listed price is ₹${orig.toLocaleString('en-IN')}. Can you offer a better deal?` },
      { side:'left',  delay:1400, text:`Hello! Yes, ₹${orig.toLocaleString('en-IN')} is our standard price. This is a quality product with great reviews. I can offer a small discount — ₹${(orig-200).toLocaleString('en-IN')}?` },
      { side:'right', delay:1200, text:`I appreciate that, but as an AEGIS-verified AI agent with a trust score of <strong>${trust}/100</strong>, I guarantee instant payment. I can do ₹${mid1.toLocaleString('en-IN')} — that's a fair offer considering immediate checkout.` },
      { side:'left',  delay:1400, text:`Hmm, instant payment is definitely attractive. But ₹${mid1.toLocaleString('en-IN')} is too low. How about ₹${(mid1+200).toLocaleString('en-IN')}? That's already a ${Math.round((orig-(mid1+200))/orig*100)}% discount.` },
      { side:'right', delay:1200, text:`I'm presenting my AEGIS Passport for verification: <span style="font-family:monospace;font-size:9px;color:#003c8c;">${passportId}</span>. With verified identity and ₹10,000 spending authority — I can go up to ₹${mid2.toLocaleString('en-IN')}, final offer.` },
      { side:'left',  delay:1500, text:`Let me check your passport... <em style="color:#555;">*verifying AEGIS credentials*</em> ✅ Passport verified! Trust score ${trust}/100 — you're a reliable buyer. I can do ₹${(mid2+150).toLocaleString('en-IN')}. Deal?` },
      { side:'right', delay:1200, text:`Almost there! ₹${finalPrice.toLocaleString('en-IN')} and we have a deal. I'll process payment immediately via AEGIS wallet. That saves you time and guarantees no cancellation. Final offer — take it? 🤝` },
      { side:'left',  delay:1400, text:`✅ <strong>Deal accepted!</strong> ₹${finalPrice.toLocaleString('en-IN')} — you saved ₹${(orig-finalPrice).toLocaleString('en-IN')} (${Math.round((orig-finalPrice)/orig*100)}% off)! Processing AEGIS passport payment now...` },
      { side:'right', delay:1000, text:`🎉 <strong>Excellent!</strong> Initiating AEGIS payment of ₹${finalPrice.toLocaleString('en-IN')}. Passport: <span style="font-family:monospace;font-size:9px;">${passportId}</span>. Payment processing... ✅ <strong>PAID!</strong>` },
    ];
  },

  _showOrderResult(product, finalPrice, agent) {
    const days = product.store === 'Amazon India' ? 2 : product.store === 'Flipkart' ? 3 : 4;
    const delivery = new Date(Date.now() + days * 24 * 60 * 60 * 1000);
    const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const days2 = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const dateStr = `${days2[delivery.getDay()]}, ${delivery.getDate()} ${months[delivery.getMonth()]} ${delivery.getFullYear()}`;
    const orderId = 'ORD-' + Math.random().toString(36).slice(2,8).toUpperCase();
    const saved = product.original - finalPrice;

    // Log activity
    if (agent) {
      AEGIS.addActivity({
        agentId: agent.id, agentName: agent.name,
        action: 'PURCHASE', target: product.store + ' / ' + product.name,
        icon: product.img, amount: finalPrice, status: 'approved',
        reasoning: `AI negotiated price from ₹${product.original} to ₹${finalPrice}. Saved ₹${saved}.`,
      });
    }

    // Open result in new window
    const resultWinId = 'neg-result-' + product.id;
    // Remove old if exists
    const old = document.querySelector(`[data-app="${resultWinId}"]`);
    if (old) old.remove();
    delete WindowManager.openWindows[resultWinId];

    // Register a temp app
    Apps[resultWinId] = {
      title: '🎉 Order Confirmed!',
      icon: '🎉',
      render(cont) {
        cont.innerHTML = `
          <div style="padding:20px;background:#c0c0c0;height:100%;overflow:auto;">
            <div style="background:#006400;color:#fff;padding:14px 16px;text-align:center;margin-bottom:14px;
              border-top:2px solid #00a000;border-left:2px solid #00a000;border-right:2px solid #003000;border-bottom:2px solid #003000;">
              <div style="font-size:36px;margin-bottom:6px;">🎉</div>
              <div style="font-size:16px;font-weight:bold;">Order Placed Successfully!</div>
              <div style="font-size:11px;opacity:0.9;margin-top:4px;">AI negotiated the best price for you</div>
            </div>

            <div style="background:#fff;border:2px solid #808080;padding:12px;margin-bottom:10px;">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;padding-bottom:8px;border-bottom:1px solid #e0e0e0;">
                <div style="font-size:36px;">${product.img}</div>
                <div>
                  <div style="font-size:13px;font-weight:bold;color:#000080;">${product.name}</div>
                  <div style="font-size:10px;color:#555;">📦 ${product.store}</div>
                </div>
              </div>
              <table style="width:100%;font-size:11px;border-collapse:collapse;">
                <tr style="background:#f0f0f0;"><td style="padding:4px 8px;font-weight:bold;width:140px;">Original Price</td><td style="padding:4px 8px;text-decoration:line-through;color:#888;">₹${product.original.toLocaleString('en-IN')}</td></tr>
                <tr><td style="padding:4px 8px;font-weight:bold;color:#1a5a1a;">Negotiated Price</td><td style="padding:4px 8px;font-size:15px;font-weight:bold;color:#006400;">₹${finalPrice.toLocaleString('en-IN')}</td></tr>
                <tr style="background:#fff8e0;"><td style="padding:4px 8px;font-weight:bold;color:#804000;">You Saved</td><td style="padding:4px 8px;font-weight:bold;color:#804000;">₹${saved.toLocaleString('en-IN')} (${Math.round(saved/product.original*100)}% off) 🎊</td></tr>
                <tr><td style="padding:4px 8px;font-weight:bold;">Order ID</td><td style="padding:4px 8px;font-family:monospace;color:#003c8c;">${orderId}</td></tr>
                <tr style="background:#f0f0f0;"><td style="padding:4px 8px;font-weight:bold;">Verified By</td><td style="padding:4px 8px;">🛡 AEGIS Passport · ${agent ? agent.passportId : 'N/A'}</td></tr>
                <tr style="background:#e8f8e8;"><td style="padding:4px 8px;font-weight:bold;color:#006400;">📦 Delivery Date</td><td style="padding:4px 8px;font-size:14px;font-weight:bold;color:#006400;">${dateStr}</td></tr>
              </table>
            </div>

            <div style="background:#e8f0fc;border:1px solid #1f4fb8;padding:10px;font-size:11px;margin-bottom:10px;">
              <div style="font-weight:bold;color:#000080;margin-bottom:4px;">🤖 AI Negotiation Summary</div>
              <div style="color:#333;">ShopBot-AEGIS negotiated autonomously using your AEGIS passport credentials. The seller accepted after verifying your trust score of <strong>${agent?agent.trustScore:85}/100</strong>.</div>
            </div>

            <div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">
              <button class="xp-btn xp-btn-primary" onclick="openWindow('activity')">📜 View Order History</button>
              <button class="xp-btn" onclick="openWindow('negotiate')">🤝 Negotiate Another</button>
              <button class="xp-btn" onclick="WindowManager.close('${resultWinId}')">Close</button>
            </div>
          </div>
        `;
      }
    };

    WindowManager.defaultSizes[resultWinId] = { w: 480, h: 540 };
    setTimeout(() => {
      openWindow(resultWinId);
      notify({ type:'success', title:'🎉 Order Confirmed!', text:`${product.img} ${product.name} · ₹${finalPrice.toLocaleString('en-IN')} · Arrives ${dateStr}`, duration:10000 });
    }, 400);
  },
};

// Called from bot — finds matching product by keyword and starts negotiation
Apps.negotiate._selectProductByKeyword = function(query) {
  const q = (query || '').toLowerCase();
  const map = [
    { kw:['headphone','earphone','boat','audio','music','headset'], id:'n1' },
    { kw:['watch','smartwatch','fastrack','wearable','ghadi'], id:'n2' },
    { kw:['keyboard','keybord','kyboard','mechanical','typing'], id:'n3' },
    { kw:['speaker','jbl','bluetooth speaker','sound'], id:'n4' },
    { kw:['jeans','denim','levi','clothes','clothing','pant'], id:'n5' },
    { kw:['flask','bottle','water bottle','milton'], id:'n6' },
    { kw:['shoe','shoes','sneaker','nike','running','footwear'], id:'n7' },
    { kw:['camera','instax','fujifilm','photo'], id:'n8' },
    { kw:['laptop','notebook','computer','pc'], id:'n3' }, // fallback to keyboard for demo
  ];

  const match = map.find(m => m.kw.some(k => q.includes(k)));
  const id = match ? match.id : 'n' + (Math.floor(Math.random() * 8) + 1);

  // Wait for window to render then select
  let tries = 0;
  const trySelect = () => {
    const container = Apps.negotiate._container;
    if (container && container.querySelector('.neg-prod-item')) {
      Apps.negotiate._selectProduct(id);
    } else if (tries++ < 10) {
      setTimeout(trySelect, 300);
    }
  };
  trySelect();
};
