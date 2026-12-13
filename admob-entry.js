import { Capacitor } from '@capacitor/core';
import { AdMob, AdmobConsentStatus, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';

const TEST_ADS = true;
const IDS = {
  banner: TEST_ADS ? 'ca-app-pub-3940256099942544/6300978111' : 'ca-app-pub-6903707958680145/2740141451',
  rewarded: TEST_ADS ? 'ca-app-pub-3940256099942544/5224354917' : 'ca-app-pub-6903707958680145/1365856740'
};

let initialized = false;
let bannerVisible = false;
let initPromise;

async function initialize() {
  if (!Capacitor.isNativePlatform() || Capacitor.getPlatform() !== 'android') return false;
  if (initialized) return true;
  if (initPromise) return initPromise;
  initPromise = (async () => {
    try {
      let consent = await AdMob.requestConsentInfo();
      if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        consent = await AdMob.showConsentForm();
      }
      if (!consent.canRequestAds) {
        console.info('KaamKit: ads are not requestable until consent is available.');
        return false;
      }
      await AdMob.initialize();
      initialized = true;
      return true;
    } catch (error) {
      console.warn('KaamKit AdMob setup skipped:', error);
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
    console.warn('KaamKit banner unavailable:', error);
    return false;
  }
}

async function showRewarded() {
  if (!await initialize()) throw new Error('Rewarded ads are available in the Android app only.');
  await AdMob.prepareRewardVideoAd({ adId: IDS.rewarded, isTesting: TEST_ADS });
  const reward = await AdMob.showRewardVideoAd();
  localStorage.setItem(AD_FREE_KEY, String(Date.now() + 30 * 60 * 1000));
  await hideBanner();
  return reward;
}

window.KAAMKIT_ADMOB = { initialize, showBanner, showRewarded, isNative: Capacitor.isNativePlatform() };
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { showBanner(); }, { once: true });
} else {
  showBanner();
}
