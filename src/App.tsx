/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Home } from './pages/Home';
import { Product } from './pages/Product';
import { HowItWorks } from './pages/HowItWorks';
import { Technology } from './pages/Technology';
import { Roadmap } from './pages/Roadmap';
import { Contact } from './pages/Contact';
import { Demo } from './pages/Demo';
import { Dashboard } from './pages/Dashboard';
import { CallHistory } from './pages/CallHistory';
import { CallReport } from './pages/CallReport';
import { Settings } from './pages/Settings';
import { Download } from './pages/Download';
import { GitHub } from './pages/GitHub';
import { Docs } from './pages/Docs';
import { Architecture } from './pages/docs/Architecture';
import { AndroidApp } from './pages/docs/AndroidApp';
import { MLPipeline } from './pages/docs/MLPipeline';
import { ApiDocs } from './pages/ApiDocs';
import { ApiPlayground } from './pages/ApiPlayground';
import { About } from './pages/About';
import { Security } from './pages/Security';
import { Releases } from './pages/Releases';
import { NotFound } from './pages/NotFound';
import {
  OnboardingModal,
  ONBOARDING_STORAGE_KEY,
} from './components/onboarding/OnboardingModal';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState<boolean>(() => {
    try {
      return localStorage.getItem(ONBOARDING_STORAGE_KEY) !== 'true';
    } catch {
      return false;
    }
  });

  return (
    <BrowserRouter>
      <OnboardingModal
        open={showOnboarding}
        onClose={() => setShowOnboarding(false)}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/history" element={<CallHistory />} />
        <Route path="/reports/:id" element={<CallReport />} />
        <Route
          path="/settings"
          element={<Settings onReplayOnboarding={() => setShowOnboarding(true)} />}
        />
        <Route path="/product" element={<Product />} />
        <Route path="/how-it-works" element={<HowItWorks />} />
        <Route path="/technology" element={<Technology />} />
        <Route path="/roadmap" element={<Roadmap />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/demo" element={<Demo />} />
        <Route path="/download" element={<Download />} />
        <Route path="/github" element={<GitHub />} />
        
        {/* Documentation Routes */}
        <Route path="/docs" element={<Docs />} />
        <Route path="/docs/architecture" element={<Architecture />} />
        <Route path="/docs/android" element={<AndroidApp />} />
        <Route path="/docs/ml" element={<MLPipeline />} />
        <Route path="/docs/api" element={<ApiDocs />} />
        
        <Route path="/api" element={<ApiPlayground />} />
        <Route path="/about" element={<About />} />
        <Route path="/security" element={<Security />} />
        <Route path="/releases" element={<Releases />} />
        
        {/* 404 Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
