import type { SupportedLanguage } from '../i18n';

const VOICE_ALERTS_KEY = 'vs_voice_alerts_enabled';

const SPEECH_LANG_MAP: Record<SupportedLanguage, string> = {
  en: 'en-US',
  te: 'te-IN',
  hi: 'hi-IN',
};

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export function getVoiceAlertsEnabled(): boolean {
  try {
    return localStorage.getItem(VOICE_ALERTS_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setVoiceAlertsEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(VOICE_ALERTS_KEY, enabled ? 'true' : 'false');
  } catch {
    // ignore storage access errors
  }
  if (!enabled) {
    stopSpeech();
  }
}

export function stopSpeech(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore speech cancel errors
  }
}

export function speakAlert(text: string, language: SupportedLanguage = 'en'): void {
  if (!isSpeechSupported() || !text.trim()) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[language] || 'en-US';
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
  } catch {
    // ignore speech synthesis errors
  }
}
