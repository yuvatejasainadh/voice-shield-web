import { NormalizedAnalysisResult } from '../utils/analysisResponse';

const DEFAULT_API_BASE = import.meta.env.DEV ? '' : 'https://cfic-api.yuvatejasainadh.me';

function getR3Url(path: string): string {
  return `${DEFAULT_API_BASE}/api/v1/r3${path}`;
}

export interface FamilyContact {
  id?: string;
  email: string;
  relationship: string;
  created_at?: string;
}

export interface R3ReportSaveResponse {
  id?: string;
  session_id?: string;
  risk_level?: string;
  notified_devices?: number;
  message?: string;
}

export async function fetchFamilyContacts(apiKey: string): Promise<FamilyContact[]> {
  const res = await fetch(getR3Url('/family'), {
    method: 'GET',
    headers: {
      'X-API-Key': apiKey,
      Accept: 'application/json',
    },
  });
  if (!res.ok) {
    throw new Error(`Family contacts endpoint returned HTTP ${res.status}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : Array.isArray(data?.contacts) ? data.contacts : [];
}

export async function addFamilyContact(
  apiKey: string,
  email: string,
  relationship: string
): Promise<FamilyContact> {
  const res = await fetch(getR3Url('/family'), {
    method: 'POST',
    headers: {
      'X-API-Key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ email, relationship }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `Unable to add family contact (HTTP ${res.status})`);
  }
  return res.json();
}

export async function sendR3ReportAndNotify(
  apiKey: string,
  result: NormalizedAnalysisResult
): Promise<R3ReportSaveResponse> {
  // Never send raw audio fields — only sanitized analysis metadata
  const payload = {
    session_id: result.analysisId || `session-${Date.now()}`,
    risk_level: result.riskLevel.toLowerCase(),
    analysis_result: {
      classification: result.classification,
      displayClassification: result.displayClassification,
      isDeepfake: result.isDeepfake,
      confidencePercent: result.confidencePercent,
      durationSeconds: result.durationSeconds,
      summary: result.summary,
      recommendation: result.recommendation,
      segments: result.segments,
    },
  };

  const res = await fetch(getR3Url('/reports'), {
    method: 'POST',
    headers: {
      'X-API-Key': apiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(text || `R3 report/notification endpoint returned HTTP ${res.status}`);
  }
  return res.json();
}
