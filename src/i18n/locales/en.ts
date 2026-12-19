export const en = {
  common: {
    brandName: 'VOICE SHIELD',
    brandTagline: 'AI for a Safer Tomorrow',
    riskHigh: 'HIGH RISK',
    riskMedium: 'MEDIUM RISK',
    riskLow: 'LOW RISK',
    riskCritical: 'CRITICAL RISK',
    riskUnknown: 'RISK NOT RETURNED',
    verdictFake: 'FAKE (Deepfake)',
    verdictGenuine: 'GENUINE',
    verdictSuspicious: 'SUSPICIOUS',
    verdictInconclusive: 'INCONCLUSIVE',
    verdictUnknown: 'UNKNOWN',
    backToDashboard: 'Back to Dashboard',
    backToHistory: 'Back to Call History',
    openReport: 'Open Report',
    copyAlert: 'Copy Alert Summary',
    copied: 'Copied!',
    demoDataBadge: 'DEMO FALLBACK DATA',
    liveDataBadge: 'LIVE SESSION DATA',
    notReturned: 'Not returned by API',
  },
  nav: {
    dashboard: 'Dashboard',
    demo: 'Live Demo',
    history: 'Call History',
    settings: 'Settings',
    product: 'Product',
    howItWorks: 'How It Works',
    technology: 'Technology',
    security: 'Security',
    roadmap: 'Roadmap',
    docs: 'Docs',
    requestDemo: 'Request Demo',
    languageLabel: 'Language',
    toggleMenu: 'Toggle navigation menu',
  },
  dashboard: {
    title: 'VoiceShield Safety Dashboard',
    subtitle:
      'Monitor analyzed calls, active deepfake or scam alerts, and overall voice risk trends.',
    analyzeNewCall: 'Analyze Audio Now',
    loadDemoFallback: 'Load Demo Fallback Samples',
    clearDemoFallback: 'Clear Demo Samples',
    demoNoticeTitle: 'No live backend call-history endpoint is available',
    demoNoticeBody:
      'Real statistics below reflect calls you analyze in this browser session. You can optionally load clearly labelled demo fallback samples to preview the dashboard.',
    totalAnalyzed: 'Total Analyzed Calls',
    suspiciousCalls: 'Suspicious Calls',
    deepfakeDetections: 'Deepfake Detections',
    activeAlerts: 'High / Medium Alerts',
    recentAlerts: 'Recent Alerts',
    recentActivity: 'Recent Activity',
    riskOverview: 'Risk Overview',
    noAlertsYet: 'No alerts yet. High or medium risk detections will appear here.',
    noActivityYet:
      'No calls analyzed yet. Go to Live Demo to analyze an audio file, or load demo fallback samples.',
    viewAllHistory: 'View Full Call History',
    openLiveDemo: 'Go to Live Demo',
  },
  demo: {
    badge: 'Live Voice Analysis',
    title: 'VOICE SHIELD Audio Evaluation Console',
    subtitle:
      'Upload an audio file to evaluate synthetic speech and conversational risk signals via POST /api/v1/detect.',
    apiStatus: 'API Status',
    connected: 'Connected',
    standby: 'Standby / Offline',
    checking: 'Checking...',
    authTitle: 'API Authentication',
    authConnected: 'Connected',
    authDesc:
      'Your API key is kept strictly in browser memory for this session and sent via the X-API-Key header—never saved to browser storage.',
    enterApiKey: 'Enter API Key',
    apiKeyPlaceholder: 'Paste your VoiceShield X-API-Key',
    showKey: 'Show',
    hideKey: 'Hide',
    connectBtn: 'Connect',
    validatingKey: 'Validating Key...',
    changeKeyBtn: 'Change API Key',
    uploadTitle: '1. Select Audio Recording',
    uploadDesc:
      'Supported formats: WAV, MP3, FLAC, M4A. Audio is analyzed ephemerally and never retained.',
    selectFilePrompt: 'Click to select an audio file',
    analyzeBtn: 'Analyze Voice Signals',
    analyzingBtn: 'Analyzing Audio...',
    uploadingAudio: 'Uploading audio...',
    runningDetection: 'Running VoiceShield detection...',
    resetBtn: 'Reset',
    readyTitle: 'Ready for Voice Signal Evaluation',
    readyDesc:
      'Select an audio file on the left to inspect detection verdict, confidence, audio duration, and alerts.',
    readyFooter: 'AI-generated signals are probabilistic indicators for human decision support.',
    detectionStatus: 'Detection Status',
    confidence: 'Confidence',
    audioDuration: 'Audio Duration',
    detector: 'Detector',
    totalSegments: 'Total Segments',
    processedSegments: 'Processed',
    failedSegments: 'Failed',
    detectionSummary: 'Detection Summary',
    segmentResults: 'Segment-Wise Results',
    viewDetailedReport: 'View Full Call Report',
    inspectRawPayload: 'Inspect Raw API Payload',
    hideRawPayload: 'Hide Raw API Payload',
    voiceAlertLabel: 'Speak Alert Aloud',
    audioConsentLabel: 'I agree to save analysis metadata (audio is never stored without consent)',
    audioConsentDefaultNote: 'Privacy: Raw audio is processed ephemerally and NOT stored unless you explicitly agree.',
  },
  alerts: {
    highTitle: 'Warning: High Risk / Deepfake Voice Detected',
    highDesc:
      'This audio shows strong signs of synthetic or impersonated speech. Do not share OTPs, bank details, or transfer money. Call the person back on a trusted number.',
    mediumTitle: 'Caution: Suspicious or Inconclusive Voice Signal',
    mediumDesc:
      'This call has uncertain or moderate risk signals. Verify the caller’s identity independently before taking any sensitive action.',
    lowTitle: 'Safe Signal: Genuine Human Voice Detected',
    lowDesc:
      'No synthetic voice manipulation was detected in this audio. Continue normal verification practices for financial requests.',
    reasonLabel: 'Alert Reason',
    timeLabel: 'Detected At',
  },
  familyAlert: {
    title: 'Family Alert Summary',
    subtitle: 'Share a quick warning with a trusted family member when a suspicious call occurs.',
    backendNote:
      'Connect your API key and add a family email to trigger backend Firebase push alerts (POST /api/v1/r3/reports), or copy / email the summary directly.',
    emailPlaceholder: 'Family member email (e.g., family@example.com)',
    relationshipPlaceholder: 'Relationship (e.g., Mother)',
    notifyBtn: 'Notify Family Member',
    notifyingBtn: 'Notifying...',
    notifySuccess: 'Family alert sent via backend R3 notification service.',
    notifyUnavailable:
      'Backend R3 notification service is unreachable right now. You can copy or email the summary below.',
    emailShareBtn: 'Open in Email App',
    summaryTemplate:
      'VoiceShield Alert ({{risk}}): A call analyzed at {{time}} was flagged as {{verdict}}{{confidence}}. Please verify before sharing money or OTPs.',
  },
  history: {
    title: 'Call History',
    subtitle: 'Review analyzed calls, search by filename or label, and open detailed reports.',
    searchPlaceholder: 'Search by file name, verdict, or summary...',
    filterVerdict: 'All Verdicts',
    filterRisk: 'All Risk Levels',
    dateCol: 'Date & Time',
    fileCol: 'Audio / Source',
    verdictCol: 'Detection Result',
    riskCol: 'Risk Level',
    confidenceCol: 'Confidence',
    actionCol: 'Report',
    emptyTitle: 'No matching call records found',
    emptyDesc: 'Analyze an audio file in Live Demo or adjust your search filters.',
  },
  report: {
    title: 'Detailed Call Report',
    notFoundTitle: 'Report Not Found',
    notFoundDesc: 'This call record is not available in the current session.',
    verdictLabel: 'Detection Verdict',
    riskLabel: 'Risk Level',
    confidenceLabel: 'Confidence',
    durationLabel: 'Audio Duration',
    transcriptTitle: 'Original Call Transcript',
    transcriptNote:
      'Displayed exactly as returned by the API without automatic translation.',
    noTranscript: 'No transcript was returned by this API response.',
    indicatorsTitle: 'Suspicious Conversation Indicators',
    noIndicators: 'No suspicious conversation indicators were returned.',
    segmentsTitle: 'Timestamped Segments',
    noSegments: 'No segment-wise breakdown was returned by the API.',
    summaryTitle: 'Analysis Summary',
    noSummary: 'No text summary was returned by the API.',
  },
  settings: {
    title: 'Language & Accessibility Settings',
    subtitle: 'Customize display language, voice alert announcements, and onboarding preferences.',
    languageTitle: 'Display Language',
    languageDesc:
      'Choose English, Telugu, or Hindi for menus, alerts, and reports. API transcripts remain in their original language.',
    voiceTitle: 'Voice Alert Announcements (Web Speech API)',
    voiceDesc:
      'Automatically read high-risk and detection alerts aloud using your browser’s speech synthesis.',
    voiceEnabled: 'Voice alerts enabled',
    voiceDisabled: 'Voice alerts disabled',
    voiceUnsupported: 'Your browser does not support Web Speech API voice synthesis.',
    testVoiceBtn: 'Test Voice Announcement',
    testVoiceSample: 'VoiceShield alert test. High risk detected. Please verify the caller.',
    desktopTitle: 'Desktop / Phone Browser Alerts (Notification API)',
    desktopDesc:
      'Show an immediate OS/browser notification banner when a high-risk or suspicious call is detected.',
    desktopEnabled: 'Desktop notifications enabled',
    desktopDisabled: 'Desktop notifications disabled',
    desktopUnsupported: 'Your browser does not support desktop notifications.',
    desktopDenied: 'Desktop notifications are blocked in browser permissions.',
    testDesktopBtn: 'Test Desktop Alert',
    onboardingTitle: 'First-Time Onboarding Guide',
    onboardingDesc: 'Replay the 5-step walkthrough explaining how VoiceShield works.',
    replayOnboardingBtn: 'Replay Onboarding Guide',
  },
  onboarding: {
    stepOf: 'Step {{current}} of {{total}}',
    skip: 'Skip',
    previous: 'Previous',
    next: 'Next',
    finish: 'Finish',
    steps: [
      {
        title: 'Welcome to VoiceShield AI',
        description:
          'VoiceShield helps protect you and your family from AI voice cloning, deepfake scams, and suspicious phone calls.',
      },
      {
        title: 'How to Analyze Audio',
        description:
          'Open the Live Demo page, connect your API key, select an audio recording (WAV, MP3, FLAC, or M4A), and click Analyze Voice Signals.',
      },
      {
        title: 'Understanding Alerts',
        description:
          'Every alert uses clear icons, text labels, and risk colors (Red for High/Fake, Orange for Medium/Inconclusive, Green for Low/Genuine)—never color alone.',
      },
      {
        title: 'Call History & Detailed Reports',
        description:
          'Use the Dashboard and Call History pages to search past analyses, inspect timestamps, and share a Family Alert summary.',
      },
      {
        title: 'Language & Accessibility',
        description:
          'Switch between English, తెలుగు, and हिन्दी anytime from the top bar or Settings, and enable optional voice announcements.',
      },
    ],
  },
  howItWorks: {
    title: 'How VOICE SHIELD Works',
    subtitle:
      'VOICE SHIELD is designed for real-time assistance during voice interactions—capturing controlled audio windows, evaluating probabilistic voice signals, accumulating temporal evidence, and delivering human-centered decision support.',
    tryLiveDemo: 'Try Live Demo',
    viewTechArch: 'View Technical Architecture',
    centralFlowTitle: 'Central Product Flow',
    flowSteps: [
      'VOICE INTERACTION',
      'REAL-TIME AUDIO CAPTURE',
      'AUDIO WINDOWING',
      'SECURE STREAMING',
      'VOICE IMPERSONATION / AUTHENTICITY ANALYSIS',
      'TEMPORAL EVIDENCE',
      'RISK ASSESSMENT',
      'PREVENTION / DECISION SUPPORT',
    ],
    walkthroughTitle: 'Eight-Step Real-Time Assistance Flow',
    walkthroughSubtitle:
      'How VOICE SHIELD processes an active interaction from initial audio capture to user decision support.',
    stepPrefix: 'STEP',
    steps: [
      {
        number: '01',
        stage: 'VOICE INTERACTION',
        title: '1. A call becomes active.',
        description:
          'A live voice interaction begins on a supported Android device, or an evaluator submits an audio recording via the web console.',
      },
      {
        number: '02',
        stage: 'REAL-TIME AUDIO CAPTURE',
        title: '2. Audio is captured on the Android device.',
        description:
          'The Android Foreground Service monitors the active call recording stream at the application level without requiring privileged carrier hardware modifications.',
      },
      {
        number: '03',
        stage: 'AUDIO WINDOWING',
        title: '3. Audio is divided into controlled windows.',
        description:
          'The Android Audio Window Manager normalizes speech into {{sampleRateHz}} Hz mono {{sampleFormat}} ({{encoding}}) and slices controlled sliding windows ({{maxWindowMs}} ms max window, {{strideMs}} ms stride, {{overlap}}% overlap).',
      },
      {
        number: '04',
        stage: 'SECURE STREAMING',
        title: '4. Windows are securely transmitted to the backend.',
        description:
          'Each sequenced window (W001, W002, W003...) is transmitted over an encrypted WebSocket (WSS/TLS) connection to the VOICE SHIELD backend.',
      },
      {
        number: '05',
        stage: 'VOICE IMPERSONATION / AUTHENTICITY ANALYSIS',
        title: '5. AI/ML analysis evaluates voice signals.',
        description:
          'The backend ingests each window directly (without double-windowing) and evaluates probabilistic voice authenticity and impersonation signals via {{modelName}}.',
      },
      {
        number: '06',
        stage: 'TEMPORAL EVIDENCE',
        title: '6. Evidence accumulates across the interaction.',
        description:
          'Rather than treating a single window as definitive, Temporal Consistency & Evidence Decision (Basic TCED) tracks how acoustic and conversational signals evolve over the call.',
      },
      {
        number: '07',
        stage: 'RISK ASSESSMENT',
        title: '7. Risk is assessed.',
        description:
          'Accumulated window probabilities and fraud risk signals are synthesized into a session-level risk assessment and confidence score.',
      },
      {
        number: '08',
        stage: 'PREVENTION / DECISION SUPPORT',
        title: '8. The user receives decision-support guidance.',
        description:
          'VOICE SHIELD surfaces clear risk indicators and recommended verification actions to assist the user in making a safer decision in real time.',
      },
    ],
    currentBadge: 'CURRENT',
    androidPathTitle: 'Android Real-Time WebSocket Path',
    androidPathDesc:
      'Android owns real-time audio windowing. Each window (W001: 0–2500 ms, W002: 0–5000 ms, W003: 2500–7500 ms...) is sent over WSS/TLS and evaluated directly by the backend without double-windowing.',
    androidPathNote:
      'Supports incremental session risk updates while a voice interaction is still in progress.',
    webPathTitle: 'Web Audio Evaluation Path',
    webPathDesc:
      'Allows evaluators to upload audio files (WAV, MP3, FLAC, M4A) from the browser to inspect voice authenticity scores, segment timelines, and conversational risk indicators.',
    webPathCta: 'Evaluate Audio Sample in Live Demo',
    decisionSupportTitle: 'Real-Time Human Decision Support:',
    decisionSupportBody:
      'VOICE SHIELD is designed to assist users during high-risk calls by surfacing probabilistic risk signals and verification reminders. AI-generated signals are probabilistic indicators and should not be treated as definitive proof of identity, fraud or malicious intent.',
  },
  docs: {
    subtitle:
      'Official technical documentation covering system architecture, real-time Android audio windowing, FastAPI WebSocket & REST interfaces, and probabilistic AI/ML voice risk assessment.',
    pipelineTitle: 'End-to-End Voice Security Pipeline',
    pipelineDesc:
      'Real-Time AI-Powered Voice Impersonation Detection, Prevention & Risk Assessment across Android call capture and FastAPI inference.',
    archTitle: 'System Architecture',
    archDesc:
      'Detailed topology of the Android client, FastAPI service boundary, V1 Render/SQLite baseline, and V2 AWS RDS PostgreSQL stabilization track.',
    archCta: 'Read Architecture Spec',
    androidTitle: 'Android Client & Windowing',
    androidDesc:
      'Specification for the Android Audio Window Manager (16 kHz mono pcm_s16le, 5000 ms max window, 2500 ms stride, 50% overlap).',
    androidCta: 'Read Android Spec',
    mlTitle: 'Real-Time AI / ML Pipeline',
    mlDesc:
      'Voice authenticity analysis ({{modelName}}), Temporal Consistency & Evidence Decision (Basic TCED), and planned LACR/AASIST-L routing.',
    mlCta: 'Read AI / ML Spec',
    apiTitle: 'Backend & API Specification',
    apiDescPrefix: 'Endpoint documentation for',
    apiDescMiddle: 'and real-time WebSocket window streaming.',
    apiCta: 'Read API Reference',
    boundaryTitle: 'Responsible Engineering Boundary:',
    boundaryBody:
      'AI-generated signals are probabilistic indicators and should not be treated as definitive proof of identity, fraud or malicious intent.',
  },
  docSidebar: {
    overview: 'Overview',
    gettingStarted: 'Getting Started',
    architecture: 'Architecture',
    systemModules: 'System Modules',
    backendApi: 'Backend & API',
    androidClient: 'Android Client',
    realtimeAiMl: 'Real-Time AI / ML',
    reference: 'Reference',
    techStack: 'Technology Stack',
    securityPrivacy: 'Security & Privacy',
    productRoadmap: 'Product Roadmap',
    sourceCode: 'Source Code',
    restrictedTitle: 'Source access is currently restricted.',
    androidRepo: 'Android Repo',
    apiRepo: 'API Repo',
    docsRepo: 'Docs Repo',
  },
  footer: {
    subtitle: 'Real-Time AI-Powered Voice Impersonation Detection, Prevention & Risk Assessment',
  },
  home: {
    heroBadge: 'VOICE SHIELD - AI FOR A SAFER TOMORROW',
    heroLead:
      'Real-time AI-powered voice impersonation detection, prevention and risk assessment for safer voice interactions.',
    heroBody:
      'VOICE SHIELD is a real-time AI-powered voice security framework designed to detect potential voice impersonation, identify communication risk signals, support prevention workflows, and assist users in making safer decisions during voice interactions.',
    exploreBtn: 'Explore Voice Shield',
    requestDemoBtn: 'Request a Demo',
    tryLiveDemoBtn: 'Try Live Demo',
    highlightProbabilistic: 'Probabilistic Voice Analysis',
    highlightPrivacy: 'Privacy-Conscious Processing',
    highlightSupport: 'Human Decision Support',
    accessConsoleTitle: 'Web Analysis Console',
    accessConsoleDesc: 'Evaluate audio samples for suspicious voice & risk signals',
    accessHowTitle: 'How It Works',
    accessHowDesc: 'Real-time capture, windowing & decision support',
    accessAndroidTitle: 'Android Client',
    accessAndroidApk: 'Android {{version}} Client',
    accessAndroidDefault: 'On-device real-time audio capture',
    accessDocsTitle: 'Technical Docs',
    accessDocsDesc: 'Framework architecture, API contracts & privacy specs',
    maturityTitle: 'Framework Maturity',
    maturityCurrentBadge: 'CURRENT: V1 Baseline',
    statusCapture: 'Real-Time Audio Capture & Windowing',
    statusAnalysis: 'Voice Analysis & Risk Assessment',
    statusV2: 'PostgreSQL / Verification / Cybercrime',
    statusRoadmap: 'Organization & Multi-Region Scale',
    badgeCurrent: 'CURRENT',
    badgeInDev: 'IN DEVELOPMENT',
    badgeRoadmap: 'ROADMAP',
    badgeByDesign: 'BY DESIGN',
    problemBadge: 'Why Voice Safety Matters Now',
    problemTitle: 'Supporting Safer Decisions During High-Risk Voice Interactions',
    problemDesc:
      'Accessible voice cloning and low-latency speech synthesis have lowered the barrier for convincing voice impersonation. Modern communication threats combine synthetic speech with urgency and social engineering to pressure recipients before caller identity can be verified.',
    risk1Label: 'Risk Vector 01',
    risk1Title: 'AI Voice Impersonation & Cloning',
    risk1Desc:
      'Short reference audio can be used to synthesize familiar voices, creating impersonation risks involving relatives, executives, colleagues, or institutional representatives during live calls.',
    risk2Label: 'Risk Vector 02',
    risk2Title: 'Urgency, Coercion & Social Engineering',
    risk2Desc:
      'High-risk calls frequently rely on manufactured urgency, authority pretexts, or intimidation to rush individuals or support desks into acting without independent verification.',
    risk3Label: 'Risk Vector 03',
    risk3Title: 'Financial & Identity Fraud Exposure',
    risk3Desc:
      'Both individuals and verification teams face growing exposure to unauthorized payment requests, credential harvesting, and social-engineering scams conducted over voice channels.',
    capBadge: 'VOICE SHIELD Capability Model',
    capTitle: 'Detect, Analyze, Assess, Verify, Prevent & Respond',
    capDesc:
      'Organized around six structured operational pillars with transparent distinction between current capabilities and in-development tracks.',
    capExploreBtn: 'Explore Product Architecture',
    capDetectTitle: 'Voice Impersonation Detection',
    capDetectDesc:
      'Detects potential voice impersonation and suspicious synthetic speech signals across real-time call windows and uploaded voice samples.',
    capAnalyzeTitle: 'Real-Time Acoustic & Conversational Evidence',
    capAnalyzeDesc:
      'Evaluates 16 kHz mono PCM windows and conversational fraud indicators (such as urgency, coercion, and credential requests) as evidence accumulates.',
    capAssessTitle: 'Communication & Session-Level Risk',
    capAssessDesc:
      'Aggregates window-level probabilities over time (Basic TCED) to assess session-level communication risk without overreacting to isolated audio noise.',
    capVerifyTitle: 'Identity Verification Support',
    capVerifyDesc:
      'Supports contextual identity verification workflows to assist users and verification desks when caller authenticity is uncertain.',
    capPreventTitle: 'Prevention & Decision Support',
    capPreventDesc:
      'Provides timely risk indicators and actionable verification recommendations before users make unsafe financial or disclosure decisions.',
    capRespondTitle: 'Incident & Cybercrime Intelligence',
    capRespondDesc:
      'Supports evidence-oriented incident metadata and cybercrime intelligence workflows while preserving privacy-conscious ephemeral audio handling.',
    flowBadge: 'End-to-End Framework Flow',
    flowTitle: 'From Voice Interaction to Decision Support',
    flowDesc:
      'VOICE SHIELD goes beyond standalone file classification by coordinating real-time capture, controlled windowing, temporal evidence accumulation, and human-centered prevention guidance.',
    flowHowBtn: 'How It Works',
    flowTechBtn: 'Technology Stack',
    stepPrefix: 'STEP',
    flowSteps: [
      { step: '01', title: 'VOICE INTERACTION', detail: 'An active voice call or communication session begins.' },
      { step: '02', title: 'REAL-TIME AUDIO CAPTURE', detail: 'Audio is captured on the Android device via the Foreground Service.' },
      { step: '03', title: 'AUDIO WINDOWING', detail: 'Normalized into 16 kHz mono PCM windows (5000 ms max, 2500 ms stride).' },
      { step: '04', title: 'SECURE STREAMING', detail: 'Sequenced windows stream over encrypted WSS/TLS to the backend.' },
      { step: '05', title: 'VOICE IMPERSONATION / AUTHENTICITY ANALYSIS', detail: 'Probabilistic AI/ML evaluation inspects each window for suspicious voice signals.' },
      { step: '06', title: 'TEMPORAL EVIDENCE', detail: 'Evidence accumulates across successive windows (Basic TCED).' },
      { step: '07', title: 'RISK ASSESSMENT', detail: 'Session-level risk and confidence indicators are computed.' },
      { step: '08', title: 'PREVENTION / DECISION SUPPORT', detail: 'Actionable guidance assists the user before unsafe decisions are made.' },
    ],
    useCasesBadge: 'Target Applications & Use Cases',
    useCasesTitle: 'Who VOICE SHIELD Is Built For',
    useCasesDesc:
      'VOICE SHIELD is designed to support personal call safety today while evolving toward pilot evaluations and enterprise verification workflows.',
    uc1Title: 'Individual Users & Families',
    uc1Desc:
      'On-device call risk awareness to help individuals identify potential voice impersonation scams, urgency pretexts, and suspicious speech signals.',
    uc2Title: 'Banking & Financial Fraud Teams',
    uc2Desc:
      'Decision-support signals for high-risk telephone transactions, account recovery requests, and voice-assisted verification workflows.',
    uc3Title: 'Customer Support & Verification Desks',
    uc3Desc:
      'Real-time risk indicators to assist support agents when callers request sensitive account changes or urgent escalations.',
    uc4Title: 'Enterprise Security & Trust Teams',
    uc4Desc:
      'Decision support against executive voice impersonation, vishing campaigns, and social-engineering attempts targeting internal operations.',
    uc5Title: 'Telecom & Communication Platforms',
    uc5Desc:
      'API and streaming inspection hooks for communication providers exploring network-adjacent or client-assisted voice security.',
    uc6Title: 'Cybercrime Awareness & Safety Programs',
    uc6Desc:
      'Interactive demonstration and analysis tools for digital safety initiatives, researchers, and technical evaluators.',
    teamTitle: 'Engineering Team & Product Journey',
    teamDesc:
      'Connect with the engineers building VOICE SHIELD for real-time voice security, pilot evaluations, and technical incubation.',
    roleYuvateja: 'Applied AI Engineer & Systems Architect',
    roleVarun: 'MLOps Architect & ML Infrastructure Engineer',
    pubBadge: 'Engineering Publication & Pilot Inquiries',
    pubTitle: 'Why We Started Building VOICE SHIELD — Fighting AI Voice Impersonation',
    pubDesc:
      'Read the public engineering article on AWS Builder or get in touch for incubation, pilot demonstrations, and research collaboration.',
    pubReadBtn: 'Read on AWS Builder',
  },
  roadmap: {
    badge: 'Platform Maturity & Roadmap',
    title: 'Current Implementation vs. Roadmap',
    desc: 'Transparent demarcation between our current implemented V1 baseline, capabilities actively in V2 engineering development, and long-term product roadmap.',
    stage1Label: 'Real-Time Foundation',
    stage2Label: 'Expanded Verification',
    stage3Label: 'Organization Scale',
    currentImplemented: 'CURRENT / IMPLEMENTED',
    implementedBaseline: 'Implemented Baseline',
    currentCapabilities: 'Current Capabilities',
  },
  product: {
    title: 'VOICE SHIELD Product Capabilities',
    subtitle:
      'Real-Time AI-Powered Voice Impersonation Detection, Prevention & Risk Assessment across live calls and web evaluations.',
    requestDemoBtn: 'Request a Demo',
    tryWebDemoBtn: 'Try Web Analysis Demo',
    pillarsEyebrow: 'Six-Pillar Capability Model',
    pillarsHeading: 'DETECT • ANALYZE • ASSESS • PREVENT • VERIFY • RESPOND',
    pillarsSubtitle:
      'Each capability area below details its operational purpose, current implementation status, and transparent demarcation between active V1 foundations and V2/Roadmap tracks.',
    currentStatusLabel: 'Current Status: ',
    roadmapLabel: 'In Development / Roadmap: ',
    pillars: {
      detectTitle: 'VOICE IMPERSONATION DETECTION',
      detectPurpose:
        'Detects potential voice impersonation and suspicious synthetic speech signals during voice interactions and uploaded audio evaluations.',
      detectImpl:
        'Integrated voice authenticity analysis pipeline (Aurigin.AI in the current V1 baseline) inspecting 16 kHz mono PCM windows and uploaded audio recordings for probabilistic synthetic speech indicators.',
      detectRoadmap: 'Expanded multilingual acoustic spoofing models (AASIST-L) are in development.',
      analyzeTitle: 'REAL-TIME ANALYSIS',
      analyzePurpose:
        'Evaluates real-time acoustic and conversational evidence across active call streams without waiting for a call to end.',
      analyzeImpl:
        'Android Audio Window Manager slices controlled 16 kHz mono PCM windows (5000 ms max window, 2500 ms stride) and streams them over WSS/TLS to the FastAPI backend for direct window analysis.',
      analyzeRoadmap: 'Expanded real-time conversational risk signal extraction is in development.',
      assessTitle: 'RISK ASSESSMENT',
      assessPurpose:
        'Computes communication and session-level risk by aggregating evidence across sequential windows rather than relying on isolated single-frame predictions.',
      assessImpl:
        'Detection Decision Engine applies Basic TCED (Temporal Consistency & Evidence Decision) across successive windows, combining acoustic probabilities and transcript risk indicators into a session risk score.',
      assessRoadmap: 'Dynamic Spoof Risk (DSR) calibration across multilingual routing groups is in development.',
      preventTitle: 'PREVENTION',
      preventPurpose:
        'Provides timely risk guidance and decision support before users make unsafe financial, disclosure, or authorization decisions.',
      preventImpl:
        'Surfaces structured risk levels (Low, Medium, High, Critical), confidence metrics, and actionable verification recommendations to assist human decision-making.',
      preventRoadmap: 'Organization policy alerting and contact-center desk prevention hooks are on the long-term roadmap.',
      verifyTitle: 'IDENTITY VERIFICATION',
      verifyPurpose:
        'Supports identity verification workflows when a caller claims authority, urgency, or institutional identity.',
      verifyImpl:
        'Currently provides human verification guidance prompts alongside probabilistic voice analysis results.',
      verifyRoadmap:
        'Dedicated multi-factor identity verification workflows and contextual caller verification protocols are actively in development.',
      respondTitle: 'CYBERCRIME INTELLIGENCE',
      respondPurpose:
        'Supports evidence-oriented incident tracking, scam pattern recognition, and cybercrime intelligence workflows.',
      respondImpl:
        'Retains lightweight session decision metadata (without storing raw call audio) and highlights scam-related transcript indicators on the Web analysis console.',
      respondRoadmap:
        'PostgreSQL-backed session telemetry (AWS RDS V2 track) and structured cybercrime intelligence signals are in development.',
    },
    surfacesHeading: 'Implemented Platform Surfaces',
    surfaceAndroidTitle: 'Android Real-Time Client',
    surfaceAndroidDesc:
      'Captures audio on the Android device during active calls, executes controlled 16 kHz PCM windowing, and streams windows over WSS/TLS for live risk assessment.',
    surfaceAndroidBtn: 'Android Client Details',
    surfaceWebTitle: 'Web Audio Analysis Console',
    surfaceWebDescPrefix: 'Browser-based evaluation interface connected to',
    surfaceWebDescSuffix:
      'for inspecting voice authenticity probabilities, segment timelines, and fraud risk indicators.',
    surfaceWebBtn: 'Open Live Demo',
    surfacePrivacyTitle: 'Privacy-Conscious Voice Processing',
    surfacePrivacyDesc:
      'Raw call audio is processed ephemerally in memory and never retained in backend databases, object storage, or application logs.',
    surfacePrivacyBtn: 'Security & Responsible AI',
    statementTitle: 'Responsible AI & Decision-Support Statement',
    statementBody:
      'AI-generated signals are probabilistic indicators and should not be treated as definitive proof of identity, fraud or malicious intent. VOICE SHIELD is engineered to detect potential risk signals, assess probability, and provide human-in-the-loop decision support rather than claiming guaranteed fraud prevention.',
  },
};
