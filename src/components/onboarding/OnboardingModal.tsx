import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Shield, UploadCloud, AlertTriangle, History, Globe, X } from 'lucide-react';
import { Button } from '../ui/Button';

export const ONBOARDING_STORAGE_KEY = 'vs_onboarding_completed';

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
}

const STEP_ICONS = [
  <Shield key="s1" className="w-7 h-7 text-[#1F3B64]" aria-hidden="true" />,
  <UploadCloud key="s2" className="w-7 h-7 text-[#1F3B64]" aria-hidden="true" />,
  <AlertTriangle key="s3" className="w-7 h-7 text-[#C25E00]" aria-hidden="true" />,
  <History key="s4" className="w-7 h-7 text-[#159570]" aria-hidden="true" />,
  <Globe key="s5" className="w-7 h-7 text-[#1F3B64]" aria-hidden="true" />,
];

export function OnboardingModal({ open, onClose }: OnboardingModalProps) {
  const { t } = useTranslation();
  const [stepIndex, setStepIndex] = useState(0);

  const steps = t('onboarding.steps', { returnObjects: true }) as Array<{
    title: string;
    description: string;
  }>;
  const totalSteps = Math.min(5, Array.isArray(steps) ? steps.length : 5);
  const currentStep = steps[stepIndex] || { title: '', description: '' };

  useEffect(() => {
    if (open) {
      setStepIndex(0);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!open) return null;

  const handleComplete = () => {
    try {
      localStorage.setItem(ONBOARDING_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="onboarding-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#DCE3EA] shadow-xl p-5 sm:p-6 space-y-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1F3B64] bg-[#F1F4F8] px-2.5 py-1 rounded-md">
            {t('onboarding.stepOf', { current: stepIndex + 1, total: totalSteps })}
          </span>
          <button
            type="button"
            onClick={handleComplete}
            aria-label={t('onboarding.skip')}
            className="p-1.5 rounded-lg text-[#5E6E82] hover:text-[#13233A] hover:bg-[#F7F9FC] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-3 text-center py-2">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-[#F7F9FC] border border-[#DCE3EA] flex items-center justify-center">
            {STEP_ICONS[stepIndex] || STEP_ICONS[0]}
          </div>
          <h2 id="onboarding-title" className="text-lg font-extrabold text-[#13233A]">
            {currentStep.title}
          </h2>
          <p className="text-sm text-[#5E6E82] leading-relaxed">{currentStep.description}</p>
        </div>

        {/* Step dots */}
        <div className="flex justify-center gap-1.5" aria-hidden="true">
          {Array.from({ length: totalSteps }).map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full transition-all ${
                idx === stepIndex ? 'w-6 bg-[#1F3B64]' : 'w-2 bg-[#DCE3EA]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#DCE3EA]">
          <button
            type="button"
            onClick={handleComplete}
            className="text-xs font-bold text-[#5E6E82] hover:text-[#13233A] px-2 py-2 min-h-[40px] cursor-pointer"
          >
            {t('onboarding.skip')}
          </button>

          <div className="flex items-center gap-2">
            {stepIndex > 0 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
              >
                {t('onboarding.previous')}
              </Button>
            )}
            {stepIndex < totalSteps - 1 ? (
              <Button
                type="button"
                variant="primary"
                size="sm"
                onClick={() => setStepIndex((prev) => Math.min(totalSteps - 1, prev + 1))}
              >
                {t('onboarding.next')}
              </Button>
            ) : (
              <Button type="button" variant="primary" size="sm" onClick={handleComplete}>
                {t('onboarding.finish')}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
