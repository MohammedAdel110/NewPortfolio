import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '../../data/portfolioData';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const input = document.createElement('textarea');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
    }
    setCopied(true);
    toast.success('Email copied to clipboard', {
      description: PROFILE.email,
    });
    setTimeout(() => setCopied(false), 2600);
  };

  return (
    <footer id="contact" className="pt-18 sm:pt-24 pb-14 border-t border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* High-Craft Studio Callout Card */}
        <div className="studio-card rounded-3xl p-8 sm:p-12 md:p-16 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none hero-ambient"
          />

          <div className="relative max-w-[640px]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-[13.5px] font-semibold text-emerald-700 dark:text-emerald-300 mb-5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Full-Stack .NET &amp; UI/UX Roles
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-[-0.04em] leading-[1.08] text-ink">
              Let’s build something{' '}
              <span className="font-serif italic font-normal text-accent text-[1.05em]">
                resilient.
              </span>
            </h2>

            <p className="mt-4 text-[17px] sm:text-[18.5px] leading-[1.68] text-ink-secondary">
              Reach out directly for full-time engineering roles, product collaborations, or .NET
              architecture consulting.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-ink text-canvas hover:opacity-90 text-[15.5px] font-semibold transition-opacity cursor-pointer shadow-sm"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" strokeWidth={2.5} />
                    <span>Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" strokeWidth={1.85} />
                    <span>Copy email address</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface-muted hover:bg-line border border-line-strong text-[15px] font-medium text-ink transition-colors"
              >
                <Mail className="w-4 h-4 text-ink-muted" strokeWidth={1.75} />
                <span className="font-mono text-[14px]">{PROFILE.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Minimal Footer Colophon */}
        <div className="mt-12 pt-6 border-t border-line flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[14.5px] font-medium text-ink-muted">
          <div>© {new Date().getFullYear()} Mohamed Adel · Cairo, Egypt</div>

          <div className="flex items-center gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-ink transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="inline-flex items-center gap-1 hover:text-ink transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
