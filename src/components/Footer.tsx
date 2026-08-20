import React from 'react';

interface FooterProps {
  onOpenInfoModal: (tab?: 'privacy' | 'terms' | 'contact' | 'profile') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenInfoModal }) => {
  return (
    <footer className="w-full bg-white/70 backdrop-blur-md border-t border-[#FFF4BD]/80 py-8 px-4 sm:px-8 mt-auto relative z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
        <div className="font-bold text-lg text-[#864e5a]">
          Today's Fortune
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-sm font-medium text-[#5c5d6e]">
          <button
            onClick={() => onOpenInfoModal('privacy')}
            className="hover:text-[#864e5a] transition-colors"
          >
            Privacy Policy
          </button>
          <span className="text-gray-300">·</span>
          <button
            onClick={() => onOpenInfoModal('terms')}
            className="hover:text-[#864e5a] transition-colors"
          >
            Terms of Service
          </button>
          <span className="text-gray-300">·</span>
          <button
            onClick={() => onOpenInfoModal('contact')}
            className="hover:text-[#864e5a] transition-colors"
          >
            Contact Us
          </button>
          <span className="text-gray-300">·</span>
          <button
            onClick={() => onOpenInfoModal('profile')}
            className="hover:text-[#864e5a] text-[#864e5a]/80 transition-colors"
          >
            내 정보 관리
          </button>
        </div>

        <div className="text-xs text-[#837375]">
          © 2026 Today's Fortune. For entertainment purposes only.
        </div>
      </div>
    </footer>
  );
};
