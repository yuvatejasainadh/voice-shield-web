const DESKTOP_ALERTS_KEY = 'vs_desktop_alerts_enabled';

export function isDesktopNotificationSupported(): boolean {
  return typeof window !== 'undefined' && 'Notification' in window;
}

export function getDesktopAlertsEnabled(): boolean {
  try {
    return localStorage.getItem(DESKTOP_ALERTS_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setDesktopAlertsEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(DESKTOP_ALERTS_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage errors
  }
}

export async function requestDesktopNotificationPermission(): Promise<NotificationPermission | 'unsupported'> {
  if (!isDesktopNotificationSupported()) return 'unsupported';
  try {
    return await Notification.requestPermission();
  } catch {
    return Notification.permission;
  }
}

export function showDesktopRiskNotification(title: string, body: string): boolean {
  if (!isDesktopNotificationSupported() || !getDesktopAlertsEnabled()) return false;
  if (Notification.permission !== 'granted') return false;
  try {
    new Notification(title, {
      body,
      tag: 'voiceshield-risk-alert',
    });
    return true;
  } catch {
    return false;
  }
}
