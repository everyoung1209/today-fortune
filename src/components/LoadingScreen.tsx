import React, { useEffect, useState } from 'react';
import { Star } from 'lucide-react';

const LOADING_STEPS = [
  '운명의 별자리를 분석하고 있습니다.',
  '오늘의 시간과 기운의 조화를 계산하고 있습니다.',
  '분야별 상세 운세와 점수를 도출하고 있습니다.',
  '오늘 당신에게 찾아온 행운의 메시지를 작성하고 있습니다.'
];

export const LoadingScreen: React.FC = () => {
  const [progress, setProgress] = useState(25);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    // Increment progress
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 94) return 94;
        const inc = Math.floor(Math.random() * 12) + 6;
        return Math.min(prev + inc, 94);
      });
    }, 450);

    // Rotate step text
    const textTimer = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 1200);

    return () => {
      clearInterval(progressTimer);
      clearInterval(textTimer);
    };
  }, []);

  return (
    <div className="w-full min-h-[65vh] flex flex-col justify-center items-center px-4 relative z-10 text-center animate-fade-in">
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,217,223,0.35)_0%,rgba(254,248,244,0)_70%)] pointer-events-none" />

      {/* Bouncing Star Animation */}
      <div className="w-32 h-32 mb-8 flex items-center justify-center relative">
        <div className="absolute inset-0 rounded-full bg-[#FFB7C5]/20 blur-xl animate-pulse" />
        <div className="bounce-spin">
          <Star className="w-20 h-20 text-[#864e5a] fill-[#864e5a]" />
        </div>
      </div>

      {/* Loading Text */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-[#864e5a] font-bold text-center mb-4 pulse-glow tracking-tight">
        오늘 당신의 운세는...?
      </h1>

      <p className="text-base sm:text-lg text-[#514345]/85 text-center font-medium max-w-md h-7 transition-all duration-300">
        {LOADING_STEPS[stepIndex]}
      </p>

      {/* Loading Progress Indicator */}
      <div className="mt-10 w-56 sm:w-64 h-2.5 bg-[#f3ede9] rounded-full overflow-hidden shadow-inner p-0.5 border border-[#eedfd6]">
        <div
          className="h-full bg-gradient-to-r from-[#FFB7C5] to-[#864e5a] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};
