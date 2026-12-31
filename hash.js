window.DropHash = (() => {
  const PREFIX = "#msg=";

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = "";
    for (const b of bytes) bin += String.fromCharCode(b);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function fromBase64Url(b64) {
    const norm = b64.replace(/-/g, "+").replace(/_/g, "/");
    const pad = norm + "=".repeat((4 - (norm.length % 4)) % 4);
    const bin = atob(pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function encodePayload(payload) {
    return PREFIX + toBase64Url(JSON.stringify(payload));
  }

  function decodeHash(hash = window.location.hash) {
    if (!hash || !hash.startsWith(PREFIX)) return null;
    try {
      return JSON.parse(fromBase64Url(hash.slice(PREFIX.length)));
    } catch {
      return null;
    }
  }

  return { PREFIX, encodePayload, decodeHash };
})();
