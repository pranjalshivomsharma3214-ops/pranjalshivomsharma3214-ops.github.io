/* KaamKit ad placements. Keep IDs empty until the relevant ad network approves the site/app.
   AdSense: enter your ca-pub publisher ID and responsive display ad slot ID.
   Video: enter a VAST tag URL issued by your approved video ad provider.
   No placeholder or simulated ads are served. */
window.KAAMKIT_ADS = { adsenseClient: "", bannerSlot: "", videoVastTag: "" };

// Adsterra placements supplied by the site owner.
(function loadAdsterraPlacements() {
  function loadScript(src, parent, attrs) {
    const script = document.createElement("script");
    Object.entries(attrs || {}).forEach(([key, value]) => script.setAttribute(key, value));
    script.src = src;
    parent.appendChild(script);
  }

  function revealOnlyWhenFilled(host) {
    if (!host) return;
    host.hidden = true;
    const check = () => {
      if (host.querySelector("iframe, ins, [data-ad], img")) {
        host.hidden = false;
        observer.disconnect();
        return true;
      }
      return false;
    };
    const observer = new MutationObserver(check);
    observer.observe(host, { childList: true, subtree: true, attributes: true });
    check();
    window.setTimeout(() => { if (!check()) host.hidden = true; observer.disconnect(); }, 15000);
  }

  // Native banner: create the target container BEFORE loading the provider script.
  const nativeHost = document.getElementById("nativeAd");
  if (nativeHost) {
    revealOnlyWhenFilled(nativeHost);
    const nativeContainer = document.createElement("div");
    nativeContainer.id = "container-1face2811f7fdce60a74926cd6e49ab2";
    nativeHost.appendChild(nativeContainer);
    loadScript("https://bauval.org/21/1face2811f7fdce60a74926cd6e49ab2", nativeHost, {
      async: "",
      fetchpriority: "high",
      "data-cfasync": "false"
    });
  }

  // 320x50 banner: expose atOptions globally before loading its script.
  const stickyHost = document.getElementById("stickyAd");
  if (stickyHost) {
    stickyHost.hidden = true;
    stickyHost.classList.add("adsterra-sticky");
    revealOnlyWhenFilled(stickyHost);
    window.atOptions = {
      key: "8a8d1f07ced2e40592ea56c5cfca24ab",
      format: "iframe",
      height: 50,
      width: 320,
      params: {}
    };
    loadScript("https://bauval.org/22/8a8d1f07ced2e40592ea56c5cfca24ab", stickyHost, {
      "data-cfasync": "false"
    });
  }
})();

(function () {
  const cfg = window.KAAMKIT_ADS;
  const validClient = /^ca-pub-\d{16}$/.test(cfg.adsenseClient || "");
  if (validClient && /^\d+$/.test(cfg.bannerSlot || "")) {
    const script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(cfg.adsenseClient);
    document.head.appendChild(script);
    const slot = document.getElementById("stickyAd");
    if (slot) {
      slot.hidden = false;
      slot.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + cfg.adsenseClient + '" data-ad-slot="' + cfg.bannerSlot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { slot.hidden = true; }
    }
  }
  if (cfg.videoVastTag && /^https:\/\/i.test(cfg.videoVastTag)) {
    const host = document.getElementById("inlineAd");
    if (host) {
      host.hidden = false;
      host.innerHTML = '<div class="video-ad-shell"><div><b>Sponsored video</b><p>Video advertising is supplied by the configured ad provider.</p></div><video id="kaamkitAdVideo" playsinline controls></video><div id="kaamkitAdContainer"></div><button type="button" id="playKaamkitAd" class="primary">Play sponsored video</button></div>';
      const sdk = document.createElement("script");
      sdk.src = "https://imasdk.googleapis.com/js/sdkloader/ima3.js";
      sdk.onload = () => {
        const video = document.getElementById("kaamkitAdVideo");
        const container = document.getElementById("kaamkitAdContainer");
        const button = document.getElementById("playKaamkitAd");
        if (!window.google || !google.ima || !video || !container || !button) return;
        let loader, display;
        button.addEventListener("click", () => {
          try {
            display = new google.ima.AdDisplayContainer(container, video);
            display.initialize();
            loader = new google.ima.AdsLoader(display);
            loader.addEventListener(google.ima.AdsManagerLoadedEvent.Type.ADS_MANAGER_LOADED, e => {
              const manager = e.getAdsManager(video);
              manager.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, () => { manager.destroy(); });
              manager.init(Math.max(320, host.clientWidth), 180, google.ima.ViewMode.NORMAL);
              manager.start();
            });
            loader.addEventListener(google.ima.AdErrorEvent.Type.AD_ERROR, () => { button.textContent = "Video ad unavailable"; });
            const request = new google.ima.AdsRequest();
            request.adTagUrl = cfg.videoVastTag;
            request.linearAdSlotWidth = Math.max(320, host.clientWidth);
            request.linearAdSlotHeight = 180;
            loader.requestAds(request);
            button.disabled = true;
          } catch (e) { button.textContent = "Video ad unavailable"; }
        }, { once: true });
      };
      document.head.appendChild(sdk);
    }
  }
})();