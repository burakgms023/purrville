// Forced update: when Play has a newer version, Play's full-screen update flow runs before the game.
// Backing out of it leaves a blocking screen whose button opens the store page.
// Sideloaded (USB) installs get no answer from Play, so the check fails quietly and the game runs.
import { Capacitor } from '@capacitor/core';
import { AppUpdate, AppUpdateAvailability } from '@capawesome/capacitor-app-update';
import { t } from './i18n.js';
import { catSVG } from './art.js';

export async function forceUpdate() {
  if (Capacitor.getPlatform() !== 'android') return;
  try {
    const info = await AppUpdate.getAppUpdateInfo();
    if (info.updateAvailability !== AppUpdateAvailability.UPDATE_AVAILABLE) return;
    if (info.immediateUpdateAllowed) await AppUpdate.performImmediateUpdate(); // only returns if the player backed out
  } catch (e) { return; }
  const el = document.createElement('div');
  el.id = 'mustUpdate';
  el.innerHTML = '<div class="upd-cat">' + catSVG() + '</div><h2></h2><p></p><button class="btn primary"></button>';
  el.querySelector('h2').textContent = t('Güncelleme gerekli');
  el.querySelector('p').textContent = t("Oyunun yeni sürümü çıktı. Oynamaya devam etmek için Play Store'dan güncelle.");
  el.querySelector('button').textContent = t('Güncelle');
  el.querySelector('button').onclick = () => AppUpdate.openAppStore();
  document.body.append(el);
}
