window.DropSpotify = (() => {
  function getEmbedUrl(url) {
    if (!url) return null;
    try {
      const u = new URL(url.trim());
      if (!u.hostname.includes("spotify.com")) return null;
      const parts = u.pathname.split("/").filter(Boolean);
      const idx = parts.findIndex((p) => ["track", "album", "playlist", "episode"].includes(p));
      if (idx === -1 || !parts[idx + 1]) return null;
      return `https://open.spotify.com/embed/${parts[idx]}/${parts[idx + 1]}`;
    } catch {
      return null;
    }
  }

  function render(container, url) {
    const src = getEmbedUrl(url);
    if (!src) {
      container.innerHTML = "";
      container.classList.add("hidden");
      return;
    }
    container.innerHTML = `<iframe src="${src}" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    container.classList.remove("hidden");
  }

  return { getEmbedUrl, render };
})();
 
