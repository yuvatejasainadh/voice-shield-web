import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  History,
  ArrowRight,
  Info,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import {
  CallRecord,
  clearDemoFallbackRecords,
  getCallRecords,
  loadDemoFallbackRecords,
} from '../utils/callRecordsStore';

export function Dashboard() {
  const { t } = useTranslation();
  const [records, setRecords] = useState<CallRecord[]>(() => getCallRecords());

  const hasDemoData = records.some((r) => r.isDemoFallback);

  const stats = useMemo(() => {
    const total = records.length;
    const deepfakes = records.filter(
      (r) => r.result.isDeepfake === true || r.result.classification === 'AI_GENERATED'
    ).length;
    const suspicious = records.filter(
      (r) =>
        r.result.classification === 'SUSPICIOUS' ||
        r.result.classification === 'UNCERTAIN' ||
        r.result.riskLevel === 'MEDIUM' ||
        r.result.riskLevel === 'HIGH' ||
        r.result.riskLevel === 'CRITICAL'
    ).length;
    const highAlerts = records.filter(
      (r) =>
        r.result.riskLevel === 'CRITICAL' ||
        r.result.riskLevel === 'HIGH' ||
        r.result.riskLevel === 'MEDIUM' ||
        r.result.isDeepfake === true
    ).length;
    const highRisk = records.filter(
      (r) => r.result.riskLevel === 'CRITICAL' || r.result.riskLevel === 'HIGH'
    ).length;
    const mediumRisk = records.filter((r) => r.result.riskLevel === 'MEDIUM').length;
    const lowRisk = records.filter(
      (r) =>
        r.result.riskLevel === 'LOW' ||
        (r.result.riskLevel === 'UNKNOWN' && r.result.isDeepfake === false)
    ).length;

    return { total, deepfakes, suspicious, highAlerts, highRisk, mediumRisk, lowRisk };
  }, [records]);

  const alertRecords = useMemo(
    () =>
      records
        .filter(
          (r) =>
            r.result.riskLevel === 'CRITICAL' ||
            r.result.riskLevel === 'HIGH' ||
            r.result.riskLevel === 'MEDIUM' ||
            r.result.isDeepfake === true ||
            r.result.classification === 'UNCERTAIN'
        )
        .slice(0, 5),
    [records]
  );

  const recentRecords = useMemo(() => records.slice(0, 5), [records]);

  const handleLoadDemo = () => {
    setRecords(loadDemoFallbackRecords());
  };

  const handleClearDemo = () => {
    setRecords(clearDemoFallbackRecords());
  };

  const getRiskBadge = (rec: CallRecord) => {
    const rl = rec.result.riskLevel;
    if (rl === 'HIGH' || rl === 'CRITICAL') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#FDECEE] text-[#C93B4B] border border-[#F6B8C0]">
          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          <span>{t('common.riskHigh')}</span>
        </span>
      );
    }
    if (rl === 'MEDIUM') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#FFF4E5] text-[#C25E00] border border-[#F7C588]">
          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          <span>{t('common.riskMedium')}</span>
        </span>
      );
    }
    if (rl === 'LOW') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#E8F7F2] text-[#159570] border border-[#B4E8D7]">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          <span>{t('common.riskLow')}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#F1F4F8] text-[#5E6E82] border border-[#DCE3EA]">
        {t('common.riskUnknown')}
      </span>
    );
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#DCE3EA]">
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#13233A] tracking-tight">
              {t('dashboard.title')}
            </h1>
            <p className="text-xs sm:text-sm text-[#5E6E82] mt-1 max-w-2xl leading-relaxed">
              {t('dashboard.subtitle')}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button variant="primary" size="md" href="/demo">
              <Activity className="w-4 h-4 mr-1.5" aria-hidden="true" />
              {t('dashboard.analyzeNewCall')}
            </Button>
            {hasDemoData ? (
              <Button variant="outline" size="md" onClick={handleClearDemo}>
                <Trash2 className="w-4 h-4 mr-1.5" aria-hidden="true" />
                {t('dashboard.clearDemoFallback')}
              </Button>
            ) : (
              <Button variant="outline" size="md" onClick={handleLoadDemo}>
                <Sparkles className="w-4 h-4 mr-1.5" aria-hidden="true" />
                {t('dashboard.loadDemoFallback')}
              </Button>
            )}
          </div>
        </div>

        {/* Honest backend / session data notice */}
        <div className="rounded-2xl border border-[#DCE3EA] bg-white p-4 flex items-start gap-3 text-xs text-[#5E6E82]">
          <Info className="w-4 h-4 text-[#1F3B64] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-0.5">
            <div className="font-bold text-[#13233A] flex flex-wrap items-center gap-2">
              <span>{t('dashboard.demoNoticeTitle')}</span>
              <span className="px-2 py-0.5 rounded bg-[#F1F4F8] border border-[#DCE3EA] text-[10px] font-mono text-[#1F3B64]">
                {hasDemoData ? t('common.demoDataBadge') : t('common.liveDataBadge')}
              </span>
            </div>
            <p className="leading-relaxed">{t('dashboard.demoNoticeBody')}</p>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 shadow-xs">
            <div className="text-xs font-bold text-[#5E6E82] uppercase">
              {t('dashboard.totalAnalyzed')}
            </div>
            <div className="text-3xl font-extrabold text-[#13233A] mt-2">{stats.total}</div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 shadow-xs">
            <div className="text-xs font-bold text-[#C25E00] uppercase">
              {t('dashboard.suspiciousCalls')}
            </div>
            <div className="text-3xl font-extrabold text-[#C25E00] mt-2">{stats.suspicious}</div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 shadow-xs">
            <div className="text-xs font-bold text-[#C93B4B] uppercase">
              {t('dashboard.deepfakeDetections')}
            </div>
            <div className="text-3xl font-extrabold text-[#C93B4B] mt-2">{stats.deepfakes}</div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 shadow-xs">
            <div className="text-xs font-bold text-[#1F3B64] uppercase">
              {t('dashboard.activeAlerts')}
            </div>
            <div className="text-3xl font-extrabold text-[#1F3B64] mt-2">{stats.highAlerts}</div>
          </div>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Recent Alerts */}
          <div className="lg:col-span-6 bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-bold text-[#13233A] flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-[#C93B4B]" aria-hidden="true" />
                <span>{t('dashboard.recentAlerts')}</span>
              </h2>
              <Link
                to="/history"
                className="text-xs font-bold text-[#1F3B64] hover:underline inline-flex items-center gap-1"
              >
                <span>{t('dashboard.viewAllHistory')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            {alertRecords.length === 0 ? (
              <p className="text-xs sm:text-sm text-[#5E6E82] py-6 text-center bg-[#F7F9FC] rounded-xl border border-[#DCE3EA] px-4">
                {t('dashboard.noAlertsYet')}
              </p>
            ) : (
              <div className="space-y-3">
                {alertRecords.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-3.5 rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        {getRiskBadge(rec)}
                        {rec.isDemoFallback && (
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#E2E8F0] text-[#13233A]">
                            DEMO
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold text-[#13233A] truncate">
                        {rec.filename}
                      </div>
                      <div className="text-[11px] text-[#5E6E82]">
                        {new Date(rec.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <Link
                      to={`/reports/${encodeURIComponent(rec.id)}`}
                      className="inline-flex items-center justify-center px-3 py-2 rounded-lg bg-white border border-[#DCE3EA] hover:border-[#1F3B64] text-xs font-bold text-[#1F3B64] shrink-0"
                    >
                      {t('common.openReport')}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Activity & Risk Overview */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
              <h2 className="text-base font-bold text-[#13233A]">
                {t('dashboard.riskOverview')}
              </h2>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl bg-[#FDECEE] border border-[#F6B8C0]">
                  <div className="text-lg font-extrabold text-[#C93B4B]">{stats.highRisk}</div>
                  <div className="text-[11px] font-bold text-[#7D1D28] mt-0.5">
                    {t('common.riskHigh')}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#FFF4E5] border border-[#F7C588]">
                  <div className="text-lg font-extrabold text-[#C25E00]">{stats.mediumRisk}</div>
                  <div className="text-[11px] font-bold text-[#7A3B00] mt-0.5">
                    {t('common.riskMedium')}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#E8F7F2] border border-[#B4E8D7]">
                  <div className="text-lg font-extrabold text-[#159570]">{stats.lowRisk}</div>
                  <div className="text-[11px] font-bold text-[#0E5E46] mt-0.5">
                    {t('common.riskLow')}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-[#13233A] flex items-center gap-2">
                  <History className="w-4 h-4 text-[#1F3B64]" aria-hidden="true" />
                  <span>{t('dashboard.recentActivity')}</span>
                </h2>
              </div>

              {recentRecords.length === 0 ? (
                <div className="text-center py-6 bg-[#F7F9FC] rounded-xl border border-[#DCE3EA] px-4 space-y-3">
                  <p className="text-xs sm:text-sm text-[#5E6E82]">{t('dashboard.noActivityYet')}</p>
                  <Button variant="primary" size="sm" href="/demo">
                    {t('dashboard.openLiveDemo')}
                  </Button>
                </div>
              ) : (
                <div className="divide-y divide-[#DCE3EA]">
                  {recentRecords.map((rec) => (
                    <div
                      key={rec.id}
                      className="py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-[#13233A] truncate">{rec.filename}</div>
                        <div className="text-[11px] text-[#5E6E82]">
                          {new Date(rec.createdAt).toLocaleString()}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {getRiskBadge(rec)}
                        <Link
                          to={`/reports/${encodeURIComponent(rec.id)}`}
                          className="font-bold text-[#1F3B64] hover:underline"
                        >
                          {t('common.openReport')}
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
