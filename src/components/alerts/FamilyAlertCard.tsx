import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BellRing, Copy, Check, Info } from 'lucide-react';
import type { NormalizedAnalysisResult } from '../../utils/analysisResponse';

interface FamilyAlertCardProps {
  result: NormalizedAnalysisResult;
  detectedAt?: string;
}

export function FamilyAlertCard({ result, detectedAt }: FamilyAlertCardProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const riskLabel =
    result.riskLevel === 'HIGH' || result.riskLevel === 'CRITICAL'
      ? t('common.riskHigh')
      : result.riskLevel === 'MEDIUM'
      ? t('common.riskMedium')
      : result.riskLevel === 'LOW'
      ? t('common.riskLow')
      : t('common.riskUnknown');

  const verdictLabel =
    result.classification === 'AI_GENERATED' || result.isDeepfake === true
      ? t('common.verdictFake')
      : result.classification === 'HUMAN' || result.isDeepfake === false
      ? t('common.verdictGenuine')
      : result.classification === 'UNCERTAIN'
      ? t('common.verdictInconclusive')
      : result.rawLabel;

  const confSuffix =
    result.confidencePercent !== null ? ` (${result.confidencePercent}%)` : '';
  const timeText = detectedAt
    ? new Date(detectedAt).toLocaleString()
    : new Date().toLocaleString();

  const summaryMessage = t('familyAlert.summaryTemplate', {
    risk: riskLabel,
    time: timeText,
    verdict: verdictLabel,
    confidence: confSuffix,
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore clipboard errors in restricted environments
    }
  };

  return (
    <div className="rounded-2xl border border-[#DCE3EA] bg-[#F8FAFC] p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <BellRing className="w-4 h-4 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="text-sm font-bold text-[#13233A]">{t('familyAlert.title')}</h3>
            <p className="text-xs text-[#5E6E82] mt-0.5">{t('familyAlert.subtitle')}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1F3B64] hover:bg-[#13233A] text-white text-xs font-bold min-h-[38px] cursor-pointer transition-colors"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('common.copied')}</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('common.copyAlert')}</span>
            </>
          )}
        </button>
      </div>

      <div className="p-3 rounded-xl bg-white border border-[#DCE3EA] text-xs text-[#13233A] leading-relaxed">
        {summaryMessage}
      </div>

      <div className="flex items-start gap-1.5 text-[11px] text-[#5E6E82]">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1F3B64]" aria-hidden="true" />
        <span>{t('familyAlert.backendNote')}</span>
      </div>
    </div>
  );
}
