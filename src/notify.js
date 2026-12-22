// Gentle reminders on the phone: daily missions in the evening, a "we miss you" nudge after 3 quiet days.
// Rescheduled on every app open, so an active player never gets the nudge.
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { t } from './i18n.js';

const native = Capacitor.isNativePlatform();
// on by default; the phone asks for permission on the first open, and a refusal turns the switch off so we never ask again
export const notifOn = () => localStorage.getItem('notif') !== 'false';

const MISSION_TEXTS = [
  t('Bugünün görevleri hazır, sandığı açmayı unutma!'),
  t('Yeni görevler geldi. Bakmaya ne dersin?'),
  t('Renk Sihirbazı yeni bir renk bekliyor!'),
  t('Fırın sıcak, pizza siparişleri geldi!'),
];

export async function scheduleReminders(doneToday = false, ask = false) {
  if (!native) return;
  await LocalNotifications.cancel({ notifications: [1, 2, 3, 9].map(id => ({ id })) }).catch(() => {});
  if (!notifOn()) return;
  const perm = await (ask ? LocalNotifications.requestPermissions() : LocalNotifications.checkPermissions()).catch(() => ({ display: 'denied' }));
  if (perm.display !== 'granted') { if (ask) localStorage.setItem('notif', 'false'); return; }
  const now = new Date(), list = [];
  for (let d = 0; d < 3; d++) {
    const at = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d, 18, 0);
    if (at <= now || (d === 0 && doneToday)) continue;
    list.push({ id: 1 + d, title: 'Purrville', largeIcon: 'notif_cat', body: MISSION_TEXTS[(at.getDate() + d) % MISSION_TEXTS.length], schedule: { at } });
  }
  list.push({ id: 9, title: t('Kedicik seni özledi'), largeIcon: 'notif_cat', body: t('Kasabada yeni yıldızlar seni bekliyor!'),
    schedule: { at: new Date(now.getFullYear(), now.getMonth(), now.getDate() + 3, 17, 30) } });
  await LocalNotifications.schedule({ notifications: list }).catch(() => {});
}
