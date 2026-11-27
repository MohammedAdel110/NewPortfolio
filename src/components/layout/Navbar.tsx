import { ArrowUpRight, Moon, Sun } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { useTheme } from '../../context/ThemeContext';
import { useSmoothScroll } from './SmoothScrollProvider';

export function Navbar() {
  const { scrollTo } = useSmoothScroll();
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { label: 'Work', target: '#work' },
    { label: 'Stack & Experience', target: '#dossier' },
    { label: 'Contact', target: '#contact' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 pointer-events-none pt-4 px-4 sm:px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="pointer-events-auto flex items-center justify-between gap-4 px-4 sm:px-5 py-2.5 rounded-full bg-surface/85 backdrop-blur-xl border border-line shadow-[0_8px_30px_rgba(15,23,42,0.06)] dark:shadow-[0_10px_34px_rgba(0,0,0,0.4)] transition-colors">
          {/* Left: Identity */}
          <button
            type="button"
            onClick={() => scrollTo(0)}
            className="flex items-center gap-3 pr-2 py-0.5 rounded-full hover:opacity-85 transition-opacity cursor-pointer focus:outline-none"
          >
            <img
              src="/mohamed-adel-hd.png"
              alt={PROFILE.name}
              className="w-8 h-8 rounded-full object-cover object-top ring-1 ring-line-strong"
            />
            <div className="text-left">
              <span className="block text-[15px] font-bold tracking-[-0.02em] text-ink leading-none">
                {PROFILE.name}
              </span>
              <span className="hidden sm:block text-[12px] text-ink-muted mt-0.5 leading-none">
                .NET &amp; UI/UX Engineer
              </span>
            </div>
          </button>

          {/* Center: Navigation Links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.target}
                type="button"
                onClick={() => scrollTo(item.target)}
                className="px-4 py-2 rounded-full text-[15px] font-medium text-ink-secondary hover:text-ink hover:bg-surface-muted transition-all duration-150 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right: Theme Toggle + GitHub + Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="hidden lg:inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-[14.5px] font-medium text-ink-secondary hover:text-ink hover:bg-surface-muted transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-4 h-4 opacity-75" strokeWidth={1.75} />
            </a>

            {/* Tactile Light / Dark Mode Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-surface-muted hover:bg-line border border-line text-[13.5px] font-medium text-ink transition-colors cursor-pointer"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 text-ink-secondary" strokeWidth={1.85} />
                  <span className="hidden sm:inline">Dark</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" strokeWidth={1.85} />
                  <span className="hidden sm:inline">Light</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#contact')}
              className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full bg-ink text-canvas hover:opacity-90 text-[14px] sm:text-[14.5px] font-semibold tracking-[-0.01em] transition-opacity cursor-pointer"
            >
              <span>Contact</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
