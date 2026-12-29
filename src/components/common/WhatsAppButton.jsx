import { useState } from 'react';
import { MessageCircle, X, AlertCircle, Copy, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  buildGeneralWhatsAppMessage,
  isWhatsAppConfigured,
  openWhatsAppWithMessage,
} from '../../utils/whatsapp';

export default function WhatsAppButton() {
  const [showNotice, setShowNotice] = useState(false);
  const [copied, setCopied] = useState(false);
  const configured = isWhatsAppConfigured();
  const sampleMessage = buildGeneralWhatsAppMessage();

  const handleClick = () => {
    const result = openWhatsAppWithMessage(sampleMessage);
    if (!result.ok) {
      setShowNotice(true);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sampleMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
        <div className="group relative flex items-center">
          {/* Tooltip */}
          <span className="pointer-events-none mr-3 hidden whitespace-nowrap rounded-md border border-white/10 bg-[#0B1424] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 md:block">
            {configured ? 'Enquire on WhatsApp' : 'WhatsApp (Configure Number)'}
          </span>

          {/* Button */}
          <button
            type="button"
            onClick={handleClick}
            aria-label="Enquire on WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#22C55E] text-white shadow-lg shadow-black/40 transition-transform duration-200 hover:scale-105 hover:bg-[#16A34A] focus-visible:outline-[#22C55E]"
          >
            <span
              aria-hidden="true"
              className="animate-wa-pulse absolute inset-0 rounded-full bg-[#22C55E]"
            />
            <MessageCircle className="relative h-6 w-6 fill-white/15" />
          </button>
        </div>
      </div>

      {/* Configuration notice modal when number is not yet configured */}
      <AnimatePresence>
        {showNotice && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowNotice(false)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="WhatsApp Configuration Notice"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-xl border border-white/15 bg-[#0B1424] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F97316]/15 text-[#F97316]">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-white">
                      WhatsApp Number Not Configured
                    </h3>
                    <p className="text-xs text-[#94A3B8]">Demo configuration safeguard</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotice(false)}
                  aria-label="Close notice"
                  className="rounded-md p-1 text-[#94A3B8] transition hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                To avoid redirecting visitors to an unrelated number, please add the verified
                company WhatsApp number (with country code) in{' '}
                <code className="rounded bg-[#1E293B] px-1.5 py-0.5 text-xs text-white">
                  src/config/company.js
                </code>
                .
              </p>

              <div className="mt-4 rounded-lg border border-white/10 bg-[#1E293B]/60 p-3 text-xs leading-relaxed text-white/90">
                {sampleMessage}
              </div>

              <div className="mt-5 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-medium text-white transition hover:bg-white/10"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-[#22C55E]" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Copied' : 'Copy Message'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowNotice(false)}
                  className="rounded-md bg-[#F97316] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#EA580C]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
