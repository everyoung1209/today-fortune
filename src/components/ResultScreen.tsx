import React from 'react';
import {
  Sun,
  Heart,
  Coins,
  Briefcase,
  ShieldCheck,
  Users,
  Palette,
  Watch,
  Clock,
  Compass,
  Gift,
  Star,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { FortuneResult } from '../types';

interface ResultScreenProps {
  fortune: FortuneResult;
  onReset: () => void;
  onShare: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  fortune,
  onReset,
  onShare,
}) => {
  // Calculate circular stroke dashoffset for score (0..100)
  const radius = 45;
  const circumference = 2 * Math.PI * radius; // ~282.74
  const strokeDashoffset = circumference - (fortune.totalScore / 100) * circumference;

  const renderStars = (starCount: number) => {
    return (
      <div className="flex text-[#FFF4BD] items-center gap-0.5">
        {Array.from({ length: 5 }, (_, i) => {
          const isFilled = i < starCount;
          return (
            <Star
              key={i}
              className={`w-4 h-4 sm:w-5 sm:h-5 ${
                isFilled
                  ? 'fill-[#fcd34d] text-[#fcd34d]'
                  : 'fill-[#e7e1de] text-[#e7e1de]'
              }`}
            />
          );
        })}
      </div>
    );
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-12 sm:gap-16 relative z-10">
      {/* 1. Hero / Score Section */}
      <section className="flex flex-col items-center text-center gap-6 pt-4">
        {/* Date Pill */}
        <div className="text-xs sm:text-sm text-[#5c5d6e] font-bold tracking-wider bg-[#E6E6FA]/45 px-5 py-2 rounded-full border border-[#d8d8f0] shadow-sm">
          {fortune.date}
        </div>

        {/* Circular Score Gauge */}
        <div className="relative w-52 h-52 sm:w-64 sm:h-64 rounded-full flex items-center justify-center glow-effect-pastel bg-white border-4 border-[#FFF4BD]/60 shadow-[0_12px_36px_-8px_rgba(255,183,197,0.4)]">
          <svg className="absolute inset-0 w-full h-full -rotate-90 p-3" viewBox="0 0 100 100">
            {/* Background ring */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#f8f2ef"
              strokeWidth="7"
            />
            {/* Progress ring */}
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              stroke="#FFB7C5"
              strokeWidth="7"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          <div className="flex flex-col items-center z-10 select-none">
            <span className="text-xs sm:text-sm font-bold text-[#5c5d6e] mb-1">
              오늘의 종합 점수
            </span>
            <div className="flex items-baseline justify-center">
              <span className="text-4xl sm:text-5xl font-black text-[#4A3F6B] tracking-tight">
                {fortune.totalScore}
              </span>
              <span className="text-xl sm:text-2xl font-bold text-[#5c5d6e]/80 ml-1">
                점
              </span>
            </div>
            <span className="mt-1 px-3 py-0.5 rounded-full text-xs font-bold bg-[#FFB7C5]/30 text-[#864e5a]">
              {fortune.grade}
            </span>
          </div>
        </div>

        {/* Today's Quote Card */}
        <div className="pastel-panel p-6 sm:p-8 max-w-2xl w-full text-center bg-white/95">
          <p className="text-lg sm:text-2xl font-bold text-[#4A3F6B] leading-relaxed whitespace-pre-line">
            {fortune.message}
          </p>
        </div>
      </section>

      {/* 2. Detailed Category Fortunes */}
      <section className="flex flex-col gap-8">
        <div className="text-center flex items-center justify-center gap-2 sm:gap-3">
          <Star className="w-5 h-5 text-[#FFB7C5] fill-[#FFB7C5]" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#4A3F6B] tracking-tight">
            상세 운세
          </h2>
          <Star className="w-5 h-5 text-[#FFB7C5] fill-[#FFB7C5]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 전체운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#E6E6FA] flex items-center justify-center text-[#4A3F6B] shadow-sm">
                    <Sun className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">전체운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.overall.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.overall.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.overall.text}
              </p>
            </div>
          </div>

          {/* 연애운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFB7C5]/35 flex items-center justify-center text-[#864e5a] shadow-sm">
                    <Heart className="w-6 h-6 fill-[#864e5a]" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">연애운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.love.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.love.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.love.text}
              </p>
            </div>
          </div>

          {/* 금전운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#C1E1C1]/40 flex items-center justify-center text-[#4A3F6B] shadow-sm">
                    <Coins className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">금전운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.money.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.money.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.money.text}
              </p>
            </div>
          </div>

          {/* 직장/사업운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF4BD]/70 flex items-center justify-center text-[#4A3F6B] shadow-sm">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">직장/사업운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.work.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.work.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.work.text}
              </p>
            </div>
          </div>

          {/* 건강운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#f3ede9] flex items-center justify-center text-[#864e5a] shadow-sm">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">건강운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.health.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.health.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.health.text}
              </p>
            </div>
          </div>

          {/* 인간관계운 */}
          <div className="pastel-panel p-6 flex flex-col justify-between gap-4 hover:-translate-y-1.5 transition-transform duration-300">
            <div>
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#FFF9F5] border-2 border-[#FFB7C5]/40 flex items-center justify-center text-[#864e5a] shadow-sm">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-[#4A3F6B]">인간관계운</h3>
                    <span className="text-xs font-semibold text-[#864e5a]">{fortune.relationship.score}점</span>
                  </div>
                </div>
                {renderStars(fortune.relationship.stars)}
              </div>
              <p className="text-sm sm:text-base text-[#514345] leading-relaxed font-medium">
                {fortune.relationship.text}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Lucky Info Section */}
      <section className="pastel-panel p-6 sm:p-10 relative overflow-hidden bg-gradient-to-br from-white via-[#FFF9F5] to-[#f8f2ef]">
        {/* Soft decorative background orb */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#FFB7C5]/25 rounded-full blur-3xl pointer-events-none" />

        <h3 className="text-xl sm:text-2xl font-bold text-[#4A3F6B] mb-6 flex items-center gap-2 relative z-10">
          <Gift className="w-6 h-6 text-[#864e5a]" />
          오늘의 행운 아이템
        </h3>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 relative z-10">
          {/* Lucky Number */}
          <div className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm border border-[#f3ede9]">
            <div className="w-13 h-13 rounded-full bg-[#FFF4BD]/60 flex items-center justify-center text-[#4A3F6B] font-bold text-xl">
              {fortune.luck.number}
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#5c5d6e]">행운의 숫자</span>
          </div>

          {/* Lucky Color */}
          <div className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm border border-[#f3ede9]">
            <div className="w-13 h-13 rounded-full bg-[#E6E6FA] flex items-center justify-center text-[#4A3F6B]">
              <Palette className="w-6 h-6" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#4A3F6B]">{fortune.luck.color}</span>
            <span className="text-[11px] text-[#5c5d6e]">행운의 색</span>
          </div>

          {/* Lucky Item */}
          <div className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm border border-[#f3ede9]">
            <div className="w-13 h-13 rounded-full bg-[#C1E1C1]/50 flex items-center justify-center text-[#4A3F6B]">
              <Watch className="w-6 h-6" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#4A3F6B]">{fortune.luck.item}</span>
            <span className="text-[11px] text-[#5c5d6e]">행운의 아이템</span>
          </div>

          {/* Lucky Time */}
          <div className="bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm border border-[#f3ede9]">
            <div className="w-13 h-13 rounded-full bg-[#FFB7C5]/40 flex items-center justify-center text-[#864e5a]">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#4A3F6B]">{fortune.luck.time}</span>
            <span className="text-[11px] text-[#5c5d6e]">행운의 시간</span>
          </div>

          {/* Lucky Direction */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 bg-white rounded-2xl p-5 flex flex-col items-center justify-center text-center gap-2.5 shadow-sm border border-[#f3ede9]">
            <div className="w-13 h-13 rounded-full bg-[#eee3ad]/60 flex items-center justify-center text-[#4A3F6B]">
              <Compass className="w-6 h-6" />
            </div>
            <span className="text-xs sm:text-sm font-bold text-[#4A3F6B]">{fortune.luck.direction}</span>
            <span className="text-[11px] text-[#5c5d6e]">행운의 방향</span>
          </div>
        </div>
      </section>

      {/* 4. Actions & Share */}
      <section className="flex flex-col items-center gap-5 pb-6">
        <button
          onClick={onShare}
          className="w-full sm:w-auto px-10 py-4.5 rounded-full text-[#4A3F6B] font-bold text-lg sm:text-xl bubble-button flex items-center justify-center gap-3 cursor-pointer shadow-[0_12px_28px_-6px_rgba(255,183,197,0.8)]"
        >
          <Heart className="w-6 h-6 fill-[#4A3F6B]" />
          <span>오늘의 운세 공유하기</span>
        </button>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <button
            onClick={onReset}
            className="px-5 py-2.5 rounded-full bg-white/80 border border-[#f3ede9] hover:bg-white text-[#5c5d6e] font-semibold flex items-center gap-1.5 transition-all active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            생년월일 다시 입력하기
          </button>

          {fortune.isAiGenerated && (
            <span className="px-3.5 py-1 rounded-full bg-[#FFB7C5]/20 text-[#864e5a] text-xs font-semibold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              AI 맞춤 분석 완료
            </span>
          )}
        </div>

        <p className="text-xs text-[#837375] text-center mt-2">
          매일 자정(00:00) 새로운 하루의 운세가 갱신됩니다. 내일 또 확인해보세요! 🌸
        </p>
      </section>
    </div>
  );
};
