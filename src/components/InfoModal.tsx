import React, { useState } from 'react';
import { X, Shield, FileText, Mail, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import { UserBirthInfo } from '../types';

interface InfoModalProps {
  initialTab?: 'privacy' | 'terms' | 'contact' | 'profile';
  savedInfo: UserBirthInfo | null;
  onClearSavedInfo: () => void;
  onClose: () => void;
}

export const InfoModal: React.FC<InfoModalProps> = ({
  initialTab = 'profile',
  savedInfo,
  onClearSavedInfo,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'privacy' | 'terms' | 'contact'>(initialTab);
  const [clearedNotice, setClearedNotice] = useState(false);

  const handleClear = () => {
    onClearSavedInfo();
    setClearedNotice(true);
    setTimeout(() => setClearedNotice(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-[#FFF4BD] flex flex-col gap-6 relative max-h-[85vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#5c5d6e] hover:bg-[#f3ede9] transition-colors"
          aria-label="닫기"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-[#864e5a]">
          <Sparkles className="w-6 h-6 text-[#FFB7C5]" />
          <h3 className="text-xl sm:text-2xl font-bold">서비스 안내 & 내 정보</h3>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2 border-b border-[#f3ede9] pb-3">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'profile'
                ? 'bg-[#FFB7C5] text-[#864e5a] shadow-sm'
                : 'text-[#5c5d6e] hover:bg-[#f3ede9]'
            }`}
          >
            내 정보 관리
          </button>
          <button
            onClick={() => setActiveTab('privacy')}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'privacy'
                ? 'bg-[#FFB7C5] text-[#864e5a] shadow-sm'
                : 'text-[#5c5d6e] hover:bg-[#f3ede9]'
            }`}
          >
            개인정보 처리
          </button>
          <button
            onClick={() => setActiveTab('terms')}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'terms'
                ? 'bg-[#FFB7C5] text-[#864e5a] shadow-sm'
                : 'text-[#5c5d6e] hover:bg-[#f3ede9]'
            }`}
          >
            이용 안내 및 고지
          </button>
          <button
            onClick={() => setActiveTab('contact')}
            className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
              activeTab === 'contact'
                ? 'bg-[#FFB7C5] text-[#864e5a] shadow-sm'
                : 'text-[#5c5d6e] hover:bg-[#f3ede9]'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Tab Content */}
        <div className="text-sm text-[#514345] leading-relaxed">
          {activeTab === 'profile' && (
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-[#4A3F6B] text-base">내 기기 저장 정보</h4>
              <p>
                사용자의 편의를 위해 마지막으로 입력한 생년월일과 성별을 현재 브라우저의 로컬 저장소(LocalStorage)에 안전하게 기억합니다.
              </p>

              {savedInfo ? (
                <div className="p-4 rounded-2xl bg-[#FFF9F5] border border-[#f3ede9] flex flex-col gap-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-[#864e5a]">저장된 생년월일:</span>
                    <span className="font-bold text-[#4A3F6B]">
                      {savedInfo.year}년 {savedInfo.month}월 {savedInfo.day}일
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="font-semibold text-[#864e5a]">성별:</span>
                    <span className="font-bold text-[#4A3F6B]">
                      {savedInfo.gender === 'male' ? '남성 (Male)' : '여성 (Female)'}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-[#eedfd6] flex justify-end">
                    <button
                      onClick={handleClear}
                      className="px-4 py-2 rounded-full bg-[#ffdad6] text-[#93000a] text-xs font-bold hover:bg-[#ffb4ab] transition-colors flex items-center gap-1.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      내 정보 삭제 및 초기화
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#f8f2ef] text-center text-[#5c5d6e] font-medium">
                  현재 저장된 사용자 정보가 없습니다.
                </div>
              )}

              {clearedNotice && (
                <div className="p-3 bg-green-50 text-green-700 rounded-xl text-xs font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  저장된 사용자 정보가 안전하게 삭제되었습니다.
                </div>
              )}
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-bold text-[#4A3F6B] text-base">
                <Shield className="w-4 h-4 text-[#864e5a]" />
                <h4>개인정보 보호 정책 (Privacy Policy)</h4>
              </div>
              <p>
                <strong>오늘의 운세</strong>는 사용자의 개인정보를 소중히 여깁니다.
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>별도의 회원가입이나 로그인 절차를 요구하지 않습니다.</li>
                <li>입력하신 생년월일 정보는 서버 데이터베이스에 영구 저장되지 않습니다.</li>
                <li>사용자 편의를 위해 브라우저 LocalStorage에만 선택적으로 보관되며 언제든지 삭제할 수 있습니다.</li>
              </ul>
            </div>
          )}

          {activeTab === 'terms' && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-bold text-[#4A3F6B] text-base">
                <FileText className="w-4 h-4 text-[#864e5a]" />
                <h4>서비스 이용 안내 및 면책 고지 (Terms of Service)</h4>
              </div>
              <p>
                본 서비스에서 제공하는 운세 결과는 일상의 긍정적인 활력과 자기 성찰, 재미를 위한 참고용 콘텐츠입니다.
              </p>
              <p className="p-3 bg-[#FFF4BD]/40 rounded-xl border border-[#eee3ad] text-xs leading-relaxed text-[#4A3F6B]">
                ⚠️ 본 서비스의 운세 콘텐츠는 재미와 자기성찰을 위한 참고용이며 실제 미래를 예측하거나 의학적·법률적·재정적 판단을 대신하지 않습니다. 중요한 결정은 전문가와 상의하시기 바랍니다.
              </p>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-bold text-[#4A3F6B] text-base">
                <Mail className="w-4 h-4 text-[#864e5a]" />
                <h4>문의 및 지원 (Contact Us)</h4>
              </div>
              <p>
                오늘의 운세 서비스에 대한 건의사항이나 문의사항이 있으시면 언제든지 편하게 연락해주세요.
              </p>
              <div className="p-4 bg-[#FFF9F5] rounded-2xl border border-[#f3ede9] flex flex-col gap-1 text-xs">
                <span className="font-semibold text-[#864e5a]">Today's Fortune Team</span>
                <span>운영시간: 상시 모니터링 (매일 00:00 운세 갱신)</span>
              </div>
            </div>
          )}
        </div>

        {/* Close Button Bottom */}
        <button
          onClick={onClose}
          className="w-full py-3 rounded-full bg-[#f3ede9] text-[#4A3F6B] font-bold text-sm hover:bg-[#e7e1de] transition-colors"
        >
          닫기
        </button>
      </div>
    </div>
  );
};
