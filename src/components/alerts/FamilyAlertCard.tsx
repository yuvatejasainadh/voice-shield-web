import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { BellRing, Copy, Check, Info, Send, Mail } from 'lucide-react';
import type { NormalizedAnalysisResult } from '../../utils/analysisResponse';
import { addFamilyContact, sendR3ReportAndNotify } from '../../services/r3Api';

interface FamilyAlertCardProps {
  result: NormalizedAnalysisResult;
  detectedAt?: string;
  apiKey?: string;
}

export function FamilyAlertCard({ result, detectedAt, apiKey }: FamilyAlertCardProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [familyEmail, setFamilyEmail] = useState('');
  const [relationship, setRelationship] = useState('Family');
  const [isNotifying, setIsNotifying] = useState(false);
  const [notifyStatus, setNotifyStatus] = useState<{ ok: boolean; msg: string } | null>(null);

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

  const handleNotifyFamily = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotifyStatus(null);
    if (!apiKey) {
      setNotifyStatus({ ok: false, msg: t('familyAlert.notifyUnavailable') });
      return;
    }
    setIsNotifying(true);
    try {
      if (familyEmail.trim()) {
        await addFamilyContact(apiKey, familyEmail.trim(), relationship.trim() || 'Family');
      }
      await sendR3ReportAndNotify(apiKey, result);
      setNotifyStatus({ ok: true, msg: t('familyAlert.notifySuccess') });
    } catch {
      setNotifyStatus({ ok: false, msg: t('familyAlert.notifyUnavailable') });
    } finally {
      setIsNotifying(false);
    }
  };

  const mailtoHref = `mailto:${encodeURIComponent(familyEmail.trim())}?subject=${encodeURIComponent(
    `VoiceShield Alert: ${riskLabel}`
  )}&body=${encodeURIComponent(summaryMessage)}`;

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
        <div className="flex flex-wrap items-center gap-2">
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
          <a
            href={mailtoHref}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-[#F1F4F8] text-[#1F3B64] border border-[#DCE3EA] text-xs font-bold min-h-[38px] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t('familyAlert.emailShareBtn')}</span>
          </a>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-white border border-[#DCE3EA] text-xs text-[#13233A] leading-relaxed">
        {summaryMessage}
      </div>

      <form onSubmit={handleNotifyFamily} className="grid grid-cols-1 sm:grid-cols-12 gap-2">
        <input
          type="email"
          value={familyEmail}
          onChange={(e) => setFamilyEmail(e.target.value)}
          placeholder={t('familyAlert.emailPlaceholder')}
          aria-label={t('familyAlert.emailPlaceholder')}
          className="sm:col-span-6 rounded-lg border border-[#DCE3EA] bg-white px-3 py-2 text-xs text-[#13233A] placeholder-[#7A8798] focus:outline-none focus:border-[#1F3B64] min-h-[38px]"
        />
        <input
          type="text"
          value={relationship}
          onChange={(e) => setRelationship(e.target.value)}
          placeholder={t('familyAlert.relationshipPlaceholder')}
          aria-label={t('familyAlert.relationshipPlaceholder')}
          className="sm:col-span-3 rounded-lg border border-[#DCE3EA] bg-white px-3 py-2 text-xs text-[#13233A] placeholder-[#7A8798] focus:outline-none focus:border-[#1F3B64] min-h-[38px]"
        />
        <button
          type="submit"
          disabled={isNotifying}
          className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#C93B4B] hover:bg-[#A62E3B] disabled:opacity-60 text-white text-xs font-bold min-h-[38px] cursor-pointer transition-colors"
        >
          <Send className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{isNotifying ? t('familyAlert.notifyingBtn') : t('familyAlert.notifyBtn')}</span>
        </button>
      </form>

      {notifyStatus && (
        <div
          role="status"
          className={`p-2.5 rounded-lg border text-xs font-medium ${
            notifyStatus.ok
              ? 'bg-[#E8F7F2] border-[#B4E8D7] text-[#159570]'
              : 'bg-[#FFF4E5] border-[#F7C588] text-[#7A3B00]'
          }`}
        >
          {notifyStatus.msg}
        </div>
      )}

      <div className="flex items-start gap-1.5 text-[11px] text-[#5E6E82]">
        <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#1F3B64]" aria-hidden="true" />
        <span>{t('familyAlert.backendNote')}</span>
      </div>
    </div>
  );
}
