import { Check, Copy, Download, Laptop, Smartphone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Language, translations } from '../i18n/translations';

interface InstallAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onInstall: () => Promise<boolean>;
}

const SHARED_FALLBACK_URL =
  'https://ais-pre-rx7rbns5bc5zxn33p72yw5-94223329361.us-east1.run.app';

export function InstallAppModal({
  isOpen,
  onClose,
  lang,
  isInstallable,
  isInstalled,
  isIOS,
  onInstall,
}: InstallAppModalProps) {
  const t = translations[lang];
  const [copied, setCopied] = useState(false);

  const shareUrl = (() => {
    if (typeof window === 'undefined') return SHARED_FALLBACK_URL;
    const { origin, hostname } = window.location;
    if (hostname.includes('ais-dev-')) return SHARED_FALLBACK_URL;
    if (hostname === 'localhost' || hostname === '127.0.0.1') return SHARED_FALLBACK_URL;
    return origin;
  })();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!copied) return;
    const id = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(id);
  }, [copied]);

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = shareUrl;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleInstallClick = async () => {
    const accepted = await onInstall();
    if (accepted) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-3 backdrop-blur-md sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="install-modal-title"
      onClick={onClose}
    >
      <div
        className="liquid-glass relative w-full max-w-lg rounded-[28px] p-6 text-[#0D140A] dark:text-[#F2F7EF] sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="install-modal-title"
              className="font-display text-2xl font-normal tracking-tight"
            >
              {t.installModalTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-black/60 dark:text-white/60">
              {t.installModalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="liquid-glass-subtle flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-black/65 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] dark:text-white/70 dark:hover:text-[#A3FF12]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* One-click Install Action when available */}
        {isInstalled ? (
          <div className="mt-5 flex items-center gap-2.5 border-y border-black/[0.08] py-3 text-sm font-medium text-[#3E7B00] dark:border-white/[0.09] dark:text-[#A3FF12]">
            <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
            <span>{t.alreadyInstalled}</span>
          </div>
        ) : (
          isInstallable && (
            <button
              type="button"
              onClick={handleInstallClick}
              className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D140A] px-5 text-sm font-medium text-[#F4F9F1] transition-transform duration-150 hover:opacity-90 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] dark:bg-[#A3FF12] dark:text-[#070B05]"
            >
              <Download className="h-4 w-4" strokeWidth={2} />
              <span>{t.installNow}</span>
            </button>
          )
        )}

        {/* Platform Guides (Clean hairline dividers, zero nested boxes) */}
        <div className="mt-5 divide-y divide-black/[0.07] border-y border-black/[0.07] dark:divide-white/[0.08] dark:border-white/[0.08]">
          <div className="py-3.5">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Laptop className="h-4 w-4 text-[#447D00] dark:text-[#A3FF12]" strokeWidth={1.75} />
              <span>{t.macTitle}</span>
            </div>
            <ul className="mt-1.5 space-y-1 pl-6 text-xs leading-relaxed text-black/60 dark:text-white/60">
              {t.macSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          <div className="py-3.5">
            <div className="flex items-center gap-2 text-sm font-medium">
              <Laptop className="h-4 w-4 text-[#447D00] dark:text-[#A3FF12]" strokeWidth={1.75} />
              <span>{t.winTitle}</span>
            </div>
            <ul className="mt-1.5 space-y-1 pl-6 text-xs leading-relaxed text-black/60 dark:text-white/60">
              {t.winSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </div>

          {isIOS && (
            <div className="py-3.5">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Smartphone
                  className="h-4 w-4 text-[#447D00] dark:text-[#A3FF12]"
                  strokeWidth={1.75}
                />
                <span>{t.iosTitle}</span>
              </div>
              <ul className="mt-1.5 space-y-1 pl-6 text-xs leading-relaxed text-black/60 dark:text-white/60">
                {t.iosSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Shareable Link Copy Section */}
        <div className="mt-5">
          <label
            htmlFor="share-download-url"
            className="mb-2 block text-xs font-medium text-black/55 dark:text-white/55"
          >
            {t.shareLinkLabel}
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <input
              id="share-download-url"
              type="text"
              readOnly
              value={shareUrl}
              onFocus={(e) => e.currentTarget.select()}
              className="liquid-glass-subtle h-11 min-w-0 flex-1 rounded-full px-4 text-xs text-black/80 tabular-nums focus:outline-none focus:ring-2 focus:ring-[#A3FF12] dark:text-white/85"
            />
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-5 text-xs font-medium transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3FF12] ${
                copied
                  ? 'bg-[#3E7B00] text-white dark:bg-[#A3FF12] dark:text-[#070B05]'
                  : 'bg-[#0D140A] text-[#F4F9F1] hover:opacity-90 dark:bg-[#A3FF12] dark:text-[#070B05]'
              }`}
            >
              {copied ? (
                <Check className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
              )}
              <span>{copied ? t.copied : t.copyLink}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
