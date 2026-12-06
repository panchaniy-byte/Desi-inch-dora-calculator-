import React, { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="min-h-[36px] px-3 py-1.5 rounded-lg bg-[#E6F7F5] hover:bg-[#CCFBF1] active:scale-[0.97] text-[#0F766E] text-xs font-semibold inline-flex items-center gap-1.5 border border-[#5EEAD4] transition-all duration-100 whitespace-nowrap shrink-0 touch-manipulation"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Install</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] hover:bg-[#F1F5F9] text-[#334155] text-xs font-medium inline-flex items-center gap-1.5 border border-[#CBD5E1] shadow-xs transition-colors whitespace-nowrap shrink-0 touch-manipulation"
        >
          <Download className="w-3.5 h-3.5 text-[#0F766E]" />
          <span>Add App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4">
            <div className="w-full max-w-sm rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-xl text-[#1E293B]">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-base font-bold">Install Calculator App</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close install instructions"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                1. Tap the <strong>Share</strong> button in Safari.
                <br />
                2. Scroll down and tap <strong>Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full min-h-[44px] rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-sm font-semibold text-white transition-colors"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
