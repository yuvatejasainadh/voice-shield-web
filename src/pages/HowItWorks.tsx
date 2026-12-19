import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { VoiceShieldLogo } from '../components/brand/VoiceShieldLogo';
import { PROJECT_CONFIG } from '../config/project';
import {
  PhoneCall,
  UploadCloud,
  ArrowRight,
  Activity,
  CheckCircle2,
  Shield,
} from 'lucide-react';

interface HowItWorksStep {
  number: string;
  stage: string;
  title: string;
  description: string;
}

export function HowItWorks() {
  const { t } = useTranslation();
  const contract = PROJECT_CONFIG.AUDIO_WINDOW_CONTRACT;

  const eightSteps = t('howItWorks.steps', {
    returnObjects: true,
    sampleRateHz: contract.sampleRateHz,
    sampleFormat: contract.sampleFormat,
    encoding: contract.encoding,
    maxWindowMs: contract.maxWindowMs,
    strideMs: contract.strideMs,
    overlap: contract.normalOverlapPercent,
    modelName: PROJECT_CONFIG.MODEL_NAME,
  }) as HowItWorksStep[];

  const flowSteps = t('howItWorks.flowSteps', {
    returnObjects: true,
  }) as string[];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 w-full">
        
        {/* Header */}
        <div className="mb-12 pb-8 border-b border-[#DCE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <VoiceShieldLogo className="h-12 w-12 shrink-0 mt-1" />
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#F1F4F8] border border-[#DCE3EA] text-[#1F3B64] text-[11px] font-bold uppercase tracking-wider mb-2">
                {PROJECT_CONFIG.PUBLIC_NAME}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#13233A] tracking-tight">
                {t('howItWorks.title')}
              </h1>
              <p className="text-sm sm:text-base text-[#5E6E82] mt-2 max-w-2xl leading-relaxed">
                {t('howItWorks.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="md" href="/demo">
              <Activity className="w-4 h-4 mr-2" />
              {t('howItWorks.tryLiveDemo')}
            </Button>
            <Button variant="outline" size="md" href="/technology">
              {t('howItWorks.viewTechArch')}
            </Button>
          </div>
        </div>

        {/* Central Conceptual Flow Banner */}
        <section className="mb-12 bg-white border-2 border-[#1F3B64] rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="text-xs font-bold text-[#1F3B64] uppercase tracking-wider mb-3">
            {t('howItWorks.centralFlowTitle')}
          </div>
          <div className="bg-[#F7F9FC] border border-[#DCE3EA] rounded-xl p-5 font-mono text-xs text-[#13233A] overflow-x-auto">
            <pre className="whitespace-pre leading-relaxed font-semibold">
              {Array.isArray(flowSteps) ? flowSteps.join('\n        ↓\n') : ''}
            </pre>
          </div>
        </section>

        {/* 8-Step Real-Time Assistance Walkthrough */}
        <section className="mb-14">
          <div className="mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-[#13233A] tracking-tight">
              {t('howItWorks.walkthroughTitle')}
            </h2>
            <p className="text-sm text-[#5E6E82] mt-1">
              {t('howItWorks.walkthroughSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Array.isArray(eightSteps) &&
              eightSteps.map((item) => (
                <div
                  key={item.number}
                  className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-mono font-bold px-2.5 py-1 rounded bg-[#1F3B64] text-white">
                        {t('howItWorks.stepPrefix')} {item.number} • {item.stage}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-[#159570] shrink-0" />
                    </div>
                    <h3 className="text-base font-bold text-[#13233A] mb-2">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
          </div>
        </section>

        {/* Dual Ingestion Paths */}
        <section className="mb-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Path A: Android Realtime WebSocket Path */}
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#DCE3EA]">
                <div className="flex items-center gap-2.5">
                  <PhoneCall className="w-5 h-5 text-[#1F3B64]" />
                  <h3 className="text-lg font-bold text-[#13233A]">
                    {t('howItWorks.androidPathTitle')}
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7] shrink-0">
                  {t('howItWorks.currentBadge')}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">
                {t('howItWorks.androidPathDesc')}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#F1F4F8] border border-[#DCE3EA] text-xs text-[#1F3B64] font-medium">
              {t('howItWorks.androidPathNote')}
            </div>
          </div>

          {/* Path B: Web Upload / Evaluation Path */}
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#DCE3EA]">
                <div className="flex items-center gap-2.5">
                  <UploadCloud className="w-5 h-5 text-[#1F3B64]" />
                  <h3 className="text-lg font-bold text-[#13233A]">
                    {t('howItWorks.webPathTitle')} (<code className="font-mono text-sm">POST /analyze</code>)
                  </h3>
                </div>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7] shrink-0">
                  {t('howItWorks.currentBadge')}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">
                {t('howItWorks.webPathDesc')}
              </p>
            </div>

            <Button variant="primary" size="sm" href="/demo" className="w-full justify-center">
              {t('howItWorks.webPathCta')}
              <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
            </Button>
          </div>

        </section>

        {/* Responsible Assistance Note */}
        <section className="bg-[#F8FAFC] border border-[#DCE3EA] rounded-2xl p-6 flex items-start gap-3.5">
          <Shield className="w-5 h-5 text-[#1F3B64] shrink-0 mt-0.5" />
          <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed">
            <strong className="text-[#13233A]">{t('howItWorks.decisionSupportTitle')}</strong>{' '}
            {t('howItWorks.decisionSupportBody')}
          </p>
        </section>

      </div>
    </Layout>
  );
}
