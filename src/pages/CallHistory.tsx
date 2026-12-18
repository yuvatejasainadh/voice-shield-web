import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search, AlertTriangle, CheckCircle2, FileAudio } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { CallRecord, getCallRecords } from '../utils/callRecordsStore';

export function CallHistory() {
  const { t } = useTranslation();
  const [records] = useState<CallRecord[]>(() => getCallRecords());
  const [search, setSearch] = useState('');
  const [verdictFilter, setVerdictFilter] = useState('ALL');
  const [riskFilter, setRiskFilter] = useState('ALL');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return records.filter((rec) => {
      if (verdictFilter !== 'ALL') {
        const label = rec.result.rawLabel.toUpperCase();
        if (verdictFilter === 'FAKE' && !label.includes('FAKE') && !rec.result.isDeepfake) {
          return false;
        }
        if (verdictFilter === 'GENUINE' && label !== 'GENUINE' && rec.result.isDeepfake !== false) {
          return false;
        }
        if (verdictFilter === 'INCONCLUSIVE' && !label.includes('INCONCLUSIVE')) {
          return false;
        }
      }
      if (riskFilter !== 'ALL' && rec.result.riskLevel !== riskFilter) {
        return false;
      }
      if (q) {
        const haystack = [
          rec.filename,
          rec.result.rawLabel,
          rec.result.displayClassification,
          rec.result.summary || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [records, riskFilter, search, verdictFilter]);

  const renderRiskBadge = (riskLevel: CallRecord['result']['riskLevel']) => {
    if (riskLevel === 'HIGH' || riskLevel === 'CRITICAL') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#FDECEE] text-[#C93B4B] border border-[#F6B8C0]">
          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          <span>{t('common.riskHigh')}</span>
        </span>
      );
    }
    if (riskLevel === 'MEDIUM') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-[#FFF4E5] text-[#C25E00] border border-[#F7C588]">
          <AlertTriangle className="w-3 h-3" aria-hidden="true" />
          <span>{t('common.riskMedium')}</span>
        </span>
      );
    }
    if (riskLevel === 'LOW') {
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
        <div className="pb-6 border-b border-[#DCE3EA]">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#13233A] tracking-tight">
            {t('history.title')}
          </h1>
          <p className="text-xs sm:text-sm text-[#5E6E82] mt-1">{t('history.subtitle')}</p>
        </div>

        {/* Search & Filters */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 shadow-xs">
          <div className="relative flex items-center sm:col-span-1">
            <Search className="w-4 h-4 text-[#7A8798] absolute left-3" aria-hidden="true" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('history.searchPlaceholder')}
              aria-label={t('history.searchPlaceholder')}
              className="w-full rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] pl-9 pr-3 py-2.5 text-xs text-[#13233A] focus:outline-none focus:border-[#1F3B64]"
            />
          </div>

          <select
            value={verdictFilter}
            onChange={(e) => setVerdictFilter(e.target.value)}
            aria-label={t('history.filterVerdict')}
            className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-3 py-2.5 text-xs text-[#13233A] focus:outline-none focus:border-[#1F3B64]"
          >
            <option value="ALL">{t('history.filterVerdict')}</option>
            <option value="FAKE">{t('common.verdictFake')}</option>
            <option value="GENUINE">{t('common.verdictGenuine')}</option>
            <option value="INCONCLUSIVE">{t('common.verdictInconclusive')}</option>
          </select>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            aria-label={t('history.filterRisk')}
            className="rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] px-3 py-2.5 text-xs text-[#13233A] focus:outline-none focus:border-[#1F3B64]"
          >
            <option value="ALL">{t('history.filterRisk')}</option>
            <option value="HIGH">{t('common.riskHigh')}</option>
            <option value="MEDIUM">{t('common.riskMedium')}</option>
            <option value="LOW">{t('common.riskLow')}</option>
            <option value="UNKNOWN">{t('common.riskUnknown')}</option>
          </select>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-8 text-center space-y-2">
            <FileAudio className="w-10 h-10 text-[#94A3B8] mx-auto" aria-hidden="true" />
            <h2 className="text-base font-bold text-[#13233A]">{t('history.emptyTitle')}</h2>
            <p className="text-xs sm:text-sm text-[#5E6E82]">{t('history.emptyDesc')}</p>
          </div>
        ) : (
          <>
            {/* Mobile Card Layout (360px friendly, zero horizontal scroll) */}
            <div className="md:hidden space-y-3">
              {filtered.map((rec) => (
                <div
                  key={rec.id}
                  className="bg-white border border-[#DCE3EA] rounded-2xl p-4 space-y-2.5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-bold text-[#13233A] break-all">
                        {rec.filename}
                      </div>
                      <div className="text-[11px] text-[#5E6E82]">
                        {new Date(rec.createdAt).toLocaleString()}
                      </div>
                    </div>
                    {rec.isDemoFallback && (
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#E2E8F0] text-[#13233A] shrink-0">
                        DEMO
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold text-[#1F3B64]">
                      {rec.result.rawLabel}
                    </span>
                    {renderRiskBadge(rec.result.riskLevel)}
                    {rec.result.confidencePercent !== null && (
                      <span className="text-xs font-mono text-[#5E6E82]">
                        {rec.result.confidencePercent}%
                      </span>
                    )}
                  </div>
                  <Link
                    to={`/reports/${encodeURIComponent(rec.id)}`}
                    className="inline-flex items-center justify-center w-full py-2.5 rounded-xl bg-[#1F3B64] text-white text-xs font-bold"
                  >
                    {t('common.openReport')}
                  </Link>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-white border border-[#DCE3EA] rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#F7F9FC] border-b border-[#DCE3EA] text-[11px] font-bold text-[#5E6E82] uppercase">
                    <th className="py-3.5 px-4">{t('history.dateCol')}</th>
                    <th className="py-3.5 px-4">{t('history.fileCol')}</th>
                    <th className="py-3.5 px-4">{t('history.verdictCol')}</th>
                    <th className="py-3.5 px-4">{t('history.riskCol')}</th>
                    <th className="py-3.5 px-4">{t('history.confidenceCol')}</th>
                    <th className="py-3.5 px-4 text-right">{t('history.actionCol')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE3EA] text-xs">
                  {filtered.map((rec) => (
                    <tr key={rec.id} className="hover:bg-[#F7F9FC]">
                      <td className="py-3.5 px-4 text-[#5E6E82] whitespace-nowrap">
                        {new Date(rec.createdAt).toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#13233A]">
                        <span>{rec.filename}</span>
                        {rec.isDemoFallback && (
                          <span className="ml-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#E2E8F0] text-[#13233A]">
                            DEMO
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-extrabold text-[#1F3B64]">
                        {rec.result.rawLabel}
                      </td>
                      <td className="py-3.5 px-4">{renderRiskBadge(rec.result.riskLevel)}</td>
                      <td className="py-3.5 px-4 font-mono text-[#13233A]">
                        {rec.result.confidencePercent !== null
                          ? `${rec.result.confidencePercent}%`
                          : '—'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <Link
                          to={`/reports/${encodeURIComponent(rec.id)}`}
                          className="inline-flex items-center px-3 py-1.5 rounded-lg bg-[#1F3B64] hover:bg-[#13233A] text-white font-bold"
                        >
                          {t('common.openReport')}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
