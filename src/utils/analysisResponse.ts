export interface RawSegmentResult {
  segment_id?: number;
  start_seconds?: number | null;
  end_seconds?: number | null;
  duration_seconds?: number | null;
  classification?: string;
  confidence?: number | null;
  ai_probability?: number | null;
  risk_score?: number | null;
}

export interface RawVoiceAnalysis {
  analysis_id?: string;
  status?: string;
  classification?: string;
  risk_score?: number | null;
  risk_level?: string | null;
  confidence?: number | null;
  ai_probability?: number | null;
  duration_seconds?: number | null;
  segments_analyzed?: number | null;
  detector?: string;
  model_version?: string;
  recommendation?: string;
  segments?: RawSegmentResult[];
  raw_provider_metadata?: Record<string, any>;
}

export interface RawTranscriptFraud {
  transcript?: string | null;
  language?: string | null;
  fraud_risk_score?: number | null;
  fraud_classification?: string | null;
  risk_indicators?: string[];
  summary?: string | null;
}

export interface NormalizedSegment {
  segmentId: number;
  startSeconds: number | null;
  endSeconds: number | null;
  durationSeconds: number | null;
  classification: string;
  confidencePercent: number | null;
  aiProbabilityPercent: number | null;
  riskScorePercent: number | null;
  isDeepfake: boolean | null;
  isPartial: boolean;
}

export interface NormalizedAnalysisResult {
  analysisId: string;
  status: string;
  rawLabel: string;
  isDeepfake: boolean | null;
  classification: 'AI_GENERATED' | 'HUMAN' | 'SUSPICIOUS' | 'UNCERTAIN' | 'UNKNOWN';
  displayClassification: string;
  riskLevel: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'UNKNOWN';
  riskScorePercent: number | null;
  confidencePercent: number | null;
  aiProbabilityPercent: number | null;
  humanProbabilityPercent: number | null;
  durationSeconds: number | null;
  durationSource: 'api' | 'browser' | null;
  segmentsAnalyzed: number | null;
  windowsProcessed: number | null;
  failedWindows: number | null;
  detectorName: string;
  modelVersion: string;
  recommendation: string | null;
  summary: string | null;
  segments: NormalizedSegment[];
  transcript: string | null;
  transcriptLanguage: string | null;
  fraudRiskScorePercent: number | null;
  fraudClassification: string | null;
  fraudIndicators: string[];
  fraudSummary: string | null;
  rawResponse: any;
}

export function normalizePercentage(val: number | null | undefined): number | null {
  if (val === null || val === undefined || Number.isNaN(Number(val))) return null;
  const num = Number(val);
  if (num <= 1 && num >= 0) {
    return Math.round(num * 1000) / 10;
  }
  return Math.min(100, Math.max(0, Math.round(num * 10) / 10));
}

export function formatTimeSeconds(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined || Number.isNaN(Number(seconds))) return '—';
  const s = Math.max(0, Number(seconds));
  const mins = Math.floor(s / 60);
  const secs = (s % 60).toFixed(1);
  return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
}

export function formatDurationMmSs(seconds: number | null | undefined): string {
  if (seconds === null || seconds === undefined) return '—';
  const num = Number(seconds);
  if (!Number.isFinite(num) || num <= 0) return '—';
  const totalWholeSeconds = Math.round(num);
  const mins = Math.floor(totalWholeSeconds / 60);
  const secs = totalWholeSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatDetectorName(rawDetector?: string | null): string {
  if (!rawDetector || rawDetector.trim() === '') return 'Aurigin.AI';
  const lower = rawDetector.toLowerCase().trim();
  if (lower.includes('aurigin')) {
    return 'Aurigin.AI';
  }
  if (lower.includes('aasist')) {
    return 'AASIST-L';
  }
  return rawDetector;
}

export function normalizeAnalysisResponse(raw: any): NormalizedAnalysisResult {
  const detectResult = raw?.result && typeof raw.result === 'object' ? raw.result : null;
  const finalVerdict =
    detectResult?.final_verdict && typeof detectResult.final_verdict === 'object'
      ? detectResult.final_verdict
      : null;
  const audioAnalysis =
    detectResult?.audio_analysis && typeof detectResult.audio_analysis === 'object'
      ? detectResult.audio_analysis
      : null;
  const va: RawVoiceAnalysis = raw?.voice_analysis || raw || {};
  const tf: RawTranscriptFraud = raw?.transcript_fraud || {};

  const rawClass = String(
    finalVerdict?.label ||
      detectResult?.label ||
      va.classification ||
      raw?.classification ||
      raw?.prediction ||
      'UNKNOWN'
  )
    .toUpperCase()
    .trim();

  let classification: NormalizedAnalysisResult['classification'] = 'UNKNOWN';
  let displayClassification = 'Unknown';

  if (
    rawClass.includes('AI') ||
    rawClass.includes('SYNTHETIC') ||
    rawClass.includes('SPOOF') ||
    rawClass.includes('DEEPFAKE') ||
    rawClass === 'FAKE'
  ) {
    classification = 'AI_GENERATED';
    displayClassification = 'FAKE — Synthetic / Deepfake Voice';
  } else if (
    rawClass.includes('HUMAN') ||
    rawClass.includes('BONAFIDE') ||
    rawClass.includes('AUTHENTIC') ||
    rawClass.includes('REAL') ||
    rawClass === 'GENUINE'
  ) {
    classification = 'HUMAN';
    displayClassification = 'GENUINE — Authentic Human Voice';
  } else if (rawClass.includes('SUSPICIOUS') || rawClass.includes('HIGH_RISK')) {
    classification = 'SUSPICIOUS';
    displayClassification = 'Suspicious Voice Signal';
  } else if (rawClass.includes('UNCERTAIN') || rawClass.includes('INCONCLUSIVE')) {
    classification = 'UNCERTAIN';
    displayClassification = 'INCONCLUSIVE';
  }

  const isDeepfakeRaw = finalVerdict?.is_deepfake ?? detectResult?.is_deepfake ?? null;
  const isDeepfake = typeof isDeepfakeRaw === 'boolean' ? isDeepfakeRaw : null;

  const aiProb = normalizePercentage(
    va.ai_probability ?? raw?.ai_probability ?? raw?.spoof_probability ?? null
  );
  const conf = normalizePercentage(
    finalVerdict?.confidence ?? detectResult?.confidence ?? va.confidence ?? raw?.confidence ?? null
  );
  const riskScore = normalizePercentage(
    va.risk_score ?? raw?.risk_score ?? va.ai_probability ?? null
  );

  const rawRiskLevel = String(
    finalVerdict?.risk_level ?? detectResult?.risk_level ?? va.risk_level ?? raw?.risk_level ?? ''
  )
    .toUpperCase()
    .trim();
  let riskLevel: NormalizedAnalysisResult['riskLevel'] = 'UNKNOWN';
  if (rawRiskLevel === 'CRITICAL') riskLevel = 'CRITICAL';
  else if (rawRiskLevel === 'HIGH') riskLevel = 'HIGH';
  else if (rawRiskLevel === 'MEDIUM' || rawRiskLevel === 'MODERATE') riskLevel = 'MEDIUM';
  else if (rawRiskLevel === 'LOW') riskLevel = 'LOW';
  else if (riskScore !== null) {
    if (riskScore >= 80) riskLevel = 'CRITICAL';
    else if (riskScore >= 60) riskLevel = 'HIGH';
    else if (riskScore >= 35) riskLevel = 'MEDIUM';
    else riskLevel = 'LOW';
  }

  const rawSegments: any[] = Array.isArray(detectResult?.segments)
    ? detectResult.segments
    : Array.isArray(va.segments)
    ? va.segments
    : Array.isArray(raw?.segments)
    ? raw.segments
    : [];

  const segments: NormalizedSegment[] = rawSegments.map((seg, idx) => {
    const startVal = seg.start ?? seg.start_seconds ?? null;
    const endVal = seg.end ?? seg.end_seconds ?? null;
    const durVal =
      seg.valid_duration ??
      seg.duration_seconds ??
      seg.duration ??
      (startVal !== null && endVal !== null ? Math.max(0, Number(endVal) - Number(startVal)) : null);
    const segLabel = String(
      seg.label || seg.result || seg.classification || 'EVALUATED'
    ).toUpperCase();

    return {
      segmentId: seg.segment_id ?? (typeof seg.window_index === 'number' ? seg.window_index + 1 : idx + 1),
      startSeconds: startVal !== null ? Number(startVal) : null,
      endSeconds: endVal !== null ? Number(endVal) : null,
      durationSeconds: durVal !== null ? Number(durVal) : null,
      classification: segLabel,
      confidencePercent: normalizePercentage(seg.confidence),
      aiProbabilityPercent: normalizePercentage(seg.ai_probability),
      riskScorePercent: normalizePercentage(seg.risk_score),
      isDeepfake: typeof seg.is_deepfake === 'boolean' ? seg.is_deepfake : null,
      isPartial: Boolean(seg.is_partial),
    };
  });

  const windowsProcessed =
    typeof detectResult?.windows_processed === 'number'
      ? detectResult.windows_processed
      : typeof va.segments_analyzed === 'number'
      ? va.segments_analyzed
      : segments.length > 0
      ? segments.length
      : null;

  const failedWindows =
    typeof detectResult?.failed_windows === 'number' ? detectResult.failed_windows : null;

  const totalSegments =
    windowsProcessed !== null && failedWindows !== null
      ? windowsProcessed + failedWindows
      : segments.length > 0
      ? segments.length
      : windowsProcessed;

  const rawDuration =
    audioAnalysis?.total_duration_seconds ??
    audioAnalysis?.duration_seconds ??
    audioAnalysis?.total_duration ??
    audioAnalysis?.duration ??
    detectResult?.total_duration_seconds ??
    detectResult?.duration_seconds ??
    va.duration_seconds ??
    raw?.total_duration_seconds ??
    raw?.duration_seconds ??
    null;

  const parsedDuration =
    rawDuration !== null && rawDuration !== undefined ? Number(rawDuration) : NaN;
  const durationSeconds =
    Number.isFinite(parsedDuration) && parsedDuration > 0 ? parsedDuration : null;
  const durationSource: 'api' | 'browser' | null = durationSeconds !== null ? 'api' : null;

  const detectorRaw =
    va.detector ||
    raw?.detector ||
    raw?.provider_status?.voice_analysis_provider ||
    (raw?.task === 'deepfake_detection' ? 'PellaV2' : 'Aurigin.AI');

  const summary =
    typeof detectResult?.summary === 'string' && detectResult.summary.trim()
      ? detectResult.summary.trim()
      : null;

  const recommendation =
    typeof va.recommendation === 'string' && va.recommendation.trim()
      ? va.recommendation.trim()
      : typeof raw?.recommendation === 'string' && raw.recommendation.trim()
      ? raw.recommendation.trim()
      : null;

  return {
    analysisId: String(va.analysis_id || raw?.analysis_id || raw?.request_id || `vs-${Date.now()}`),
    status: String(va.status || raw?.status || (raw?.success ? 'completed' : 'unknown')),
    rawLabel: rawClass,
    isDeepfake,
    classification,
    displayClassification,
    riskLevel,
    riskScorePercent: riskScore,
    confidencePercent: conf,
    aiProbabilityPercent: aiProb,
    humanProbabilityPercent: aiProb !== null ? Math.round((100 - aiProb) * 10) / 10 : null,
    durationSeconds,
    durationSource,
    segmentsAnalyzed: totalSegments,
    windowsProcessed,
    failedWindows,
    detectorName: formatDetectorName(detectorRaw),
    modelVersion: String(va.model_version || raw?.model_version || '1.0'),
    recommendation,
    summary,
    segments,
    transcript: tf.transcript ?? raw?.transcript ?? null,
    transcriptLanguage: tf.language ?? raw?.language ?? null,
    fraudRiskScorePercent: normalizePercentage(tf.fraud_risk_score),
    fraudClassification: tf.fraud_classification ?? null,
    fraudIndicators: Array.isArray(tf.risk_indicators) ? tf.risk_indicators : [],
    fraudSummary: tf.summary ?? null,
    rawResponse: raw,
  };
}
