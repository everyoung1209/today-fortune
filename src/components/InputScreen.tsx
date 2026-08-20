import React, { useState, useEffect } from 'react';
import { Heart, Info, RotateCcw, Sparkles } from 'lucide-react';
import { Gender, UserBirthInfo } from '../types';

interface InputScreenProps {
  onSubmit: (info: UserBirthInfo) => void;
  savedInfo: UserBirthInfo | null;
  onClearSavedInfo: () => void;
}

export const InputScreen: React.FC<InputScreenProps> = ({
  onSubmit,
  savedInfo,
  onClearSavedInfo,
}) => {
  const [year, setYear] = useState<string>(savedInfo?.year || '1995');
  const [month, setMonth] = useState<string>(savedInfo?.month || '05');
  const [day, setDay] = useState<string>(savedInfo?.day || '20');
  const [gender, setGender] = useState<Gender>(savedInfo?.gender || 'female');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (savedInfo) {
      setYear(savedInfo.year);
      setMonth(savedInfo.month);
      setDay(savedInfo.day);
      setGender(savedInfo.gender);
    }
  }, [savedInfo]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const y = parseInt(year, 10);
    const m = parseInt(month, 10);
    const d = parseInt(day, 10);

    const currentYear = new Date().getFullYear();
    if (isNaN(y) || y < 1900 || y > currentYear) {
      setError(`올바른 출생 연도(1900~${currentYear})를 입력해주세요.`);
      return;
    }

    if (isNaN(m) || m < 1 || m > 12) {
      setError('올바른 생월(01~12)을 선택해주세요.');
      return;
    }

    // Validate day in month
    const maxDays = new Date(y, m, 0).getDate();
    if (isNaN(d) || d < 1 || d > maxDays) {
      setError(`선택하신 ${m}월은 1일부터 ${maxDays}일까지 입력할 수 있습니다.`);
      return;
    }

    onSubmit({
      year: String(y),
      month: String(m).padStart(2, '0'),
      day: String(d).padStart(2, '0'),
      gender,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center gap-10 py-6 sm:py-10 px-4 relative z-10">
      {/* Main Input Bubble Card */}
      <div className="w-full bubble-card p-6 sm:p-10 md:p-12 flex flex-col items-center text-center shadow-[0_16px_40px_-10px_rgba(255,183,197,0.35)]">
        {/* Saved profile indicator banner if available */}
        {savedInfo && (
          <div className="w-full mb-6 py-2 px-4 rounded-full bg-[#FFF4BD]/60 border border-[#eee3ad] text-xs sm:text-sm text-[#4A3F6B] flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-[#864e5a]" />
              저장된 생년월일을 불러왔습니다
            </span>
            <button
              type="button"
              onClick={onClearSavedInfo}
              className="text-xs text-[#864e5a] hover:underline flex items-center gap-1 font-semibold"
            >
              <RotateCcw className="w-3 h-3" />
              초기화
            </button>
          </div>
        )}

        {/* Hero Title */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl text-[#864e5a] mb-3 font-bold tracking-tight">
          오늘 하루, 어떤 일이 기다리고 있을까요? ✨
        </h1>
        <p className="text-base sm:text-lg text-[#514345]/90 mb-8 sm:mb-10 font-medium">
          생년월일을 입력하고 오늘의 운세를 확인해보세요.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col gap-6">
          {/* Date of Birth row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
            <div className="flex flex-col text-left">
              <label htmlFor="birth-year" className="text-xs sm:text-sm font-bold text-[#864e5a] mb-2 pl-3">
                Year (출생연도)
              </label>
              <input
                id="birth-year"
                type="number"
                min="1900"
                max={new Date().getFullYear()}
                placeholder="1995"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                required
                className="w-full bubble-input text-[#1d1b19] font-semibold text-center p-3 px-5 text-base sm:text-lg"
              />
            </div>

            <div className="flex flex-col text-left">
              <label htmlFor="birth-month" className="text-xs sm:text-sm font-bold text-[#864e5a] mb-2 pl-3">
                Month (월)
              </label>
              <div className="relative">
                <select
                  id="birth-month"
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  required
                  className="w-full bubble-input text-[#1d1b19] font-semibold text-center p-3 px-5 text-base sm:text-lg cursor-pointer appearance-none bg-white"
                >
                  <option value="" disabled>
                    MM
                  </option>
                  {Array.from({ length: 12 }, (_, i) => {
                    const val = String(i + 1).padStart(2, '0');
                    return (
                      <option key={val} value={val}>
                        {val}월
                      </option>
                    );
                  })}
                </select>
                <span className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-xs text-[#864e5a]">
                  ▼
                </span>
              </div>
            </div>

            <div className="flex flex-col text-left">
              <label htmlFor="birth-day" className="text-xs sm:text-sm font-bold text-[#864e5a] mb-2 pl-3">
                Day (일)
              </label>
              <input
                id="birth-day"
                type="number"
                min="1"
                max="31"
                placeholder="01"
                value={day}
                onChange={(e) => setDay(e.target.value)}
                required
                className="w-full bubble-input text-[#1d1b19] font-semibold text-center p-3 px-5 text-base sm:text-lg"
              />
            </div>
          </div>

          {/* Gender Selection */}
          <div className="w-full mt-2">
            <label className="block text-center sm:text-left text-xs sm:text-sm font-bold text-[#864e5a] mb-2 pl-3">
              Gender (성별)
            </label>
            <div className="flex justify-center gap-8 bg-white py-3 px-6 rounded-full border-2 border-[#FFF4BD] shadow-sm">
              <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={gender === 'male'}
                  onChange={() => setGender('male')}
                  className="w-5 h-5 text-[#864e5a] accent-[#FFB7C5] cursor-pointer"
                />
                <span className={`text-base font-semibold transition-colors ${
                  gender === 'male' ? 'text-[#864e5a]' : 'text-[#514345]/70'
                }`}>
                  Male (남성)
                </span>
              </label>

              <label className="flex items-center gap-2.5 cursor-pointer group select-none">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={gender === 'female'}
                  onChange={() => setGender('female')}
                  className="w-5 h-5 text-[#864e5a] accent-[#FFB7C5] cursor-pointer"
                />
                <span className={`text-base font-semibold transition-colors ${
                  gender === 'female' ? 'text-[#864e5a]' : 'text-[#514345]/70'
                }`}>
                  Female (여성)
                </span>
              </label>
            </div>
          </div>

          {error && (
            <div className="p-3 bg-[#ffdad6] text-[#93000a] text-sm rounded-2xl font-medium">
              {error}
            </div>
          )}

          {/* CTA Button */}
          <button
            type="submit"
            className="mt-6 w-full sm:w-auto sm:min-w-[260px] mx-auto py-4 px-10 rounded-full text-white font-bold text-lg bubble-button flex items-center justify-center gap-2 cursor-pointer transition-all"
          >
            <span>오늘의 운세 보기</span>
            <Heart className="w-5 h-5 fill-white" />
          </button>
        </form>
      </div>

      {/* Informational bubble card */}
      <div className="w-full bubble-card p-6 sm:p-8 text-center flex flex-col items-center gap-2.5">
        <h2 className="text-lg sm:text-xl font-bold text-[#864e5a] flex items-center justify-center gap-2">
          <Info className="w-5 h-5 text-[#FFB7C5]" />
          오늘의 운세란?
        </h2>
        <p className="text-sm sm:text-base text-[#514345] leading-relaxed max-w-lg">
          운세는 하루의 흐름을 가늠해보는 작은 힌트입니다. 지나치게 맹신하기보다는, 긍정적인 에너지를 얻는 재미로 참고해주세요. 당신의 하루를 응원합니다. 🌸
        </p>
      </div>
    </div>
  );
};
