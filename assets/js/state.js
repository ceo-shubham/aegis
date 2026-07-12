/* AEGIS Global State
   Single source of truth for the in-browser demo: agents, activity
   log, settings, trust scores. Backed by localStorage so the
   experience persists across reloads. */

const STORAGE_KEY = 'aegis_ai_passport_v1';

const AEGIS = {
  state: {
    bootComplete: false,
    currentWindow: null,
    selectedAgentId: null,
    notifications: [],
    windows: {},        // windowId -> {minimized, maximized, position}
    gemmaLive: true,
    currentWizardStep: 0,
  },

  agents: [],          // see seed for schema
  activity: [],
  notifications: [],
  trustNetwork: {
    nodes: [],
    edges: [],
  },
  networkStats: {
    totalVerifications: 0,
    approvedToday: 0,
    rejectedToday: 0,
    pendingNow: 0,
    activeAgents: 0,
  },

  init() {
    this.load();
    if (!this.agents.length) this.seed();
    this.recomputeStats();
  },

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        this.agents = data.agents || [];
        this.activity = data.activity || [];
        this.trustNetwork = data.trustNetwork || { nodes: [], edges: [] };
      }
    } catch (e) {
      console.warn('AEGIS load failed, starting fresh', e);
    }
  },

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        agents: this.agents,
        activity: this.activity,
        trustNetwork: this.trustNetwork,
      }));
    } catch (e) {
      console.warn('AEGIS save failed', e);
    }
  },

  recomputeStats() {
    const today = new Date().toDateString();
    this.networkStats.totalVerifications = this.activity.length;
    this.networkStats.approvedToday = this.activity.filter(a =>
      a.status === 'approved' && new Date(a.timestamp).toDateString() === today
    ).length;
    this.networkStats.rejectedToday = this.activity.filter(a =>
      a.status === 'rejected' && new Date(a.timestamp).toDateString() === today
    ).length;
    this.networkStats.pendingNow = this.activity.filter(a => a.status === 'pending').length;
    this.networkStats.activeAgents = this.agents.filter(a => a.status === 'active').length;
  },

  // ============================================
  // AGENT CRUD
  // ============================================
  addAgent(agent) {
    const id = 'AGT-' + Math.random().toString(36).slice(2, 8).toUpperCase();
    const passportId = 'AEGIS-' + Crypto.idGen();
    const pubkey = Crypto.generateKeyPair();
    const signed = Crypto.sign(JSON.stringify({
      id, name: agent.name, owner: agent.owner, passportId, issuedAt: Date.now()
    }), pubkey.privateKey);

    const newAgent = {
      id,
      passportId,
      name: agent.name,
      purpose: agent.purpose,
      organization: agent.organization,
      owner: agent.owner,
      ownerEmail: agent.ownerEmail,
      model: agent.model || 'AEGIS-Default',
      status: 'active',
      trustScore: 50,
      trustLevel: 'new',
      issuedAt: Date.now(),
      lastActive: Date.now(),
      publicKey: pubkey.publicKey,
      privateKeyHash: Crypto.hash(pubkey.privateKey),
      signature: signed,
      permissions: this.defaultPermissions(),
      limits: { spending: { perRequest: 50, perDay: 200, currency: 'USD' } },
      activityCount: 0,
      rejectedCount: 0,
      approvedCount: 0,
    };
    newAgent.trustLevel = this.computeTrustLevel(newAgent.trustScore);
    this.agents.unshift(newAgent);
    this.addActivity({
      agentId: id,
      agentName: agent.name,
      action: 'PASSPORT_ISSUED',
      target: 'AEGIS Trust Network',
      status: 'approved',
      reasoning: 'New passport issued and cryptographically signed.',
    });
    // register on trust network
    this.trustNetwork.nodes.push({
      id, label: agent.name, type: 'agent', x: 0.5, y: 0.5, trust: newAgent.trustScore,
    });
    this.save();
    return newAgent;
  },

  defaultPermissions() {
    return {
      browseWebsites: { enabled: true, scope: 'read-only' },
      readDocuments: { enabled: true, scope: 'owned' },
      sendEmails: { enabled: false, scope: 'draft-only', dailyLimit: 10 },
      accessCalendar: { enabled: true, scope: 'read-only' },
      makePurchases: { enabled: false, scope: 'pre-approved', requireApproval: 100 },
      executeAPIs: { enabled: true, scope: 'safe', dailyLimit: 100 },
      accessCloudStorage: { enabled: false, scope: 'owned' },
      interactServices: { enabled: true, scope: 'safe' },
    };
  },

  getAgent(id) {
    return this.agents.find(a => a.id === id);
  },

  updateAgent(id, updates) {
    const a = this.getAgent(id);
    if (!a) return;
    Object.assign(a, updates);
    if (typeof updates.trustScore === 'number') {
      a.trustLevel = this.computeTrustLevel(a.trustScore);
    }
    a.lastActive = Date.now();
    this.save();
  },

  deleteAgent(id) {
    this.agents = this.agents.filter(a => a.id !== id);
    this.trustNetwork.nodes = this.trustNetwork.nodes.filter(n => n.id !== id);
    this.trustNetwork.edges = this.trustNetwork.edges.filter(e => e.from !== id && e.to !== id);
    this.save();
  },

  computeTrustLevel(score) {
    if (score >= 90) return 'high';
    if (score >= 70) return 'trusted';
    if (score >= 50) return 'medium';
    if (score >= 25) return 'low';
    return 'untrusted';
  },

  // ============================================
  // ACTIVITY LOG
  // ============================================
  addActivity(entry) {
    const activity = {
      id: 'ACT-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      timestamp: Date.now(),
      ...entry,
    };
    this.activity.unshift(activity);
    if (this.activity.length > 500) this.activity.length = 500;
    if (entry.agentId) {
      const a = this.getAgent(entry.agentId);
      if (a) {
        a.activityCount++;
        a.lastActive = Date.now();
        if (entry.status === 'approved') a.approvedCount++;
        if (entry.status === 'rejected') a.rejectedCount++;
        // adjust trust score
        const delta = entry.status === 'approved' ? 0.5
                     : entry.status === 'rejected' ? -2
                     : 0;
        a.trustScore = Math.max(0, Math.min(100, a.trustScore + delta));
        a.trustLevel = this.computeTrustLevel(a.trustScore);
      }
    }
    this.recomputeStats();
    this.save();
    return activity;
  },

  getActivity(filter = {}) {
    return this.activity.filter(a => {
      if (filter.agentId && a.agentId !== filter.agentId) return false;
      if (filter.status && a.status !== filter.status) return false;
      if (filter.action && !a.action.toLowerCase().includes(filter.action.toLowerCase())) return false;
      return true;
    });
  },

  // ============================================
  // PERMISSIONS
  // ============================================
  togglePermission(agentId, permKey, enabled) {
    const a = this.getAgent(agentId);
    if (!a || !a.permissions[permKey]) return;
    a.permissions[permKey].enabled = enabled;
    this.addActivity({
      agentId,
      agentName: a.name,
      action: enabled ? 'PERMISSION_GRANTED' : 'PERMISSION_REVOKED',
      target: permKey,
      status: 'approved',
      reasoning: `Owner ${enabled ? 'enabled' : 'disabled'} permission "${permKey}".`,
    });
    this.save();
  },

  // ============================================
  // SEED DATA — single ShopBot agent for hackathon demo
  // ============================================
  seed() {
    // Only one agent: ShopBot with ₹10,000 spending limit
    const agent = this.addAgent({
      name: 'ShopBot-AEGIS',
      purpose: 'AI-powered shopping assistant that can browse, compare products, and make purchases within the approved spending limit on behalf of the owner.',
      organization: 'AEGIS Demo Corp',
      owner: 'Shubham Pathak',
      ownerEmail: 'shubham@aegis.ai',
      model: 'Gemma-2 27B',
    });

    // Set trust score high so it can do purchases
    agent.trustScore = 85;
    agent.trustLevel = this.computeTrustLevel(agent.trustScore);
    agent.approvedCount = 42;
    agent.rejectedCount = 2;
    agent.activityCount = 44;

    // Enable purchase permission with ₹10,000 limit
    agent.permissions.makePurchases = { enabled: true, scope: 'pre-approved', requireApproval: 10000 };
    agent.permissions.browseWebsites = { enabled: true, scope: 'read-only' };
    agent.permissions.executeAPIs = { enabled: true, scope: 'safe', dailyLimit: 200 };

    // ₹10,000 spending limit
    agent.limits = {
      spending: {
        perRequest: 10000,
        perDay: 10000,
        currency: 'INR',
      },
    };

    // Trust network
    this.trustNetwork = {
      nodes: [
        { id: agent.id, label: agent.name, type: 'agent', x: 0, y: 0, trust: agent.trustScore },
        { id: 'aegis', label: 'AEGIS Core', type: 'core', x: 0.5, y: 0.5, trust: 100 },
        { id: 'amazon', label: 'Amazon India', type: 'partner', x: 0, y: 0, trust: 95 },
        { id: 'flipkart', label: 'Flipkart', type: 'partner', x: 0, y: 0, trust: 90 },
        { id: 'meesho', label: 'Meesho', type: 'partner', x: 0, y: 0, trust: 82 },
        { id: 'unknown', label: 'Unknown Store', type: 'unknown', x: 0, y: 0, trust: 20 },
      ],
      edges: [],
    };

    this.trustNetwork.nodes.forEach(n => {
      if (n.id === 'aegis') return;
      this.trustNetwork.edges.push({
        from: 'aegis',
        to: n.id,
        trust: n.trust >= 70 ? 'trusted' : n.trust >= 40 ? 'unknown' : 'untrusted',
      });
    });

    this.save();
  },

  randomReasoning(status, action, agent) {
    if (status === 'approved') {
      const r = [
        `Action matches ${agent.name}'s typical pattern and trust history.`,
        `Within approved scope. Trust score (${agent.trustScore}) supports auto-approval.`,
        `Purchase amount within ₹10,000 limit. AEGIS passport verified.`,
        `Low contextual risk. Behavior aligns with owner's declared intent.`,
        `Cryptographic signature valid. Destination is on AEGIS allowlist.`,
      ];
      return r[Math.floor(Math.random() * r.length)];
    }
    if (status === 'rejected') {
      const r = [
        `Amount exceeds ₹10,000 spending limit set in passport.`,
        `Requested action outside declared permissions for ${agent.name}.`,
        `Destination not on owner's allowlist. Manual approval required.`,
        `Trust score below threshold for ${action} operations.`,
      ];
      return r[Math.floor(Math.random() * r.length)];
    }
    return `Gemma flagged for human review due to unusual context.`;
  },
};

window.AEGIS = AEGIS;
