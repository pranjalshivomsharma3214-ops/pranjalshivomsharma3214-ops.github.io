import { Capacitor } from '@capacitor/core';
import { AdMob, AdmobConsentStatus, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';

const TEST_ADS = true;
const IDS = {
  banner: TEST_ADS ? 'ca-app-pub-3940256099942544/6300978111' : 'ca-app-pub-6903707958680145/2740141451',
  rewarded: TEST_ADS ? 'ca-app-pub-3940256099942544/5224354917' : 'ca-app-pub-6903707958680145/1365854917'
};

let initialized = false;
let bannerVisible = false;
let initPromise;
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function initialize() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') return false;
  if (initialized) return true;
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      const consent = await AdMob.requestConsentInfo();
      let finalConsent = consent;
      if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        finalConsent = await AdMob.showConsentForm();
      }
      if (!finalConsent.canRequestAds) {
        console.info('KaamKit AdMob: consent does not currently allow ad requests.', finalConsent);
        return false;
      }
      // The native Capacitor activity may need a moment to finish creating its WebView.
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          await AdMob.initialize();
          initialized = true;
          return true;
        } catch (error) {
          console.warn('KaamKit AdMob initialize attempt ' + attempt + ' failed:', error);
          if (attempt === 3) throw error;
          await wait(1500);
        }
      }
      return false;
    } catch (error) {
      console.error('KaamKit AdMob setup failed:', error);
      return false;
    } finally {
      initPromise = null;
    }
  })();
  return initPromise;
}

const AD_FREE_KEY = 'kaamkit_adfree_until';
function isAdFree() {
  const until = Number(localStorage.getItem(AD_FREE_KEY) || 0);
  if (until > Date.now()) return true;
  localStorage.removeItem(AD_FREE_KEY);
  return false;
}

async function hideBanner() {
  if (!bannerVisible) return;
  try {
    await AdMob.hideBanner();
    bannerVisible = false;
  } catch (error) {
    console.warn('KaamKit banner hide failed:', error);
  }
}

async function showBanner() {
  if (isAdFree() || !await initialize() || bannerVisible) return false;
  try {
    await AdMob.showBanner({
      adId: IDS.banner,
      adSize: BannerAdSize.ADAPTIVE_BANNER,
      position: BannerAdPosition.BOTTOM_CENTER,
      margin: 0,
      isTesting: TEST_ADS
    });
    bannerVisible = true;
    return true;
  } catch (error) {
    console.error('KaamKit banner request failed:', error);
    return false;
  }
}

async function showRewarded() {
  if (!await initialize()) throw new Error('AdMob initialization or consent is not ready. Please try again.');
  try {
    await AdMob.prepareRewardVideoAd({ adId: IDS.rewarded, isTesting: TEST_ADS });
    const reward = await AdMob.showRewardVideoAd();
    localStorage.setItem(AD_FREE_KEY, String(Date.now() + 30 * 60 * 1000));
    await hideBanner();
    return reward;
  } catch (error) {
    console.error('KaamKit rewarded video request failed:', error);
    throw error;
  }
}

window.KAAMKIT_ADMOB = { initialize, showBanner, showRewarded, isNative: Capacitor.isNativePlatform() };

async function startAdsWhenNativeViewIsReady() {
  // Wait until the Android activity and Capacitor WebView have settled.
  await wait(1800);
  for (let attempt = 1; attempt <= 3; attempt++) {
    const shown = await showBanner();
    if (shown || isAdFree()) return;
    if (attempt < 3) await wait(2500);
  }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', startAdsWhenNativeViewIsReady, { once: true });
} else {
  startAdsWhenNativeViewIsReady();
}
