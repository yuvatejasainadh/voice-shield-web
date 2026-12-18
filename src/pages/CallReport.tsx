import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowLeft, FileText, AlertTriangle, Layers, Shield } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { AccessibleAlertBanner } from '../components/alerts/AccessibleAlertBanner';
import { FamilyAlertCard } from '../components/alerts/FamilyAlertCard';
import { getCallRecordById } from '../utils/callRecordsStore';
import { formatDurationMmSs, formatTimeSeconds } from '../utils/analysisResponse';

export function CallReport() {
  const { id } = useParams<{ id: string }>();
  const { t } = useTranslation();
  const record = id ? getCallRecordById(decodeURIComponent(id)) : undefined;

  if (!record) {
    return (
      <Layout>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 w-full text-center space-y-4">
          <h1 className="text-2xl font-extrabold text-[#13233A]">
            {t('report.notFoundTitle')}
          </h1>
          <p className="text-sm text-[#5E6E82]">{t('report.notFoundDesc')}</p>
          <Link
            to="/history"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1F3B64] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>{t('common.backToHistory')}</span>
          </Link>
        </div>
      </Layout>
    );
  }

  const { result } = record;

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DCE3EA]">
          <div className="min-w-0">
            <Link
              to="/history"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F3B64] hover:underline mb-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t('common.backToHistory')}</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#13233A] tracking-tight break-all">
              {t('report.title')}: {record.filename}
            </h1>
            <p className="text-xs text-[#5E6E82] mt-1">
              {new Date(record.createdAt).toLocaleString()}
              {record.isDemoFallback && (
                <span className="ml-2 px-2 py-0.5 rounded bg-[#E2E8F0] text-[#13233A] font-mono text-[10px] font-bold">
                  {t('common.demoDataBadge')}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Accessible Alert Banner */}
        <AccessibleAlertBanner result={result} detectedAt={record.createdAt} />

        {/* Key Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-4">
            <div className="text-[10px] font-bold text-[#7A8798] uppercase">
              {t('report.verdictLabel')}
            </div>
            <div className="text-sm font-extrabold text-[#13233A] mt-1">{result.rawLabel}</div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-4">
            <div className="text-[10px] font-bold text-[#7A8798] uppercase">
              {t('report.riskLabel')}
            </div>
            <div className="text-sm font-extrabold text-[#13233A] mt-1">
              {result.riskLevel === 'UNKNOWN' ? t('common.notReturned') : result.riskLevel}
            </div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-4">
            <div className="text-[10px] font-bold text-[#7A8798] uppercase">
              {t('report.confidenceLabel')}
            </div>
            <div className="text-lg font-extrabold text-[#13233A] mt-1">
              {result.confidencePercent !== null ? `${result.confidencePercent}%` : '—'}
            </div>
          </div>
          <div className="bg-white border border-[#DCE3EA] rounded-2xl p-4">
            <div className="text-[10px] font-bold text-[#7A8798] uppercase">
              {t('report.durationLabel')}
            </div>
            <div className="text-lg font-extrabold text-[#13233A] mt-1">
              {formatDurationMmSs(result.durationSeconds)}
            </div>
          </div>
        </div>

        {/* Analysis Summary */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 space-y-2">
          <h2 className="text-sm font-bold text-[#13233A] flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#1F3B64]" aria-hidden="true" />
            <span>{t('report.summaryTitle')}</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed">
            {result.summary || result.recommendation || t('report.noSummary')}
          </p>
        </div>

        {/* Original API Transcript (NEVER auto-translated) */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[#13233A] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#1F3B64]" aria-hidden="true" />
              <span>{t('report.transcriptTitle')}</span>
            </h2>
            <span className="text-[11px] text-[#5E6E82]">{t('report.transcriptNote')}</span>
          </div>
          <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA] text-xs sm:text-sm text-[#13233A] leading-relaxed">
            {result.transcript || t('report.noTranscript')}
          </div>
        </div>

        {/* Suspicious Conversation Indicators */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 space-y-2.5">
          <h2 className="text-sm font-bold text-[#13233A] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-[#C25E00]" aria-hidden="true" />
            <span>{t('report.indicatorsTitle')}</span>
          </h2>
          {result.fraudIndicators.length === 0 ? (
            <p className="text-xs text-[#5E6E82]">{t('report.noIndicators')}</p>
          ) : (
            <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#13233A]">
              {result.fraudIndicators.map((ind, idx) => (
                <li key={idx}>{ind}</li>
              ))}
            </ul>
          )}
        </div>

        {/* Timestamped Segments */}
        <div className="bg-white border border-[#DCE3EA] rounded-2xl p-5 space-y-3">
          <h2 className="text-sm font-bold text-[#13233A] flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#1F3B64]" aria-hidden="true" />
            <span>{t('report.segmentsTitle')}</span>
          </h2>
          {result.segments.length === 0 ? (
            <p className="text-xs text-[#5E6E82]">{t('report.noSegments')}</p>
          ) : (
            <div className="space-y-2">
              {result.segments.map((seg) => (
                <div
                  key={seg.segmentId}
                  className="p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA] flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div className="font-mono font-bold text-[#13233A]">
                    #{seg.segmentId} ({formatTimeSeconds(seg.startSeconds)} –{' '}
                    {formatTimeSeconds(seg.endSeconds)})
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-[#1F3B64]">{seg.classification}</span>
                    {seg.confidencePercent !== null && (
                      <span className="font-mono text-[#5E6E82]">{seg.confidencePercent}%</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Family Alert Card */}
        <FamilyAlertCard result={result} detectedAt={record.createdAt} />
      </div>
    </Layout>
  );
}
