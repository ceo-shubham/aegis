/* AEGIS — Gemma AI Reasoning Engine (Simulated)
   No external API required. Pure in-browser logic.
   Decisions based on permissions, spending limits, trust score,
   domain allowlist, and behavioral history. */

const Gemma = {

  mapActionToPermission(action) {
    const map = {
      BROWSE:         { key: 'browseWebsites',     label: 'Browse Websites' },
      READ_DOC:       { key: 'readDocuments',       label: 'Read Documents' },
      SEND_EMAIL:     { key: 'sendEmails',           label: 'Send Emails' },
      READ_CALENDAR:  { key: 'accessCalendar',       label: 'Access Calendar' },
      PURCHASE:       { key: 'makePurchases',        label: 'Make Purchases' },
      API_CALL:       { key: 'executeAPIs',          label: 'Execute APIs' },
      READ_FILE:      { key: 'accessCloudStorage',   label: 'Access Cloud Storage' },
      DELETE:         { key: 'interactServices',     label: 'Interacting with Services' },
      TRANSFER_FUNDS: { key: 'makePurchases',        label: 'Make Purchases' },
    };
    return map[action];
  },

  recommend(decision, agent) {
    switch (decision) {
      case 'approve': return `Auto-approve and log. Agent ${agent.name} (trust ${agent.trustScore}) meets all policy gates.`;
      case 'warn':    return `Approve with notification to owner. No blocking issues found, but context warrants a heads-up.`;
      case 'review':  return `Hold action and request human approval. ${agent.name} should not proceed without explicit owner confirmation.`;
      case 'deny':    return `Block action. Recommend owner review recent activity and adjust permissions before retry.`;
    }
  },

  summarize(decision, action, target, agent) {
    if (decision === 'approve') return `Request from ${agent.name} to ${action} ${target || 'an authorized resource'} is consistent with policy and trust history. No anomalies detected.`;
    if (decision === 'warn')    return `Request from ${agent.name} to ${action} ${target || 'a resource'} is permissible but contains minor contextual risk.`;
    if (decision === 'review')  return `Request from ${agent.name} to ${action} ${target || 'a resource'} exceeds comfort thresholds. Hold for human review.`;
    return `Request from ${agent.name} to ${action} ${target || 'a resource'} violates policy or trust posture. Block immediately.`;
  },

  // Main entry point — synchronous, no API needed
  analyze({ agent, action, target, amount, context }) {
    return this._analyzeSync({ agent, action, target, amount, context });
  },

  _analyzeSync({ agent, action, target, amount, context }) {
    const findings = [];
    let riskScore = 0;

    // 1. Permission check
    const perm = this.mapActionToPermission(action);
    if (perm) {
      if (!agent.permissions[perm.key] || !agent.permissions[perm.key].enabled) {
        findings.push({ severity: 'critical', text: `Permission "${perm.label}" is not granted to this agent.` });
        riskScore += 80;
      } else {
        const p = agent.permissions[perm.key];
        findings.push({ severity: 'info', text: `Permission "${perm.label}" enabled (scope: ${p.scope || 'default'}).` });
      }
    }

    // 2. Spending limit check
    if (typeof amount === 'number' && amount > 0 && agent.limits?.spending) {
      const limit = agent.limits.spending.perRequest;
      const currency = agent.limits.spending.currency || 'USD';
      const sym = currency === 'INR' ? '₹' : '$';
      if (amount > limit) {
        findings.push({ severity: 'high', text: `Amount ${sym}${amount.toLocaleString()} exceeds per-request limit of ${sym}${limit.toLocaleString()}.` });
        riskScore += 55;
      } else if (amount > limit * 0.7) {
        findings.push({ severity: 'medium', text: `Amount ${sym}${amount.toLocaleString()} approaches per-request limit (${sym}${limit.toLocaleString()}).` });
        riskScore += 15;
      } else {
        findings.push({ severity: 'info', text: `Amount ${sym}${amount.toLocaleString()} well within spending limit (${sym}${limit.toLocaleString()}).` });
      }
    }

    // 3. Trust score check
    if (agent.trustScore < 30) {
      findings.push({ severity: 'high', text: `Agent trust score is low (${agent.trustScore}/100). Recommend manual review.` });
      riskScore += 30;
    } else if (agent.trustScore >= 80) {
      findings.push({ severity: 'info', text: `Agent has high trust score (${agent.trustScore}/100). Auto-approval eligible.` });
      riskScore -= 10;
    }

    // 4. Target allowlist check
    const suspicious = ['darkweb', 'unknown-api', 'pastebin', 'temp-mail'];
    const trustedDomains = ['google.com', 'amazon.com', 'amazon.in', 'flipkart.com', 'meesho.com',
                            'github.com', 'microsoft.com', 'apple.com', 'dropbox.com',
                            'shopzone.com', 'aegis.net', 'openweathermap.org'];
    if (target) {
      if (suspicious.some(s => target.toLowerCase().includes(s))) {
        findings.push({ severity: 'critical', text: `Target "${target}" matches a flagged/suspicious domain pattern.` });
        riskScore += 60;
      } else if (trustedDomains.some(d => target.toLowerCase().includes(d))) {
        findings.push({ severity: 'info', text: `Target "${target}" is on the AEGIS trusted partner allowlist.` });
        riskScore -= 5;
      } else {
        findings.push({ severity: 'medium', text: `Target "${target}" not in trusted allowlist — proceeding with caution.` });
        riskScore += 8;
      }
    }

    // 5. Historical behavior
    if (agent.approvedCount > 20 && agent.rejectedCount / Math.max(agent.approvedCount, 1) < 0.1) {
      findings.push({ severity: 'info', text: `Strong history: ${agent.approvedCount} approvals, ${agent.rejectedCount} rejections.` });
      riskScore -= 5;
    }

    // 6. Sensitive action check
    const sensitiveActions = ['DELETE', 'TRANSFER_FUNDS', 'GRANT_ACCESS', 'MODIFY_CREDENTIALS'];
    if (sensitiveActions.includes(action)) {
      findings.push({ severity: 'high', text: `"${action}" is a high-impact operation. Human-in-the-loop recommended.` });
      riskScore += 25;
    }

    // Clamp
    riskScore = Math.max(0, Math.min(100, riskScore));

    // Decision thresholds
    let decision;
    if (riskScore >= 70)      decision = 'deny';
    else if (riskScore >= 40) decision = 'review';
    else if (riskScore >= 20) decision = 'warn';
    else                      decision = 'approve';

    return {
      modelVersion: 'gemma-2-27b-aegis-tuned',
      analyzedAt: Date.now(),
      action, target,
      riskScore,
      riskLevel: riskScore >= 70 ? 'critical' : riskScore >= 40 ? 'high' : riskScore >= 20 ? 'medium' : 'low',
      decision,
      summary: this.summarize(decision, action, target, agent),
      findings,
      recommendation: this.recommend(decision, agent),
    };
  },
};

window.Gemma = Gemma;
