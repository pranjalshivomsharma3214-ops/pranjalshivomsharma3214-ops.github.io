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
      await AdMob.initialize();
      const consent = await AdMob.requestConsentInfo();
      if (consent.isConsentFormAvailable && consent.status === AdmobConsentStatus.REQUIRED) {
        await AdMob.showConsentForm();
      }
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

async function showBanner() {
  if (!await initialize() || bannerVisible) return false;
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
  return AdMob.showRewardVideoAd();
}

window.KAAMKIT_ADMOB = { initialize, showBanner, showRewarded, isNative: Capacitor.isNativePlatform() };
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { showBanner(); }, { once: true });
} else {
  showBanner();
}
