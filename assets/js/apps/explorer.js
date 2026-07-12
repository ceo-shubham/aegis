/* AEGIS — File Explorer
   Classic Windows Explorer over the AEGIS Trust Network "filesystem":
   Folders for Agents, Passports, Activity Logs, Policies, Audit. */

Apps.explorer = {
  title: 'AEGIS Network Explorer',
  icon: '📁',
  render(container, opts) {
    let currentFolder = 'agents';
    const folders = {
      agents: {
        title: '📁 Agents',
        items: () => AEGIS.agents.map(a => ({
          icon: a.trustScore >= 70 ? '🛡' : '⚠',
          name: a.name,
          meta: `${a.passportId} · Trust ${a.trustScore}`,
        })),
      },
      passports: {
        title: '📁 Passports',
        items: () => AEGIS.agents.map(a => ({
          icon: '🛡',
          name: `${a.passportId}.json`,
          meta: `${a.name} · ${(a.publicKey.length / 2)} bytes · signed`,
        })),
      },
      activity: {
        title: '📁 Activity Logs',
        items: () => AEGIS.activity.slice(0, 30).map(a => ({
          icon: a.status === 'approved' ? '✅' : a.status === 'rejected' ? '⛔' : '⏳',
          name: `${a.id}.log`,
          meta: `${a.agentName} → ${a.action} ${a.target} (${a.status})`,
        })),
      },
      policies: {
        title: '📁 Permission Policies',
        items: () => AEGIS.agents.flatMap(a =>
          Object.entries(a.permissions).map(([k, v]) => ({
            icon: v.enabled ? '✅' : '⛔',
            name: `${a.name}.${k}.policy`,
            meta: v.enabled ? `enabled (${v.scope || 'default'})` : 'disabled',
          }))
        ),
      },
      audit: {
        title: '📁 Audit Trail',
        items: () => AEGIS.activity.filter(a => a.action.includes('REVOK') || a.action.includes('GRANT') || a.action.includes('ISSUED')).map(a => ({
          icon: '📜',
          name: `audit_${a.id}.log`,
          meta: `${new Date(a.timestamp).toLocaleString()} — ${a.action} by ${a.agentName}`,
        })),
      },
    };

    const renderList = () => {
      const f = folders[currentFolder];
      const items = f.items();
      const list = container.querySelector('[data-list]');
      list.innerHTML = items.length
        ? items.map((it, i) => `
          <div class="agent-card" data-idx="${i}">
            <div class="agent-avatar" style="background:linear-gradient(180deg,#fff 0%,#b0d4ff 100%); font-size:24px;">${it.icon}</div>
            <div class="agent-info">
              <div class="agent-name">${it.name}</div>
              <div class="agent-purpose">${it.meta}</div>
            </div>
          </div>
        `).join('')
        : '<div style="padding:20px; color:#888; text-align:center;">Empty folder.</div>';
    };

    container.innerHTML = `
      <div class="xp-menubar">
        <div class="xp-menubar-item">File</div>
        <div class="xp-menubar-item">Edit</div>
        <div class="xp-menubar-item">View</div>
        <div class="xp-menubar-item">Help</div>
      </div>
      <div class="xp-toolbar">
        <div class="xp-toolbar-btn" onclick="currentFolderBack()">⬅ Back</div>
        <div class="xp-toolbar-btn" onclick="refreshCurrentWindow()">↻ Refresh</div>
        <div class="xp-toolbar-sep"></div>
        <div class="xp-toolbar-btn">📂 Open</div>
        <div class="xp-toolbar-btn">✂ Cut</div>
        <div class="xp-toolbar-btn">📋 Copy</div>
      </div>
      <div class="xp-split" style="flex:1; min-height:0;">
        <div class="xp-split-left">
          <div class="xp-split-header">AEGIS Network</div>
          <div class="xp-tree">
            ${Object.keys(folders).map(k => `
              <div class="xp-tree-item" data-folder="${k}">
                <span class="node-icon">${folders[k].title.split(' ')[0]}</span>
                <span>${folders[k].title.split(' ').slice(1).join(' ')}</span>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="xp-split-right">
          <div class="xp-split-header" data-folder-title>${folders[currentFolder].title}</div>
          <div class="xp-addressbar">
            <span class="label">Address:</span>
            <input class="xp-input" value="aegis://trust-network/${currentFolder}" readonly>
          </div>
          <div class="xp-content" data-list style="background:#fff;"></div>
        </div>
      </div>
      <div class="xp-statusbar">
        <div class="xp-statusbar-section">${Object.values(folders).reduce((s, f) => s + f.items().length, 0)} objects</div>
        <div class="xp-statusbar-section">Local network</div>
      </div>
    `;

    container.querySelectorAll('[data-folder]').forEach(el => {
      el.onclick = () => {
        container.querySelectorAll('.xp-tree-item').forEach(t => t.classList.remove('selected'));
        el.classList.add('selected');
        currentFolder = el.dataset.folder;
        container.querySelector('[data-folder-title]').textContent = folders[currentFolder].title;
        renderList();
      };
    });
    container.querySelector('[data-folder]').classList.add('selected');
    renderList();
  },
};
