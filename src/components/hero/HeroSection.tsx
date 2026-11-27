import { useState } from 'react';
import type { MouseEvent } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy, Download, MapPin } from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE } from '../../data/portfolioData';
import { useSmoothScroll } from '../layout/SmoothScrollProvider';

const easeOutExpo: [number, number, number, number] = [0.16, 1, 0.3, 1];

const coreStackTags = [
  'C# & .NET 10',
  'ASP.NET Core',
  'Clean / Onion Architecture',
  'CQRS (MediatR)',
  'Entity Framework Core',
  'SQL Server & T-SQL',
  'React & TypeScript',
  'Docker & GitHub Actions',
];

export function HeroSection() {
  const { scrollTo } = useSmoothScroll();
  const [copied, setCopied] = useState(false);

  // Subtle physical 3D tilt for the Hero Portrait Card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 220,
    damping: 24,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 220,
    damping: 24,
  });

  const handlePortraitMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleCopy = async () => {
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
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden hero-ambient">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Columns: Bold, Legible Editorial Narrative */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: easeOutExpo }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surface border border-line shadow-xs mb-6"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[14px] sm:text-[14.5px] font-medium text-ink-secondary">
                {PROFILE.availability} ·{' '}
                <span className="text-ink font-semibold">{PROFILE.location}</span>
              </span>
            </motion.div>

            {/* Large High-Contrast Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, ease: easeOutExpo, delay: 0.06 }}
              className="text-[2.5rem] sm:text-[3.4rem] xl:text-[3.85rem] font-extrabold tracking-[-0.035em] leading-[1.08] text-ink"
            >
              Scalable .NET backends.{' '}
              <span className="font-serif italic font-normal text-accent text-[1.06em]">
                Crafted
              </span>{' '}
              web platforms.
            </motion.h1>

            {/* Generous 18-20px Body Copy Grounded in Official CV */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, ease: easeOutExpo, delay: 0.14 }}
              className="mt-6 text-[17.5px] sm:text-[19.5px] leading-[1.68] text-ink-secondary max-w-[55ch]"
            >
              I’m <strong className="font-semibold text-ink">Mohamed Adel</strong> — Backend
              &amp; Full-Stack .NET Developer (CS graduate,{' '}
              <span className="text-ink font-medium">GPA 3.65</span>, ex-Intern at{' '}
              <span className="text-ink font-medium">Contact Financial Holding</span>) building
              Clean Architecture <span className="text-ink font-medium">.NET 10</span> APIs,{' '}
              <span className="text-ink font-medium">CQRS</span> services, and modern{' '}
              <span className="text-ink font-medium">React &amp; Angular</span> interfaces.
            </motion.p>

            {/* Prominent Action Row with Download CV */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: easeOutExpo, delay: 0.22 }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollTo('#work')}
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-ink text-canvas hover:opacity-90 text-[15.5px] font-semibold tracking-[-0.01em] transition-all cursor-pointer shadow-md"
              >
                <span>Selected Work</span>
                <ArrowDown
                  className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  strokeWidth={2}
                />
              </button>

              <a
                href={PROFILE.cvUrl}
                download="Mohamed_Adel_CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-surface hover:bg-surface-muted border border-line-strong text-[15px] font-semibold text-ink transition-colors"
              >
                <Download className="w-4 h-4 text-accent" strokeWidth={2} />
                <span>Download CV</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4.5 py-3.5 rounded-full bg-surface hover:bg-surface-muted border border-line text-[15px] font-medium text-ink transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-500" strokeWidth={2.25} />
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      Copied!
                    </span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-ink-muted" strokeWidth={1.75} />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-3 rounded-full bg-surface hover:bg-surface-muted border border-line text-[14.5px] font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-3 rounded-full bg-surface hover:bg-surface-muted border border-line text-[14.5px] font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right 5 Columns: Prominent Interactive 3D-Tilt Studio Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.72, ease: easeOutExpo, delay: 0.1 }}
            className="lg:col-span-5 order-1 lg:order-2 flex justify-center lg:justify-end"
            style={{ perspective: 1000 }}
          >
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={{ rotateX, rotateY }}
              className="relative w-[260px] sm:w-[310px] lg:w-[345px] rounded-3xl p-3 bg-surface border border-line shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] dark:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.65)]"
            >
              {/* Crisp Studio Portrait */}
              <div className="relative aspect-[4/4.7] w-full rounded-2xl overflow-hidden bg-[#EAEEF3] border border-line">
                <img
                  src="/mohamed-adel-hd.png"
                  alt="Mohamed Adel Qassem Abd Elaziz — Backend & Full-Stack .NET Developer"
                  className="w-full h-full object-cover object-top"
                />

                {/* Bottom Info Badge Overlay */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/92 dark:bg-[#141821]/92 backdrop-blur-md border border-black/5 dark:border-white/10 px-4 py-3 shadow-lg">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[15.5px] font-bold text-slate-900 dark:text-white leading-tight">
                        {PROFILE.name}
                      </div>
                      <div className="text-[13px] font-medium text-slate-600 dark:text-slate-300 mt-0.5">
                        Backend &amp; Full-Stack .NET
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/10 text-[12px] font-semibold text-slate-700 dark:text-slate-200 shrink-0">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      Cairo
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Clean High-Legibility Core Stack Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.3 }}
          className="mt-14 pt-8 border-t border-line flex flex-wrap items-center gap-2.5"
        >
          <span className="text-[14px] font-semibold text-ink-muted mr-2">Core Stack:</span>
          {coreStackTags.map((tag) => (
            <span
              key={tag}
              className="px-3.5 py-1.5 rounded-lg bg-surface border border-line text-[14px] font-medium text-ink-secondary shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
