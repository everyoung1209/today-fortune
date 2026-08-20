import React from 'react';
import { Share2, User, Sparkles } from 'lucide-react';

interface HeaderProps {
  onOpenShare?: () => void;
  onOpenInfo?: () => void;
  hasSavedProfile?: boolean;
  onResetToInput?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenShare,
  onOpenInfo,
  hasSavedProfile,
  onResetToInput,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#fef8f4]/85 backdrop-blur-md border-b border-[#f3ede9]/80 shadow-[0_4px_20px_-10px_rgba(255,183,197,0.15)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex justify-between items-center">
        <button
          onClick={onResetToInput}
          className="flex items-center gap-2 group cursor-pointer text-left transition-transform duration-200 active:scale-95"
          title="첫 화면으로 돌아가기"
        >
          <div className="w-8 h-8 rounded-full bg-[#FFB7C5]/30 flex items-center justify-center text-[#864e5a] group-hover:bg-[#FFB7C5]/50 transition-colors">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-xl sm:text-2xl text-[#4A3F6B] tracking-tight group-hover:text-[#864e5a] transition-colors">
            Today's Fortune
          </span>
        </button>

        <div className="flex items-center gap-2 sm:gap-3">
          {onOpenShare && (
            <button
              onClick={onOpenShare}
              className="p-2.5 rounded-full text-[#5c5d6e] hover:text-[#864e5a] hover:bg-[#FFB7C5]/20 active:scale-95 transition-all"
              aria-label="운세 공유하기"
              title="운세 공유하기"
            >
              <Share2 className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={onOpenInfo}
            className="p-2.5 rounded-full text-[#5c5d6e] hover:text-[#864e5a] hover:bg-[#FFB7C5]/20 active:scale-95 transition-all relative"
            aria-label="서비스 정보 및 내 정보 관리"
            title="서비스 정보 및 내 정보 관리"
          >
            <User className="w-5 h-5" />
            {hasSavedProfile && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FFB7C5] ring-2 ring-white" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
