import React, { useState } from 'react';
import { X, Copy, Check, Share2, Sparkles } from 'lucide-react';
import { FortuneResult } from '../types';

interface ShareModalProps {
  fortune: FortuneResult;
  onClose: () => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({ fortune, onClose }) => {
  const [copied, setCopied] = useState(false);

  const starString = '⭐'.repeat(fortune.overall.stars);

  const shareText = `🔮 [오늘의 운세 - Today's Fortune]
📅 ${fortune.date}

⭐ 오늘의 종합 점수: ${fortune.totalScore}점 ${starString} (${fortune.grade})

💌 오늘의 한마디:
${fortune.message}

❤️ 연애운: ${fortune.love.score}점
💰 금전운: ${fortune.money.score}점
💼 직장운: ${fortune.work.score}점
💪 건강운: ${fortune.health.score}점
👥 인간관계운: ${fortune.relationship.score}점

🍀 행운의 숫자: ${fortune.luck.number}
🎨 행운의 색: ${fortune.luck.color}
🎁 행운의 아이템: ${fortune.luck.item}
⏰ 행운의 시간: ${fortune.luck.time}

✨ 당신의 하루를 응원합니다!`;

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareText);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = shareText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "오늘의 운세 - Today's Fortune",
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // Ignored if cancelled
      }
    } else {
      handleCopy();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#FFF4BD] flex flex-col gap-5 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#5c5d6e] hover:bg-[#f3ede9] transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-[#864e5a]">
          <Sparkles className="w-6 h-6 text-[#FFB7C5]" />
          <h3 className="text-xl sm:text-2xl font-bold">운세 결과 공유하기</h3>
        </div>

        <p className="text-sm text-[#514345]">
          친구와 가족들에게 오늘의 운세와 행운 정보를 공유해보세요!
        </p>

        {/* Text Preview Box */}
        <div className="w-full max-h-56 overflow-y-auto p-4 rounded-2xl bg-[#FFF9F5] border border-[#f3ede9] text-xs sm:text-sm text-[#4A3F6B] font-mono whitespace-pre-wrap leading-relaxed">
          {shareText}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          {typeof navigator !== 'undefined' && 'share' in navigator && (
            <button
              onClick={handleNativeShare}
              className="flex-1 py-3 px-5 rounded-full bg-[#E6E6FA] text-[#4A3F6B] font-bold text-sm sm:text-base flex items-center justify-center gap-2 hover:bg-[#d8d8f0] transition-colors shadow-sm"
            >
              <Share2 className="w-4 h-4" />
              SNS / 앱으로 공유
            </button>
          )}

          <button
            onClick={handleCopy}
            className="flex-1 py-3 px-5 rounded-full bg-[#FFB7C5] text-[#864e5a] font-bold text-sm sm:text-base flex items-center justify-center gap-2 bubble-button"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-green-700" />
                <span className="text-green-800">복사 완료!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>텍스트 복사하기</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
