import { PROJECT_CONFIG } from '../config/project';
import {
  normalizeAnalysisResponse,
  NormalizedAnalysisResult,
} from '../utils/analysisResponse';

export type { NormalizedAnalysisResult };

function getApiBaseUrl(): string {
  const configured = PROJECT_CONFIG.API_BASE_URL?.trim();
  if (!configured) return 'https://cfic-api.yuvatejasainadh.me';
  return configured.replace(/\/+$/, '');
}

export async function checkBackendHealth(): Promise<boolean> {
  const baseUrl = getApiBaseUrl();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const res = await fetch(`${baseUrl}${PROJECT_CONFIG.API_HEALTH_ENDPOINT}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    clearTimeout(timeout);
    return res.ok;
  } catch {
    return false;
  }
}

export async function validateApiKey(apiKey: string): Promise<void> {
  const trimmed = apiKey.trim();
  if (!trimmed) {
    throw new Error('Please enter an API key.');
  }

  const baseUrl = getApiBaseUrl();
  const detectUrl = `${baseUrl}${PROJECT_CONFIG.API_ANALYZE_ENDPOINT}`;

  let res: Response;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    res = await fetch(detectUrl, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'X-API-Key': trimmed,
      },
      signal: controller.signal,
    });
    clearTimeout(timeout);
  } catch {
    throw new Error(
      `Network or CORS error: Could not reach ${detectUrl}. Check that the API is online and allows browser CORS requests.`
    );
  }

  if (res.status === 401) {
    throw new Error('Invalid API key. Please check your key and try again.');
  }

  if (res.status === 530) {
    throw new Error(
      'Backend unavailable (Cloudflare Tunnel offline: HTTP 530 / error code 1033).'
    );
  }

  if (res.status >= 500) {
    throw new Error(`Backend validation failed with HTTP ${res.status}.`);
  }
}

export function analyzeAudio(
  file: File,
  apiKey: string,
  onUploadProgress?: (percent: number) => void
): Promise<NormalizedAnalysisResult> {
  const trimmedKey = apiKey.trim();
  if (!trimmedKey) {
    return Promise.reject(
      new Error('API key is required. Please enter and connect your API key first.')
    );
  }

  const baseUrl = getApiBaseUrl();
  const endpoint = `${baseUrl}${PROJECT_CONFIG.API_ANALYZE_ENDPOINT}`;

  const formData = new FormData();
  formData.append('file', file);

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', endpoint, true);
    xhr.setRequestHeader('Accept', 'application/json');
    xhr.setRequestHeader('X-API-Key', trimmedKey);

    if (onUploadProgress) {
      xhr.upload.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          onUploadProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
        }
      };
    }

    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const rawData = JSON.parse(xhr.responseText || '{}');
          resolve(normalizeAnalysisResponse(rawData));
        } catch {
          reject(new Error('Received an invalid JSON response from the detection API.'));
        }
        return;
      }

      if (xhr.status === 401) {
        reject(
          new Error('Missing or invalid API key. Please check your X-API-Key and reconnect.')
        );
        return;
      }

      if (xhr.status === 530) {
        reject(
          new Error(
            'Backend unavailable (Cloudflare Tunnel offline: HTTP 530 / error code 1033).'
          )
        );
        return;
      }

      let errorDetail = `HTTP ${xhr.status}`;
      try {
        const errJson = JSON.parse(xhr.responseText || '{}');
        errorDetail =
          errJson?.detail || errJson?.message || errJson?.error || errJson?.error_code || errorDetail;
      } catch {
        // ignore json parse error
      }
      reject(new Error(`Audio detection failed: ${errorDetail}`));
    };

    xhr.onerror = () => {
      reject(
        new Error(
          `Network or CORS error while calling ${endpoint}. Ensure the API is online and allows browser CORS requests.`
        )
      );
    };

    xhr.ontimeout = () => {
      reject(new Error('Audio detection request timed out. Please try again.'));
    };

    xhr.send(formData);
  });
}
