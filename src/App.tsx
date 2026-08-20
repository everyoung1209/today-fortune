/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { InputScreen } from './components/InputScreen';
import { LoadingScreen } from './components/LoadingScreen';
import { ResultScreen } from './components/ResultScreen';
import { FloatingParticles } from './components/FloatingParticles';
import { ShareModal } from './components/ShareModal';
import { InfoModal } from './components/InfoModal';
import { FortuneResult, UserBirthInfo } from './types';
import { generateDeterministicFortune, getTodayDateString } from './utils/fortuneGenerator';

const STORAGE_KEY = 'todays_fortune_user_profile';
const LAST_RESULT_KEY = 'todays_fortune_last_result';

export default function App() {
  const [screen, setScreen] = useState<'input' | 'loading' | 'result'>('input');
  const [savedInfo, setSavedInfo] = useState<UserBirthInfo | null>(null);
  const [fortuneResult, setFortuneResult] = useState<FortuneResult | null>(null);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [infoModalTab, setInfoModalTab] = useState<'privacy' | 'terms' | 'contact' | 'profile'>('profile');

  // Load saved profile on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as UserBirthInfo;
        setSavedInfo(parsed);
      }

      // Check if there is already a cached result for today
      const cached = localStorage.getItem(LAST_RESULT_KEY);
      if (cached) {
        const parsedResult = JSON.parse(cached) as { dateRaw: string; result: FortuneResult };
        if (parsedResult.dateRaw === getTodayDateString() && parsedResult.result) {
          // Keep cached result ready if user wants to see it immediately
          setFortuneResult(parsedResult.result);
        }
      }
    } catch (e) {
      console.warn('LocalStorage access warning:', e);
    }
  }, []);

  const handleFetchFortune = async (info: UserBirthInfo) => {
    // Save to LocalStorage
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(info));
      setSavedInfo(info);
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }

    setScreen('loading');

    const birthDate = `${info.year}-${info.month}-${info.day}`;
    const todayDate = getTodayDateString();

    const startTime = Date.now();

    try {
      const res = await fetch('/api/fortune', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          birthDate,
          gender: info.gender,
          todayDate,
        }),
      });

      if (!res.ok) {
        throw new Error('API response not ok');
      }

      const data = (await res.json()) as FortuneResult;

      // Ensure minimum loading animation duration for smooth delightful UX
      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 1800 - elapsedTime);

      setTimeout(() => {
        setFortuneResult(data);
        setScreen('result');
        try {
          localStorage.setItem(
            LAST_RESULT_KEY,
            JSON.stringify({ dateRaw: todayDate, result: data })
          );
        } catch {
          // Ignore storage quota error
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, remainingTime);
    } catch (err) {
      console.warn('Error fetching fortune from API, using deterministic generation', err);
      const fallback = generateDeterministicFortune(birthDate, info.gender, todayDate);

      const elapsedTime = Date.now() - startTime;
      const remainingTime = Math.max(0, 1500 - elapsedTime);

      setTimeout(() => {
        setFortuneResult(fallback);
        setScreen('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }, remainingTime);
    }
  };

  const handleClearSavedInfo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(LAST_RESULT_KEY);
      setSavedInfo(null);
    } catch (e) {
      console.warn('LocalStorage clear failed:', e);
    }
  };

  const handleOpenInfo = (tab: 'privacy' | 'terms' | 'contact' | 'profile' = 'profile') => {
    setInfoModalTab(tab);
    setInfoModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col pastel-bg relative overflow-x-hidden">
      {/* Floating Particles Atmosphere */}
      <FloatingParticles />

      {/* Header */}
      <Header
        onOpenShare={screen === 'result' ? () => setShareModalOpen(true) : undefined}
        onOpenInfo={() => handleOpenInfo('profile')}
        hasSavedProfile={!!savedInfo}
        onResetToInput={() => setScreen('input')}
      />

      {/* Main Screen Content */}
      <main className="flex-1 flex flex-col items-center justify-center relative z-10 w-full">
        {screen === 'input' && (
          <InputScreen
            onSubmit={handleFetchFortune}
            savedInfo={savedInfo}
            onClearSavedInfo={handleClearSavedInfo}
          />
        )}

        {screen === 'loading' && <LoadingScreen />}

        {screen === 'result' && fortuneResult && (
          <ResultScreen
            fortune={fortuneResult}
            onReset={() => setScreen('input')}
            onShare={() => setShareModalOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenInfoModal={handleOpenInfo} />

      {/* Share Modal */}
      {shareModalOpen && fortuneResult && (
        <ShareModal
          fortune={fortuneResult}
          onClose={() => setShareModalOpen(false)}
        />
      )}

      {/* Service Info / Privacy / Settings Modal */}
      {infoModalOpen && (
        <InfoModal
          initialTab={infoModalTab}
          savedInfo={savedInfo}
          onClearSavedInfo={handleClearSavedInfo}
          onClose={() => setInfoModalOpen(false)}
        />
      )}
    </div>
  );
}
