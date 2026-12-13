/* KaamKit Adsterra placements. Banner/native units only; no VAST tag has been supplied. */
window.KAAMKIT_ADS = { videoVastTag: "" };

(function () {
  function addScript(src, parent, attrs) {
    const script = document.createElement("script");
    Object.entries(attrs || {}).forEach(([key, value]) => script.setAttribute(key, value));
    script.src = src;
    parent.appendChild(script);
    return script;
  }

  function watchForAd(host) {
    if (!host) return;
    host.hidden = true;
    const reveal = () => {
      if (host.querySelector("iframe, ins, img, [data-ad]")) {
        host.hidden = false;
        observer.disconnect();
        return true;
      }
      return false;
    };
    const observer = new MutationObserver(reveal);
    observer.observe(host, { childList: true, subtree: true, attributes: true });
    reveal();
    window.setTimeout(() => {
      if (!reveal()) host.hidden = true;
      observer.disconnect();
    }, 20000);
  }

  // Homepage native banner. The target must exist before the provider script loads.
  const nativeHost = document.getElementById("nativeAd");
  if (nativeHost) {
    const target = document.createElement("div");
    target.id = "container-1face2811f7fdce60a74926cd6e49ab2";
    nativeHost.appendChild(target);
    watchForAd(nativeHost);
    addScript("https://bauval.org/21/1face2811f7fdce60a74926cd6e49ab2", nativeHost, {
      async: "",
      fetchpriority: "high",
      "data-cfasync": "false"
    });
  }

  // Persistent 320x50 banner.
  const stickyHost = document.getElementById("stickyAd");
  if (stickyHost) {
    stickyHost.classList.add("adsterra-sticky");
    watchForAd(stickyHost);
    window.atOptions = {
      key: "8a8d1f07ced2e40592ea56c5cfca24ab",
      format: "iframe",
      height: 50,
      width: 320,
      params: {}
    };
    addScript("https://bauval.org/22/8a8d1f07ced2e40592ea56c5cfca24ab", stickyHost, {
      "data-cfasync": "false"
    });
  }

  // 300x250 ad slot for the currently opened tool.
  window.KAAMKIT_ADS.loadToolAd = function (host) {
    if (!host || host.dataset.loaded === "1") return;
    host.dataset.loaded = "1";
    watchForAd(host);
    window.atOptions = {
      key: "b1e5593f72d12433497cada639058335",
      format: "iframe",
      height: 250,
      width: 300,
      params: {}
    };
    addScript("https://bauval.org/22/b1e5593f72d12433497cada639058335", host, {
      "data-cfasync": "false"
    });
  };
})();
