(() => {
  const $ = (id) => document.getElementById(id);

  function renderView() {
    const payload = window.DropHash.decodeHash();
    if (!payload) {
      $("modeBadge").textContent = "COMPOSE";
      $("composeView").classList.remove("hidden");
      $("viewView").classList.add("hidden");
      return;
    }

    $("modeBadge").textContent = "VIEW MODE";
    $("composeView").classList.add("hidden");
    $("viewView").classList.remove("hidden");

    $("viewMsg").textContent = payload.m || "";

    if (payload.i) {
      $("viewImg").src = payload.i;
      $("viewImg").classList.remove("hidden");
    } else {
      $("viewImg").removeAttribute("src");
      $("viewImg").classList.add("hidden");
    }

    window.DropSpotify.render($("viewSpotify"), payload.s || "");
  }

  $("genBtn").addEventListener("click", async () => {
    const m = $("msgInput").value.trim();
    const s = $("spotifyInput").value.trim();
    const file = $("imgInput").files[0];
    const i = await window.DropMedia.compressImage(file);
    if (!m && !s && !i) return;

    const hash = window.DropHash.encodePayload({ m, s, i });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    $("shareUrl").value = url;
    $("outBox").classList.remove("hidden");
  });

  $("copyBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("shareUrl").value);
      $("copyBtn").textContent = "تم النسخ";
      setTimeout(() => ($("copyBtn").textContent = "نسخ"), 1500);
    } catch {
      $("shareUrl").select();
    }
  });

  $("clearBtn").addEventListener("click", () => {
    $("msgInput").value = "";
    $("spotifyInput").value = "";
    $("imgInput").value = "";
    $("outBox").classList.add("hidden");
  });

  $("backBtn").addEventListener("click", () => {
    history.replaceState(null, "", window.location.pathname);
    renderView();
  });

  window.addEventListener("hashchange", renderView);
  renderView();
})();
 
