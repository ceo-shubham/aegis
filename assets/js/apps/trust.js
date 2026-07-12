/* AEGIS — Trust Network
   Visualizes the AEGIS Trust Network: every agent and partner
   domain, edges showing cryptographic trust relationships, and
   real-time trust score changes. */

Apps.trust = {
  title: 'AEGIS Trust Network',
  icon: '🕸',
  render(container, opts) {
    const renderGraph = () => {
      const graph = container.querySelector('[data-graph]');
      const nodes = AEGIS.trustNetwork.nodes;
      if (!nodes.length) {
        graph.innerHTML = '<div style="color:#fff; padding:40px; text-align:center;">No network nodes.</div>';
        return;
      }
      // Position nodes in a circle around the center
      const w = graph.clientWidth || 700;
      const h = graph.clientHeight || 380;
      const cx = w / 2, cy = h / 2;
      const radius = Math.min(w, h) * 0.36;

      const positions = {};
      nodes.forEach((n, i) => {
        if (n.id === 'aegis') {
          positions[n.id] = { x: cx, y: cy };
        } else {
          const idx = nodes.findIndex(x => x.id === n.id);
          const adjIdx = idx - 1; // exclude aegis
          const total = nodes.length - 1;
          const angle = (adjIdx / total) * Math.PI * 2;
          positions[n.id] = {
            x: cx + Math.cos(angle) * radius,
            y: cy + Math.sin(angle) * radius,
          };
        }
      });

      const edges = AEGIS.trustNetwork.edges.map(e => {
        const from = positions[e.from];
        const to = positions[e.to];
        if (!from || !to) return '';
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const len = Math.sqrt(dx*dx + dy*dy);
        const angle = Math.atan2(dy, dx) * 180 / Math.PI;
        return `<div class="trust-edge ${e.trust}" style="
          left:${from.x}px; top:${from.y}px;
          width:${len}px;
          transform:rotate(${angle}deg);
        "></div>`;
      }).join('');

      const nodeHTML = nodes.map(n => {
        const pos = positions[n.id];
        if (!pos) return '';
        const cls = n.id === 'aegis' ? 'center' :
                    n.trust >= 80 ? 'trusted' :
                    n.trust >= 50 ? 'trusted' :
                    n.trust >= 30 ? 'unknown' : 'untrusted';
        const icon = n.type === 'core' ? '🛡' :
                     n.type === 'agent' ? '🤖' :
                     n.type === 'partner' ? '🌐' : '❓';
        return `
          <div class="trust-node ${cls}" style="left:${pos.x - 30}px; top:${pos.y - 30}px;" title="${n.label} — Trust ${n.trust}/100">
            ${icon}
            <div class="trust-node-label">${n.label}</div>
          </div>
        `;
      }).join('');

      graph.innerHTML = edges + nodeHTML;
    };

    const renderStats = () => {
      const agents = AEGIS.agents;
      const total = agents.length;
      const high = agents.filter(a => a.trustScore >= 80).length;
      const med = agents.filter(a => a.trustScore >= 50 && a.trustScore < 80).length;
      const low = agents.filter(a => a.trustScore < 50).length;
      const avg = total ? Math.round(agents.reduce((s,a) => s + a.trustScore, 0) / total) : 0;

      container.querySelector('[data-stats]').innerHTML = `
        <div class="stat-grid">
          <div class="stat-tile stat-tile-blue">
            <div class="stat-tile-label">Network</div>
            <div class="stat-tile-value">${AEGIS.trustNetwork.nodes.length}</div>
            <div class="stat-tile-sub">Active nodes</div>
          </div>
          <div class="stat-tile stat-tile-green">
            <div class="stat-tile-label">Avg Trust</div>
            <div class="stat-tile-value">${avg}</div>
            <div class="stat-tile-sub">Across ${total} agents</div>
          </div>
          <div class="stat-tile stat-tile-green">
            <div class="stat-tile-label">High Trust</div>
            <div class="stat-tile-value">${high}</div>
            <div class="stat-tile-sub">≥ 80 score</div>
          </div>
          <div class="stat-tile stat-tile-amber">
            <div class="stat-tile-label">Medium</div>
            <div class="stat-tile-value">${med}</div>
            <div class="stat-tile-sub">50-79 score</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item">Tools</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="refreshCurrentWindow()">↻ Refresh</div>
        <div class="xp-toolbar-btn">🔍 Inspect</div>
        <div class="xp-toolbar-btn">📤 Export Topology</div>
      </div>
      <div data-stats style="padding:6px 10px 0;"></div>
      <div class="xp-content" style="padding:10px; background:#001f4d;">
        <div class="xp-group-legend" style="position:relative; margin-bottom:8px; background:transparent; color:#fff; font-size:13px;">🕸 AEGIS Trust Network — Live Topology</div>
        <div class="trust-graph" data-graph></div>
        <div style="display:flex; gap:14px; padding:8px; font-size:10px; color:#fff; background:rgba(0,0,0,0.4); border:1px solid #0051d0; margin-top:6px;">
          <div><span style="display:inline-block; width:10px; height:10px; background:radial-gradient(circle,#ffd700 0%,#c89020 100%); border-radius:50%; margin-right:4px; vertical-align:middle;"></span>AEGIS Core</div>
          <div><span style="display:inline-block; width:10px; height:10px; background:radial-gradient(circle,#6cd06c 0%,#2d8a2d 100%); border-radius:50%; margin-right:4px; vertical-align:middle;"></span>Trusted (≥80)</div>
          <div><span style="display:inline-block; width:10px; height:10px; background:radial-gradient(circle,#c0c0c0 0%,#888 100%); border-radius:50%; margin-right:4px; vertical-align:middle;"></span>Unknown</div>
          <div><span style="display:inline-block; width:10px; height:10px; background:radial-gradient(circle,#e08585 0%,#801515 100%); border-radius:50%; margin-right:4px; vertical-align:middle;"></span>Untrusted</div>
        </div>
      </div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section"><span class="pulse-dot"></span> Live · ${AEGIS.trustNetwork.nodes.length} nodes · ${AEGIS.trustNetwork.edges.length} edges</div>
        <div class="xp-statusbar-section">Consensus: AEGIS-Root</div>
        <div class="xp-statusbar-section">Block height: ${Math.floor(Date.now() / 1000)}</div>
      </div>
    `;

    setTimeout(() => { renderGraph(); renderStats(); }, 50);
  },
};
