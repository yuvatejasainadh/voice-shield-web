import React from 'react';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { VoiceShieldLogo } from '../components/brand/VoiceShieldLogo';
import { PROJECT_CONFIG } from '../config/project';
import {
  Smartphone,
  FileAudio,
  Shield,
  Activity,
  Layers,
  AlertTriangle,
  UserCheck,
  EyeOff,
  ArrowRight,
  PhoneCall,
} from 'lucide-react';

export function Product() {
  const { t } = useTranslation();

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 w-full">
        
        {/* Header */}
        <div className="mb-12 pb-8 border-b border-[#DCE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <VoiceShieldLogo className="h-12 w-12 shrink-0 mt-1" />
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#E8F7F2] border border-[#B4E8D7] text-[#159570] text-[11px] font-bold uppercase tracking-wider mb-2">
                {PROJECT_CONFIG.PUBLIC_NAME}
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#13233A] tracking-tight">
                {t('product.title')}
              </h1>
              <p className="text-sm sm:text-base text-[#5E6E82] mt-2 max-w-2xl leading-relaxed">
                {t('product.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <Button variant="primary" size="md" href="/contact">
              {t('product.requestDemoBtn')}
            </Button>
            <Button variant="outline" size="md" href="/demo">
              <Activity className="w-4 h-4 mr-2 text-[#1F3B64]" />
              {t('product.tryWebDemoBtn')}
            </Button>
          </div>
        </div>

        {/* Six Structured Product Pillars */}
        <section className="mb-14">
          <div className="mb-8">
            <div className="text-xs font-bold text-[#7A8798] uppercase tracking-wider mb-1">
              {t('product.pillarsEyebrow')}
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#13233A] tracking-tight">
              {t('product.pillarsHeading')}
            </h2>
            <p className="text-sm text-[#5E6E82] mt-1 max-w-3xl">
              {t('product.pillarsSubtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ProductPillarCard
              pillar="DETECT"
              title={t('product.pillars.detectTitle')}
              status={t('home.badgeCurrent')}
              statusColor="now"
              icon={<Activity className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.detectPurpose')}
              currentImplementation={t('product.pillars.detectImpl')}
              roadmapNote={t('product.pillars.detectRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />

            <ProductPillarCard
              pillar="ANALYZE"
              title={t('product.pillars.analyzeTitle')}
              status={t('home.badgeCurrent')}
              statusColor="now"
              icon={<PhoneCall className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.analyzePurpose')}
              currentImplementation={t('product.pillars.analyzeImpl')}
              roadmapNote={t('product.pillars.analyzeRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />

            <ProductPillarCard
              pillar="ASSESS"
              title={t('product.pillars.assessTitle')}
              status={t('home.badgeCurrent')}
              statusColor="now"
              icon={<Layers className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.assessPurpose')}
              currentImplementation={t('product.pillars.assessImpl')}
              roadmapNote={t('product.pillars.assessRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />

            <ProductPillarCard
              pillar="PREVENT"
              title={t('product.pillars.preventTitle')}
              status={t('home.badgeCurrent')}
              statusColor="now"
              icon={<Shield className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.preventPurpose')}
              currentImplementation={t('product.pillars.preventImpl')}
              roadmapNote={t('product.pillars.preventRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />

            <ProductPillarCard
              pillar="VERIFY"
              title={t('product.pillars.verifyTitle')}
              status={t('home.badgeInDev')}
              statusColor="dev"
              icon={<UserCheck className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.verifyPurpose')}
              currentImplementation={t('product.pillars.verifyImpl')}
              roadmapNote={t('product.pillars.verifyRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />

            <ProductPillarCard
              pillar="RESPOND"
              title={t('product.pillars.respondTitle')}
              status={t('home.badgeInDev')}
              statusColor="dev"
              icon={<AlertTriangle className="w-5 h-5 text-[#1F3B64]" />}
              purpose={t('product.pillars.respondPurpose')}
              currentImplementation={t('product.pillars.respondImpl')}
              roadmapNote={t('product.pillars.respondRoadmap')}
              currentStatusLabel={t('product.currentStatusLabel')}
              roadmapLabel={t('product.roadmapLabel')}
            />
          </div>
        </section>

        {/* Core Platform Interfaces */}
        <section className="mb-14">
          <h2 className="text-xs font-bold text-[#7A8798] uppercase tracking-wider mb-4">
            {t('product.surfacesHeading')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#F1F4F8] text-[#1F3B64]">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7]">
                    {t('home.badgeCurrent')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#13233A] mb-2">
                  {t('product.surfaceAndroidTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">
                  {t('product.surfaceAndroidDesc')}
                </p>
              </div>
              <Button variant="outline" size="sm" href="/download" className="w-full justify-center">
                {t('product.surfaceAndroidBtn')}
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>

            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#F1F4F8] text-[#1F3B64]">
                    <FileAudio className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7]">
                    {t('home.badgeCurrent')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#13233A] mb-2">
                  {t('product.surfaceWebTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">
                  {t('product.surfaceWebDescPrefix')}{' '}
                  <code className="font-mono text-[#1F3B64]">POST /analyze</code>{' '}
                  {t('product.surfaceWebDescSuffix')}
                </p>
              </div>
              <Button variant="primary" size="sm" href="/demo" className="w-full justify-center">
                {t('product.surfaceWebBtn')}
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>

            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2.5 rounded-xl bg-[#F1F4F8] text-[#1F3B64]">
                    <EyeOff className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7]">
                    {t('home.badgeByDesign')}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#13233A] mb-2">
                  {t('product.surfacePrivacyTitle')}
                </h3>
                <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">
                  {t('product.surfacePrivacyDesc')}
                </p>
              </div>
              <Button variant="outline" size="sm" href="/security" className="w-full justify-center">
                {t('product.surfacePrivacyBtn')}
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Responsible Product Positioning Notice */}
        <section className="bg-[#FEFAF4] border border-[#F0D09B] rounded-2xl p-6 sm:p-8">
          <div className="flex items-center gap-2.5 mb-2">
            <Shield className="w-5 h-5 text-[#C78316]" />
            <h2 className="text-base font-bold text-[#13233A]">
              {t('product.statementTitle')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed">
            {t('product.statementBody')}
          </p>
        </section>

      </div>
    </Layout>
  );
}

function ProductPillarCard({
  pillar,
  title,
  status,
  statusColor,
  icon,
  purpose,
  currentImplementation,
  roadmapNote,
  currentStatusLabel,
  roadmapLabel,
}: {
  pillar: string;
  title: string;
  status: string;
  statusColor: 'now' | 'dev' | 'future';
  icon: React.ReactNode;
  purpose: string;
  currentImplementation: string;
  roadmapNote: string;
  currentStatusLabel: string;
  roadmapLabel: string;
}) {
  const badgeMap = {
    now: 'bg-[#E8F7F2] text-[#159570] border-[#B4E8D7]',
    dev: 'bg-[#FDF5E6] text-[#C78316] border-[#F0D09B]',
    future: 'bg-[#F1F4F8] text-[#5E6E82] border-[#DCE3EA]',
  };

  return (
    <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-2xs flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-[#DCE3EA]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#F1F4F8]">{icon}</div>
            <span className="text-xs font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-[#1F3B64] text-white">
              {pillar}
            </span>
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded border ${badgeMap[statusColor]}`}>
            {status}
          </span>
        </div>

        <h3 className="text-base font-bold text-[#13233A] mb-2">{title}</h3>
        <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed mb-4">{purpose}</p>

        <div className="space-y-2.5 text-xs bg-[#F7F9FC] border border-[#DCE3EA] rounded-xl p-3.5">
          <div>
            <span className="font-bold text-[#13233A]">{currentStatusLabel}</span>
            <span className="text-[#5E6E82]">{currentImplementation}</span>
          </div>
          <div>
            <span className="font-bold text-[#1F3B64]">{roadmapLabel}</span>
            <span className="text-[#5E6E82]">{roadmapNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
