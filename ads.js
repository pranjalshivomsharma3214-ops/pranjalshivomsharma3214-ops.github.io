/* Native AdMob bridge for the KaamKit Capacitor Android app.
   Website/PWA builds do not display AdMob ads. */
(function () {
  const emptySlots = ['nativeAd', 'stickyAd', 'inlineAd'];
  function hideLegacySlots() {
    emptySlots.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    });
  }
  hideLegacySlots();

  window.KAAMKIT_ADS = {
    loadToolAd: function () {
      if (window.KAAMKIT_ADMOB && window.KAAMKIT_ADMOB.isNative) {
        window.KAAMKIT_ADMOB.showBanner().catch(error => console.warn('AdMob banner:', error));
      }
    },
    showRewarded: function () {
      if (!window.KAAMKIT_ADMOB || !window.KAAMKIT_ADMOB.isNative) {
        return Promise.reject(new Error('Rewarded video ads are available in the Android app only.'));
      }
      return window.KAAMKIT_ADMOB.showRewarded();
    }
  };
})();