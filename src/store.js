// One-time "unlock everything" purchase (Google Play Billing). Levels 1..FREE_LEVELS, the special modes and
// daily missions stay free; the purchase opens the rest of the adventure in every game.
import { Capacitor } from '@capacitor/core';
import { NativePurchases, PURCHASE_TYPE } from '@capgo/native-purchases';

export const PRODUCT = 'purrville_full'; // must match the in-app product id in Play Console
export const FREE_LEVELS = 10;
const native = Capacitor.isNativePlatform();

// shortcut: the browser build has no billing, so it plays as unlocked; Play is the only paid build
export const isFull = () => !native || localStorage.getItem('full') === 'true';
export const paidLevel = n => n > FREE_LEVELS && !isFull();

const owned = list => list.some(p => p.productIdentifier === PRODUCT && (p.purchaseState === undefined || p.purchaseState === 'PURCHASED' || p.purchaseState === '1'));
const setFull = on => localStorage.setItem('full', String(on));

// at start-up: trust Play, so a refund locks again and a reinstall unlocks again
export async function syncPurchase() {
  if (!native) return;
  try {
    const { purchases } = await NativePurchases.getPurchases({ productType: PURCHASE_TYPE.INAPP });
    setFull(owned(purchases));
  } catch { /* offline: keep the last known state */ }
}

export async function price() {
  if (!native) return '';
  try {
    const { product } = await NativePurchases.getProduct({ productIdentifier: PRODUCT, productType: PURCHASE_TYPE.INAPP });
    return product.priceString || '';
  } catch { return ''; }
}

// true when the levels are now open; a pending payment (e.g. cash at a shop) opens them on a later start
export async function buyFull() {
  if (!native) return true;
  const tx = await NativePurchases.purchaseProduct({ productIdentifier: PRODUCT, productType: PURCHASE_TYPE.INAPP });
  const ok = owned([tx]);
  if (ok) setFull(true);
  return ok;
}

export async function restore() {
  if (!native) return true;
  await NativePurchases.restorePurchases().catch(() => {});
  await syncPurchase();
  return isFull();
}
