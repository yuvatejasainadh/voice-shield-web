import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { AlertTriangle, CheckCircle2, Volume2, Clock, Info } from 'lucide-react';
import type { NormalizedAnalysisResult } from '../../utils/analysisResponse';
import type { SupportedLanguage } from '../../i18n';
import { getVoiceAlertsEnabled, isSpeechSupported, speakAlert } from '../../utils/voiceAlerts';
import { showDesktopRiskNotification } from '../../utils/desktopAlerts';

interface AccessibleAlertBannerProps {
  result: NormalizedAnalysisResult;
  detectedAt?: string;
  autoSpeak?: boolean;
}

export function AccessibleAlertBanner({
  result,
  detectedAt,
  autoSpeak = false,
}: AccessibleAlertBannerProps) {
  const { t, i18n } = useTranslation();

  const isHigh =
    result.riskLevel === 'CRITICAL' ||
    result.riskLevel === 'HIGH' ||
    result.classification === 'AI_GENERATED' ||
    result.isDeepfake === true;

  const isMedium =
    !isHigh &&
    (result.riskLevel === 'MEDIUM' ||
      result.classification === 'UNCERTAIN' ||
      result.classification === 'SUSPICIOUS');

  const tone = isHigh
    ? {
        wrapper: 'bg-[#FDECEE] border-[#F6B8C0] text-[#7D1D28]',
        badge: 'bg-[#C93B4B] text-white',
        icon: <AlertTriangle className="w-5 h-5 text-[#C93B4B] shrink-0 mt-0.5" aria-hidden="true" />,
        title: t('alerts.highTitle'),
        desc: t('alerts.highDesc'),
        live: 'assertive' as const,
      }
    : isMedium
    ? {
        wrapper: 'bg-[#FFF4E5] border-[#F7C588] text-[#7A3B00]',
        badge: 'bg-[#C25E00] text-white',
        icon: <AlertTriangle className="w-5 h-5 text-[#C25E00] shrink-0 mt-0.5" aria-hidden="true" />,
        title: t('alerts.mediumTitle'),
        desc: t('alerts.mediumDesc'),
        live: 'polite' as const,
      }
    : {
        wrapper: 'bg-[#E8F7F2] border-[#B4E8D7] text-[#0E5E46]',
        badge: 'bg-[#159570] text-white',
        icon: <CheckCircle2 className="w-5 h-5 text-[#159570] shrink-0 mt-0.5" aria-hidden="true" />,
        title: t('alerts.lowTitle'),
        desc: t('alerts.lowDesc'),
        live: 'polite' as const,
      };

  const reasonText =
    result.summary ||
    result.recommendation ||
    (result.fraudIndicators.length > 0 ? result.fraudIndicators.join('; ') : null);

  const formattedTime = detectedAt ? new Date(detectedAt).toLocaleString() : null;
  const speechLang = (i18n.language as SupportedLanguage) || 'en';

  useEffect(() => {
    if (autoSpeak && getVoiceAlertsEnabled() && isSpeechSupported()) {
      speakAlert(`${tone.title}. ${tone.desc}`, speechLang);
    }
    if (autoSpeak && (isHigh || isMedium)) {
      showDesktopRiskNotification(tone.title, tone.desc);
    }
  }, [autoSpeak, isHigh, isMedium, result.analysisId, speechLang, tone.desc, tone.title]);

  return (
    <div
      role="alert"
      aria-live={tone.live}
      className={`rounded-2xl border p-4 sm:p-5 space-y-2.5 ${tone.wrapper}`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 min-w-0">
          {tone.icon}
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-extrabold leading-snug">{tone.title}</h3>
            <p className="text-xs sm:text-sm mt-1 leading-relaxed opacity-95">{tone.desc}</p>
          </div>
        </div>

        {isSpeechSupported() && (
          <button
            type="button"
            onClick={() => speakAlert(`${tone.title}. ${tone.desc}`, speechLang)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white text-[#13233A] border border-black/10 text-xs font-bold min-h-[36px] shrink-0 cursor-pointer"
          >
            <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('demo.voiceAlertLabel')}</span>
          </button>
        )}
      </div>

      {(reasonText || formattedTime) && (
        <div className="pt-2 border-t border-black/10 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
          {reasonText && (
            <div className="inline-flex items-start gap-1.5">
              <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                <strong>{t('alerts.reasonLabel')}:</strong> {reasonText}
              </span>
            </div>
          )}
          {formattedTime && (
            <div className="inline-flex items-center gap-1.5 opacity-90">
              <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>
                <strong>{t('alerts.timeLabel')}:</strong> {formattedTime}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
