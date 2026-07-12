# AEGIS AI Passport
### The First Digital Identity & Trust Infrastructure for AI Agents

> A Y2K-flavored proposal for how every autonomous AI agent receives a cryptographically signed digital passport before it touches the open internet.

---

## What is AEGIS?

As AI evolves from chatbots into autonomous agents that browse, purchase, send email, and call APIs, the internet faces a fundamental problem: **AI agents have no universal identity.**

AEGIS solves this by issuing every agent a **digital passport** — a cryptographically signed identity that:

- **Authenticates** the agent to any website or API
- **Authorizes** only the granular capabilities its owner grants
- **Analyzes** every request through the **Gemma AI reasoning engine** for contextual risk
- **Records** every action in a transparent, append-only activity ledger
- **Builds** a public trust score over time based on behavior

## What's in this build

A complete single-page web app styled as a Windows XP desktop from 2004. Every interaction — registration, passport viewing, permission editing, verification, Gemma reasoning — is a real, working app inside the Y2K shell.

### Apps on the desktop

| Icon | App | What it does |
| --- | --- | --- |
| 🖥 | **My Agents** | Tree of every registered agent, passport summary, quick actions |
| 🛡 | **Passport Manager** | The hero visualization — a real digital passport card with QR, MRZ, public key, signature |
| 📋 | **Register Agent** | 4-step Y2K wizard to issue a new passport |
| 🔒 | **Permissions** | Per-capability matrix with scopes, daily limits, spending caps |
| 📜 | **Activity Log** | Filterable, exportable history of every verification |
| 🕸 | **Trust Network** | Live topology graph of AEGIS agents + partner domains |
| 🧠 | **Gemma AI Console** | Terminal-styled reasoning stream with full risk-analysis cards |
| 📁 | **Explorer** | Classic file browser over the AEGIS "filesystem" |
| ⓘ | **About AEGIS** | Tabbed system-info dialog explaining the platform |

### Other touches

- Authentic boot sequence with progress bar
- Working Start menu with sub-panes
- Taskbar with running windows and system tray (AEGIS network status)
- Window dragging, minimize, maximize, close
- Classic XP-style notifications (info / warn / error / success)
- Live status ticker in the Activity Log
- Simulate Verification button — runs a request through Gemma end-to-end
- Export passport as JSON, export activity as CSV

## Running it

Just open `index.html` in any modern browser. No build step, no dependencies.

```bash
# From this folder
open index.html      # macOS
start index.html     # Windows
xdg-open index.html  # Linux

# Or serve it (recommended for localStorage)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## The architecture (in 60 seconds)

```
   Owner                AEGIS                  Partner Site
     │                    │                          │
     │  Register agent   │                          │
     │ ─────────────────► │                          │
     │  ◄───── Passport  │                          │
     │                    │                          │
     │                    │  ◄─── "I am agent X,    │
     │                    │        please let me    │
     │                    │        buy a stapler"   │
     │                    │                          │
     │                    │  ──► Verify signature   │
     │                    │  ──► Check permissions  │
     │                    │  ──► Gemma risk analysis│
     │                    │  ──► Update trust score │
     │                    │                          │
     │                    │  ──── APPROVED / DENIED  │
     │                    │                          │
     │  ◄── notification  │                          │
     │     (if needed)    │                          │
```

## The Y2K theme

The interface is intentionally a time machine. Every screen, button, gradient, and font choice references the Windows XP / Internet Explorer 6 / MSN Messenger era — the last time the internet felt like an operating system. Underneath, the architecture is fully modern, secure, and AI-native. The contrast between retro chrome and futuristic infrastructure is the storytelling.

## Powered by

- **Gemma AI** — real-time reasoning engine that scores every verification request
- **AEGIS Trust Network** — public registry of agent passports and partner domains
- **ECDSA P-256** — cryptographic signature scheme (simulated in this client-side build)

---

🛡 *Every agent deserves a passport.*
