import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Layout } from '../components/layout/Layout';
import { Button } from '../components/ui/Button';
import { VoiceShieldLogo } from '../components/brand/VoiceShieldLogo';
import { AccessibleAlertBanner } from '../components/alerts/AccessibleAlertBanner';
import { FamilyAlertCard } from '../components/alerts/FamilyAlertCard';
import { saveCallRecord } from '../utils/callRecordsStore';
import { PROJECT_CONFIG } from '../config/project';
import {
  analyzeAudio,
  checkBackendHealth,
  validateApiKey,
  NormalizedAnalysisResult,
} from '../services/api';
import { formatDurationMmSs, formatTimeSeconds } from '../utils/analysisResponse';
import {
  UploadCloud,
  FileAudio,
  Activity,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Code2,
  RefreshCw,
  Info,
  Layers,
  KeyRound,
  Eye,
  EyeOff,
  ExternalLink,
} from 'lucide-react';

function getBrowserAudioDuration(file: File): Promise<number | null> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const audio = new Audio();
    let settled = false;

    const cleanup = (value: number | null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      audio.onloadedmetadata = null;
      audio.onerror = null;
      URL.revokeObjectURL(objectUrl);
      resolve(value);
    };

    const timer = setTimeout(() => cleanup(null), 3000);

    audio.preload = 'metadata';
    audio.onloadedmetadata = () => {
      const dur = audio.duration;
      cleanup(Number.isFinite(dur) && dur > 0 ? dur : null);
    };
    audio.onerror = () => cleanup(null);
    audio.src = objectUrl;
  });
}

export function Demo() {
  const { t } = useTranslation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<NormalizedAnalysisResult | null>(null);
  const [detectedAt, setDetectedAt] = useState<string | undefined>(undefined);
  const [backendOnline, setBackendOnline] = useState<boolean | null>(null);
  const [showRawJson, setShowRawJson] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [connectedApiKey, setConnectedApiKey] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [isConnectingKey, setIsConnectingKey] = useState(false);
  const [keyConnected, setKeyConnected] = useState(false);
  const [keyError, setKeyError] = useState<string | null>(null);
  const [saveMetadataConsent, setSaveMetadataConsent] = useState(false);
  const [keySuccess, setKeySuccess] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    let mounted = true;
    checkBackendHealth().then((ok) => {
      if (mounted) setBackendOnline(ok);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleConnectKey = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setKeyError('Please enter an API key.');
      setKeySuccess(null);
      return;
    }
    setIsConnectingKey(true);
    setKeyError(null);
    setKeySuccess(null);
    try {
      await validateApiKey(trimmed);
      setConnectedApiKey(trimmed);
      setKeyConnected(true);
      setApiKeyInput('');
      setShowApiKey(false);
      setBackendOnline(true);
      setKeySuccess('Connected! API key validated against the VoiceShield API.');
    } catch (err: any) {
      setConnectedApiKey('');
      setKeyConnected(false);
      setKeyError(err?.message || 'Invalid API key. Please check your key and try again.');
    } finally {
      setIsConnectingKey(false);
    }
  };

  const handleChangeKey = () => {
    setConnectedApiKey('');
    setKeyConnected(false);
    setKeySuccess(null);
    setKeyError(null);
    setApiKeyInput('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setSelectedFile(file);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!selectedFile) return;
    if (!keyConnected || !connectedApiKey) {
      setError('Please enter and connect a valid API key before analyzing audio.');
      return;
    }
    setIsAnalyzing(true);
    setUploadProgress(0);
    setError(null);
    try {
      const res = await analyzeAudio(selectedFile, connectedApiKey, (pct) =>
        setUploadProgress(pct)
      );
      let finalRes = res;
      if (res.durationSeconds === null) {
        const fallbackDuration = await getBrowserAudioDuration(selectedFile);
        if (fallbackDuration !== null) {
          finalRes = {
            ...res,
            durationSeconds: fallbackDuration,
            durationSource: 'browser',
          };
        }
      }
      setResult(finalRes);
      setDetectedAt(new Date().toLocaleString());
      if (saveMetadataConsent) {
        saveCallRecord(selectedFile.name, finalRes);
      }
    } catch (err: any) {
      setError(err?.message || 'Unable to complete audio analysis request.');
    } finally {
      setIsAnalyzing(false);
      setUploadProgress(null);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setResult(null);
    setError(null);
    setUploadProgress(null);
    setShowRawJson(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const riskBadgeStyles: Record<NormalizedAnalysisResult['riskLevel'], string> = {
    CRITICAL: 'bg-[#FDECEE] text-[#C93B4B] border-[#F6B8C0]',
    HIGH: 'bg-[#FDECEE] text-[#C93B4B] border-[#F6B8C0]',
    MEDIUM: 'bg-[#FFF4E5] text-[#C25E00] border-[#F7C588]',
    LOW: 'bg-[#E8F7F2] text-[#159570] border-[#B4E8D7]',
    UNKNOWN: 'bg-[#F1F4F8] text-[#5E6E82] border-[#DCE3EA]',
  };

  const renderRiskIcon = (riskLevel: NormalizedAnalysisResult['riskLevel']) => {
    if (riskLevel === 'CRITICAL' || riskLevel === 'HIGH' || riskLevel === 'MEDIUM') {
      return <AlertTriangle className="w-3.5 h-3.5 shrink-0" />;
    }
    if (riskLevel === 'LOW') {
      return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
    }
    return null;
  };

  const getDetectionVisual = (res: NormalizedAnalysisResult) => {
    if (res.classification === 'AI_GENERATED' || res.isDeepfake === true) {
      return {
        cardClass: 'bg-[#FDECEE] border-[#F6B8C0]',
        textClass: 'text-[#C93B4B]',
        icon: <AlertTriangle className="w-4 h-4 text-[#C93B4B] shrink-0" />,
      };
    }
    if (res.classification === 'HUMAN' || res.isDeepfake === false) {
      return {
        cardClass: 'bg-[#E8F7F2] border-[#B4E8D7]',
        textClass: 'text-[#159570]',
        icon: <CheckCircle2 className="w-4 h-4 text-[#159570] shrink-0" />,
      };
    }
    if (res.classification === 'UNCERTAIN' || res.classification === 'SUSPICIOUS') {
      return {
        cardClass: 'bg-[#FFF4E5] border-[#F7C588]',
        textClass: 'text-[#C25E00]',
        icon: <AlertTriangle className="w-4 h-4 text-[#C25E00] shrink-0" />,
      };
    }
    return {
      cardClass: 'bg-[#F7F9FC] border-[#DCE3EA]',
      textClass: 'text-[#5E6E82]',
      icon: null,
    };
  };

  const getSegmentLabelClass = (label: string) => {
    const upper = label.toUpperCase();
    if (upper.includes('FAKE') || upper.includes('SPOOF')) return 'text-[#C93B4B]';
    if (upper.includes('GENUINE') || upper.includes('HUMAN')) return 'text-[#159570]';
    if (upper.includes('INCONCLUSIVE') || upper.includes('UNCERTAIN')) return 'text-[#C25E00]';
    return 'text-[#1F3B64]';
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14 w-full">
        
        {/* Page Header */}
        <div className="mb-10 pb-8 border-b border-[#DCE3EA] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <VoiceShieldLogo className="h-12 w-12 shrink-0 mt-1" />
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded bg-[#E8F7F2] border border-[#B4E8D7] text-[#159570] text-[11px] font-bold uppercase tracking-wider mb-2">
                {PROJECT_CONFIG.PUBLIC_NAME}
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#13233A] tracking-tight">
                {t('demo.title')}
              </h1>
              <p className="text-sm text-[#5E6E82] mt-1 max-w-2xl leading-relaxed">
                {t('demo.subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="px-3 py-1.5 rounded-xl bg-white border border-[#DCE3EA] text-xs font-semibold flex items-center gap-2">
              <span
                className={`w-2 h-2 rounded-full ${
                  backendOnline === true
                    ? 'bg-[#159570]'
                    : backendOnline === false
                    ? 'bg-[#C78316]'
                    : 'bg-[#94A3B8]'
                }`}
              />
              <span className="text-[#13233A]">
                {t('demo.apiStatus')}:{' '}
                {backendOnline === true
                  ? t('demo.connected')
                  : backendOnline === false
                  ? t('demo.standby')
                  : t('demo.checking')}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: API Key & Audio Upload Control */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2 className="text-base font-bold text-[#13233A] flex items-center gap-2">
                  <KeyRound className="w-4 h-4 text-[#1F3B64]" />
                  <span>{t('demo.authTitle')}</span>
                </h2>
                {keyConnected && (
                  <span className="px-2 py-0.5 rounded-md bg-[#E8F7F2] border border-[#B4E8D7] text-[#159570] text-[10px] font-bold uppercase">
                    {t('demo.authConnected')}
                  </span>
                )}
              </div>
              <p className="text-xs text-[#5E6E82] mb-4">
                {t('demo.authDesc')}
              </p>

              {keyConnected ? (
                <div className="space-y-3">
                  {keySuccess && (
                    <div className="p-3 rounded-xl bg-[#E8F7F2] border border-[#B4E8D7] text-xs text-[#13233A] flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#159570] shrink-0 mt-0.5" />
                      <p className="text-[#159570] font-medium leading-relaxed">{keySuccess}</p>
                    </div>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleChangeKey}
                    className="w-full justify-center"
                  >
                    {t('demo.changeKeyBtn')}
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleConnectKey} className="space-y-3">
                  <div>
                    <label
                      htmlFor="api-key-input"
                      className="block text-xs font-bold text-[#13233A] mb-1.5"
                    >
                      {t('demo.enterApiKey')}
                    </label>
                    <div className="relative flex items-center">
                      <input
                        id="api-key-input"
                        type={showApiKey ? 'text' : 'password'}
                        value={apiKeyInput}
                        onChange={(e) => {
                          setApiKeyInput(e.target.value);
                          setKeyError(null);
                        }}
                        placeholder="Paste your VoiceShield X-API-Key"
                        autoComplete="off"
                        className="w-full rounded-xl border border-[#DCE3EA] bg-[#F7F9FC] pl-3.5 pr-16 py-2 text-xs text-[#13233A] placeholder-[#7A8798] focus:outline-none focus:border-[#1F3B64]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiKey(!showApiKey)}
                        aria-label={showApiKey ? 'Hide API key' : 'Show API key'}
                        className="absolute right-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#5E6E82] hover:text-[#13233A]"
                      >
                        {showApiKey ? (
                          <>
                            <EyeOff className="w-3.5 h-3.5" />
                            <span>Hide</span>
                          </>
                        ) : (
                          <>
                            <Eye className="w-3.5 h-3.5" />
                            <span>Show</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="sm"
                    disabled={!apiKeyInput.trim() || isConnectingKey}
                    className="w-full justify-center"
                  >
                    {isConnectingKey ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />
                        Validating Key...
                      </>
                    ) : (
                      'Connect'
                    )}
                  </Button>

                  {keyError && (
                    <div className="p-3 rounded-xl bg-[#FDECEE] border border-[#F6B8C0] text-xs text-[#C93B4B] flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      <p className="leading-relaxed font-medium">{keyError}</p>
                    </div>
                  )}
                </form>
              )}
            </div>

            <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 shadow-xs">
              <h2 className="text-base font-bold text-[#13233A] mb-1">
                1. Select Audio Recording
              </h2>
              <p className="text-xs text-[#5E6E82] mb-4">
                Supported formats: WAV, MP3, FLAC, M4A. Raw uploaded audio is analyzed ephemerally in memory and never retained.
              </p>

              <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#B8C5D3] hover:border-[#1F3B64] rounded-xl p-6 cursor-pointer bg-[#F7F9FC] transition-colors text-center">
                <UploadCloud className="w-8 h-8 text-[#1F3B64] mb-2" />
                <span className="text-xs sm:text-sm font-bold text-[#13233A]">
                  {selectedFile ? selectedFile.name : 'Click to select an audio file'}
                </span>
                <span className="text-[11px] text-[#7A8798] mt-1">
                  {selectedFile
                    ? `${(selectedFile.size / 1024).toFixed(1)} KB`
                    : 'WAV, MP3, FLAC, or M4A'}
                </span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".wav,.mp3,.flac,.m4a,audio/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>

              <div className="mt-4 p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA] space-y-1.5">
                <label className="flex items-start gap-2.5 text-xs text-[#13233A] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveMetadataConsent}
                    onChange={(e) => setSaveMetadataConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-[#DCE3EA] text-[#1F3B64] focus:ring-[#1F3B64]"
                  />
                  <span className="font-medium leading-snug">{t('demo.audioConsentLabel')}</span>
                </label>
                <p className="text-[11px] text-[#5E6E82] pl-6">
                  {t('demo.audioConsentDefaultNote')}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleAnalyze}
                  disabled={!selectedFile || isAnalyzing}
                  className="flex-1 justify-center"
                >
                  {isAnalyzing ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Analyzing Audio...
                    </>
                  ) : (
                    <>
                      <Activity className="w-4 h-4 mr-2" />
                      Analyze Voice Signals
                    </>
                  )}
                </Button>

                {(selectedFile || result || error) && (
                  <Button variant="outline" size="md" onClick={handleReset}>
                    Reset
                  </Button>
                )}
              </div>

              {isAnalyzing && (
                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-semibold text-[#5E6E82]">
                    <span>
                      {uploadProgress !== null && uploadProgress < 100
                        ? 'Uploading audio...'
                        : 'Running VoiceShield detection...'}
                    </span>
                    <span className="font-mono">
                      {uploadProgress !== null ? `${uploadProgress}%` : ''}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full bg-[#1F3B64] transition-all duration-200"
                      style={{ width: `${uploadProgress ?? 100}%` }}
                    />
                  </div>
                </div>
              )}

              {error && (
                <div className="mt-4 p-4 rounded-xl bg-[#FDF5E6] border border-[#F0D09B] text-xs text-[#13233A] flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 text-[#C78316] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold mb-0.5">Analysis Notice</div>
                    <p className="text-[#5E6E82] leading-relaxed">{error}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Architecture Context Note */}
            <div className="bg-[#F8FAFC] border border-[#DCE3EA] rounded-2xl p-5 text-xs text-[#5E6E82] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#13233A]">
                <Info className="w-4 h-4 text-[#1F3B64]" />
                <span>Dual Ingestion Context</span>
              </div>
              <p className="leading-relaxed">
                This web console calls <code className="font-mono text-[#1F3B64]">POST https://cfic-api.yuvatejasainadh.me/api/v1/detect</code> directly from the browser. During live calls on Android, the Android Audio Window Manager slices 16 kHz mono PCM windows and streams them over <code className="font-mono text-[#1F3B64]">WSS/TLS</code> for real-time assessment.
              </p>
            </div>
          </div>

          {/* Right Column: Evaluation Results */}
          <div className="lg:col-span-7">
            {result ? (
              <div className="bg-white border border-[#DCE3EA] rounded-2xl p-6 sm:p-8 shadow-xs space-y-6">
                
                {/* Top Summary Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#DCE3EA]">
                  <div>
                    <div className="text-[11px] font-mono font-bold text-[#7A8798] uppercase">
                      SESSION ID: {result.analysisId}
                    </div>
                    <h2 className={`text-xl font-extrabold mt-0.5 flex items-center gap-2 ${getDetectionVisual(result).textClass}`}>
                      {getDetectionVisual(result).icon}
                      <span>{result.displayClassification}</span>
                    </h2>
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold border self-start sm:self-auto ${
                      riskBadgeStyles[result.riskLevel]
                    }`}
                  >
                    {renderRiskIcon(result.riskLevel)}
                    <span>
                      {result.riskLevel === 'UNKNOWN'
                        ? t('common.riskUnknown')
                        : `RISK LEVEL: ${result.riskLevel}`}
                    </span>
                  </span>
                </div>

                {/* Accessible Alert Banner + Optional Web Speech Voice Alert */}
                <AccessibleAlertBanner result={result} detectedAt={detectedAt} autoSpeak />

                {/* Primary Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  <div className={`p-3.5 rounded-xl border ${getDetectionVisual(result).cardClass}`}>
                    <div className="text-[10px] font-bold text-[#7A8798] uppercase">
                      Detection Status
                    </div>
                    <div className={`text-sm font-extrabold mt-1.5 flex items-center gap-1.5 ${getDetectionVisual(result).textClass}`}>
                      {getDetectionVisual(result).icon}
                      <span>
                        {result.isDeepfake === true
                          ? 'Fake (Deepfake)'
                          : result.isDeepfake === false
                          ? 'Genuine'
                          : result.rawLabel}
                      </span>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                    <div className="text-[10px] font-bold text-[#7A8798] uppercase">Confidence</div>
                    <div className="text-lg font-extrabold text-[#13233A] mt-1">
                      {result.confidencePercent !== null ? `${result.confidencePercent}%` : '—'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                    <div className="text-[10px] font-bold text-[#7A8798] uppercase">
                      Audio Duration
                    </div>
                    <div className="text-lg font-extrabold text-[#13233A] mt-1">
                      {formatDurationMmSs(result.durationSeconds)}
                    </div>
                    {result.durationSeconds !== null && (
                      <div className="text-[10px] text-[#7A8798] mt-0.5 font-mono">
                        {result.durationSeconds.toFixed(1)}s ·{' '}
                        {result.durationSource === 'api' ? 'API' : 'File metadata'}
                      </div>
                    )}
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                    <div className="text-[10px] font-bold text-[#7A8798] uppercase">Detector</div>
                    <div className="text-sm font-extrabold text-[#1F3B64] mt-1.5">
                      {result.detectorName}
                    </div>
                  </div>
                </div>

                {/* Segment Counts (shown when returned by backend) */}
                {(result.segmentsAnalyzed !== null ||
                  result.windowsProcessed !== null ||
                  result.failedWindows !== null) && (
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                      <div className="text-[10px] font-bold text-[#7A8798] uppercase">
                        Total Segments
                      </div>
                      <div className="text-base font-extrabold text-[#13233A] mt-0.5">
                        {result.segmentsAnalyzed !== null ? result.segmentsAnalyzed : '—'}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                      <div className="text-[10px] font-bold text-[#7A8798] uppercase">
                        Processed
                      </div>
                      <div className="text-base font-extrabold text-[#159570] mt-0.5">
                        {result.windowsProcessed !== null ? result.windowsProcessed : '—'}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA]">
                      <div className="text-[10px] font-bold text-[#7A8798] uppercase">
                        Failed
                      </div>
                      <div className="text-base font-extrabold text-[#C93B4B] mt-0.5">
                        {result.failedWindows !== null ? result.failedWindows : '—'}
                      </div>
                    </div>
                  </div>
                )}

                {/* Detection Summary / Recommendation (only when returned by backend) */}
                {(result.summary || result.recommendation) && (
                  <div className="p-4 rounded-xl bg-[#F1F4F8] border border-[#DCE3EA]">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#13233A] mb-1">
                      <Shield className="w-4 h-4 text-[#1F3B64]" />
                      <span>Detection Summary</span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#5E6E82] leading-relaxed">
                      {result.summary || result.recommendation}
                    </p>
                  </div>
                )}

                {/* Temporal Segment Breakdown */}
                {result.segments.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-xs font-bold text-[#13233A] uppercase tracking-wider mb-3">
                      <Layers className="w-4 h-4 text-[#1F3B64]" />
                      <span>Segment-Wise Results ({result.segments.length})</span>
                    </div>
                    <div className="space-y-2">
                      {result.segments.map((seg) => (
                        <div
                          key={seg.segmentId}
                          className="p-3 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA] flex flex-wrap items-center justify-between gap-2 text-xs"
                        >
                          <div className="font-mono font-bold text-[#13233A]">
                            Segment #{seg.segmentId}{' '}
                            <span className="text-[#7A8798] font-normal">
                              ({formatTimeSeconds(seg.startSeconds)} – {formatTimeSeconds(seg.endSeconds)})
                            </span>
                            {seg.isPartial && (
                              <span className="ml-2 px-1.5 py-0.5 rounded bg-[#FDF5E6] text-[#C78316] text-[10px] font-sans font-semibold">
                                Partial
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`font-bold ${getSegmentLabelClass(seg.classification)}`}>
                              {seg.classification}
                            </span>
                            {seg.confidencePercent !== null && (
                              <span className="font-mono text-[#5E6E82]">
                                Confidence: {seg.confidencePercent}%
                              </span>
                            )}
                            {seg.aiProbabilityPercent !== null && (
                              <span className="font-mono text-[#5E6E82]">
                                Spoof Prob: {seg.aiProbabilityPercent}%
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Family Alert Summary Card */}
                <FamilyAlertCard
                  result={result}
                  detectedAt={detectedAt}
                  apiKey={connectedApiKey}
                />

                {/* Detailed Report Link + Raw Response Inspector */}
                <div className="pt-4 border-t border-[#DCE3EA] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    to={`/reports/${encodeURIComponent(result.analysisId)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#1F3B64] text-white text-xs font-bold hover:bg-[#162C4B] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t('demo.viewDetailedReport')}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setShowRawJson(!showRawJson)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1F3B64] hover:underline cursor-pointer"
                  >
                    <Code2 className="w-4 h-4" />
                    <span>{showRawJson ? t('demo.hideRawPayload') : t('demo.inspectRawPayload')}</span>
                  </button>
                </div>
                {showRawJson && (
                  <pre className="mt-3 p-4 rounded-xl bg-[#13233A] text-[#E2E8F0] font-mono text-[11px] overflow-x-auto">
                    {JSON.stringify(result.rawResponse, null, 2)}
                  </pre>
                )}

              </div>
            ) : (
              <div className="bg-white border border-[#DCE3EA] rounded-2xl p-8 text-center shadow-xs">
                <FileAudio className="w-10 h-10 text-[#94A3B8] mx-auto mb-3" />
                <h2 className="text-base font-bold text-[#13233A] mb-1">
                  {t('demo.readyTitle')}
                </h2>
                <p className="text-xs sm:text-sm text-[#5E6E82] max-w-md mx-auto leading-relaxed mb-6">
                  {t('demo.readyDesc')}
                </p>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F7F9FC] border border-[#DCE3EA] text-[11px] text-[#5E6E82]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#159570]" />
                  <span>{t('demo.readyFooter')}</span>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </Layout>
  );
}
