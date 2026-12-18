import type { NormalizedAnalysisResult } from './analysisResponse';

export interface CallRecord {
  id: string;
  createdAt: string;
  filename: string;
  isDemoFallback: boolean;
  result: NormalizedAnalysisResult;
}

const CALL_RECORDS_KEY = 'vs_call_records';
const MAX_STORED_RECORDS = 50;

export function getCallRecords(): CallRecord[] {
  try {
    const raw = localStorage.getItem(CALL_RECORDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getCallRecordById(id: string): CallRecord | undefined {
  return getCallRecords().find((rec) => rec.id === id);
}

export function saveCallRecord(filename: string, result: NormalizedAnalysisResult): CallRecord {
  const existing = getCallRecords();
  // Strip rawResponse if large, keep metadata and normalized fields only (no audio bytes/secrets)
  const sanitizedResult: NormalizedAnalysisResult = {
    ...result,
    rawResponse: undefined,
  };
  const record: CallRecord = {
    id: result.analysisId || `vs-${Date.now()}`,
    createdAt: new Date().toISOString(),
    filename,
    isDemoFallback: false,
    result: sanitizedResult,
  };
  const updated = [record, ...existing.filter((r) => r.id !== record.id)].slice(
    0,
    MAX_STORED_RECORDS
  );
  try {
    localStorage.setItem(CALL_RECORDS_KEY, JSON.stringify(updated));
  } catch {
    // ignore quota errors
  }
  return record;
}

export function loadDemoFallbackRecords(): CallRecord[] {
  const existing = getCallRecords().filter((r) => !r.isDemoFallback);
  const now = Date.now();

  const demoSamples: CallRecord[] = [
    {
      id: 'demo-sample-1',
      createdAt: new Date(now - 1000 * 60 * 14).toISOString(),
      filename: 'demo_bank_otp_scam.wav',
      isDemoFallback: true,
      result: {
        analysisId: 'demo-sample-1',
        status: 'completed',
        rawLabel: 'FAKE',
        isDeepfake: true,
        classification: 'AI_GENERATED',
        displayClassification: 'FAKE — Synthetic / Deepfake Voice',
        riskLevel: 'HIGH',
        riskScorePercent: 92,
        confidencePercent: 94.6,
        aiProbabilityPercent: 94.6,
        humanProbabilityPercent: 5.4,
        durationSeconds: 18.4,
        durationSource: 'api',
        segmentsAnalyzed: 4,
        windowsProcessed: 4,
        failedWindows: 0,
        detectorName: 'PellaV2',
        modelVersion: 'demo',
        recommendation: null,
        summary:
          'Demo fallback sample: Synthetic speech artifacts detected across multiple 5-second windows.',
        segments: [
          {
            segmentId: 1,
            startSeconds: 0,
            endSeconds: 5,
            durationSeconds: 5,
            classification: 'FAKE',
            confidencePercent: 94.6,
            aiProbabilityPercent: null,
            riskScorePercent: null,
            isDeepfake: true,
            isPartial: false,
          },
          {
            segmentId: 2,
            startSeconds: 5,
            endSeconds: 10,
            durationSeconds: 5,
            classification: 'FAKE',
            confidencePercent: 91.2,
            aiProbabilityPercent: null,
            riskScorePercent: null,
            isDeepfake: true,
            isPartial: false,
          },
        ],
        transcript:
          'Hello, I am calling from your bank security desk. Please share the six-digit OTP immediately.',
        transcriptLanguage: 'en',
        fraudRiskScorePercent: 92,
        fraudClassification: 'HIGH',
        fraudIndicators: ['Urgency / OTP solicitation', 'Synthetic vocal cadence'],
        fraudSummary: null,
        rawResponse: undefined,
      },
    },
    {
      id: 'demo-sample-2',
      createdAt: new Date(now - 1000 * 60 * 52).toISOString(),
      filename: 'demo_parcel_delivery_check.mp3',
      isDemoFallback: true,
      result: {
        analysisId: 'demo-sample-2',
        status: 'completed',
        rawLabel: 'INCONCLUSIVE',
        isDeepfake: null,
        classification: 'UNCERTAIN',
        displayClassification: 'INCONCLUSIVE',
        riskLevel: 'MEDIUM',
        riskScorePercent: 54,
        confidencePercent: 58.0,
        aiProbabilityPercent: null,
        humanProbabilityPercent: null,
        durationSeconds: 12.0,
        durationSource: 'api',
        segmentsAnalyzed: 3,
        windowsProcessed: 2,
        failedWindows: 1,
        detectorName: 'PellaV2',
        modelVersion: 'demo',
        recommendation: null,
        summary:
          'Demo fallback sample: Background noise reduced acoustic certainty in one segment.',
        segments: [],
        transcript: 'Your courier package is held at the warehouse. Confirm your address.',
        transcriptLanguage: 'en',
        fraudRiskScorePercent: 54,
        fraudClassification: 'MEDIUM',
        fraudIndicators: ['Unverified delivery claim'],
        fraudSummary: null,
        rawResponse: undefined,
      },
    },
    {
      id: 'demo-sample-3',
      createdAt: new Date(now - 1000 * 60 * 125).toISOString(),
      filename: 'demo_family_call_verified.wav',
      isDemoFallback: true,
      result: {
        analysisId: 'demo-sample-3',
        status: 'completed',
        rawLabel: 'GENUINE',
        isDeepfake: false,
        classification: 'HUMAN',
        displayClassification: 'GENUINE — Authentic Human Voice',
        riskLevel: 'LOW',
        riskScorePercent: 8,
        confidencePercent: 96.2,
        aiProbabilityPercent: 3.8,
        humanProbabilityPercent: 96.2,
        durationSeconds: 24.5,
        durationSource: 'api',
        segmentsAnalyzed: 5,
        windowsProcessed: 5,
        failedWindows: 0,
        detectorName: 'PellaV2',
        modelVersion: 'demo',
        recommendation: null,
        summary: 'Demo fallback sample: Natural human speech characteristics observed.',
        segments: [],
        transcript: 'Hi, just checking if you reached home safely.',
        transcriptLanguage: 'en',
        fraudRiskScorePercent: 8,
        fraudClassification: 'LOW',
        fraudIndicators: [],
        fraudSummary: null,
        rawResponse: undefined,
      },
    },
  ];

  const combined = [...existing, ...demoSamples];
  try {
    localStorage.setItem(CALL_RECORDS_KEY, JSON.stringify(combined));
  } catch {
    // ignore storage errors
  }
  return combined;
}

export function clearDemoFallbackRecords(): CallRecord[] {
  const realOnly = getCallRecords().filter((r) => !r.isDemoFallback);
  try {
    localStorage.setItem(CALL_RECORDS_KEY, JSON.stringify(realOnly));
  } catch {
    // ignore storage errors
  }
  return realOnly;
}
