import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Volume2, Compass, Bell } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { changeAppLanguage, SupportedLanguage } from '../i18n';
import {
  getVoiceAlertsEnabled,
  isSpeechSupported,
  setVoiceAlertsEnabled,
  speakAlert,
} from '../utils/voiceAlerts';
import {
  getDesktopAlertsEnabled,
  isDesktopNotificationSupported,
  requestDesktopNotificationPermission,
  setDesktopAlertsEnabled,
  showDesktopRiskNotification,
} from '../utils/desktopAlerts';

interface SettingsProps {
  onReplayOnboarding: () => void;
}

const LANGUAGES: Array<{ code: SupportedLanguage; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'te', label: 'తెలుగు (Telugu)' },
  { code: 'hi', label: 'हिन्दी (Hindi)' },
];

export function Settings({ onReplayOnboarding }: SettingsProps) {
  const { t, i18n } = useTranslation();
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(() => getVoiceAlertsEnabled());
  const [desktopEnabled, setDesktopEnabled] = useState<boolean>(() => getDesktopAlertsEnabled());
  const [desktopDenied, setDesktopDenied] = useState<boolean>(
    () => isDesktopNotificationSupported() && Notification.permission === 'denied'
  );
  const speechSupported = isSpeechSupported();
  const desktopSupported = isDesktopNotificationSupported();

  const currentLang = (i18n.language as SupportedLanguage) || 'en';

  const handleToggleVoice = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    setVoiceAlertsEnabled(next);
  };

  const handleToggleDesktop = async () => {
    const next = !desktopEnabled;
    if (next) {
      const perm = await requestDesktopNotificationPermission();
      if (perm === 'denied') {
        setDesktopDenied(true);
        setDesktopEnabled(false);
        setDesktopAlertsEnabled(false);
        return;
      }
      setDesktopDenied(false);
    }
    setDesktopEnabled(next);
    setDesktopAlertsEnabled(next);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-6">
        <div className="pb-6 border-b border-[#DCE3EA]">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#13233A] tracking-tight">
            {t('settings.title')}
          </h1>
          <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">{t('settings.subtitle')}</p>
        </div>

        {/* Language Switcher */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-start gap-3">
            <Globe className="w-5 h-5 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#13233A]">{t('settings.languageTitle')}</h2>
              <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">{t('settings.languageDesc')}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {LANGUAGES.map((lang) => {
              const active = currentLang === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => changeAppLanguage(lang.code)}
                  aria-pressed={active}
                  className={`px-4 py-3 rounded-xl border text-sm font-bold text-center min-h-[44px] cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#1F3B64] text-white border-[#1F3B64]'
                      : 'bg-[#F7F9FC] text-[#13233A] border-[#DCE3EA] hover:border-[#1F3B64]'
                  }`}
                >
                  {lang.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Voice Announcements */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-start gap-3">
            <Volume2 className="w-5 h-5 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#13233A]">{t('settings.voiceTitle')}</h2>
              <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">{t('settings.voiceDesc')}</p>
            </div>
          </div>

          {!speechSupported ? (
            <p className="text-xs text-[#C25E00] bg-[#FFF4E5] border border-[#F7C588] rounded-xl p-3">
              {t('settings.voiceUnsupported')}
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={voiceEnabled}
                onClick={handleToggleVoice}
                className={`px-4 py-2.5 rounded-xl border text-xs font-bold min-h-[44px] cursor-pointer transition-colors ${
                  voiceEnabled
                    ? 'bg-[#E8F7F2] text-[#159570] border-[#B4E8D7]'
                    : 'bg-[#F7F9FC] text-[#5E6E82] border-[#DCE3EA]'
                }`}
              >
                {voiceEnabled ? t('settings.voiceEnabled') : t('settings.voiceDisabled')}
              </button>

              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => speakAlert(t('settings.testVoiceSample'), currentLang)}
              >
                {t('settings.testVoiceBtn')}
              </Button>
            </div>
          )}
        </div>

        {/* Desktop / Phone Browser Notifications */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-start gap-3">
            <Bell className="w-5 h-5 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#13233A]">{t('settings.desktopTitle')}</h2>
              <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">{t('settings.desktopDesc')}</p>
            </div>
          </div>

          {!desktopSupported ? (
            <p className="text-xs text-[#C25E00] bg-[#FFF4E5] border border-[#F7C588] rounded-xl p-3">
              {t('settings.desktopUnsupported')}
            </p>
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={desktopEnabled}
                  onClick={handleToggleDesktop}
                  className={`px-4 py-2.5 rounded-xl border text-xs font-bold min-h-[44px] cursor-pointer transition-colors ${
                    desktopEnabled
                      ? 'bg-[#E8F7F2] text-[#159570] border-[#B4E8D7]'
                      : 'bg-[#F7F9FC] text-[#5E6E82] border-[#DCE3EA]'
                  }`}
                >
                  {desktopEnabled ? t('settings.desktopEnabled') : t('settings.desktopDisabled')}
                </button>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (desktopEnabled) {
                      showDesktopRiskNotification(t('alerts.highTitle'), t('settings.testVoiceSample'));
                    }
                  }}
                  disabled={!desktopEnabled}
                >
                  {t('settings.testDesktopBtn')}
                </Button>
              </div>
              {desktopDenied && (
                <p className="text-xs text-[#C93B4B] bg-[#FDECEE] border border-[#F6B8C0] rounded-xl p-3">
                  {t('settings.desktopDenied')}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Onboarding Replay */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h2 className="text-base font-bold text-[#13233A]">{t('settings.onboardingTitle')}</h2>
              <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">
                {t('settings.onboardingDesc')}
              </p>
            </div>
          </div>
          <Button type="button" variant="primary" size="sm" onClick={onReplayOnboarding}>
            {t('settings.replayOnboardingBtn')}
          </Button>
        </div>
      </div>
    </Layout>
  );
}
