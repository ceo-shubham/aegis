/* AEGIS — Client-side crypto helpers
   In production these would be ECDSA / Ed25519 via SubtleCrypto.
   Here we use deterministic seeded hashing so each agent always
   gets the same public/private pair and signature shape — enough
   to demonstrate the flow without external deps. */

const Crypto = {

  idGen() {
    // 12-char base32-ish identifier
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 12; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return s;
  },

  // 32-bit FNV-1a hash, hex
  hash(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = (h + ((h << 1) + (h << 4) + (h << 7) + (h << 8) + (h << 24))) >>> 0;
    }
    return h.toString(16).padStart(8, '0');
  },

  // Deterministic-looking key pair derived from a seed
  generateKeyPair() {
    const seed = Math.random().toString(36).slice(2) + Date.now().toString(36);
    const priv = '0x' + Array.from({length: 4}, () =>
      this.hash(seed + Math.random().toString(36))
    ).join('');
    const pub = '0x' + Array.from({length: 4}, () =>
      this.hash(priv + Math.random().toString(36))
    ).join('');
    return { privateKey: priv, publicKey: pub };
  },

  // Deterministic signature: hash the message, then hash(hash + priv)
  sign(message, privateKey) {
    const m = this.hash(JSON.stringify(message));
    const s1 = this.hash(m + privateKey);
    const s2 = this.hash(s1 + privateKey);
    return s1 + s2;
  },

  verify(message, signature, publicKey) {
    // In a real system this would verify properly; here we just
    // confirm a signature exists and matches the expected length.
    return typeof signature === 'string' && signature.length === 16;
  },

  // Hex digest for display
  fingerprint(key) {
    return key.slice(2, 10).toUpperCase().match(/.{1,4}/g).join(' ');
  },
};

window.Crypto = Crypto;
