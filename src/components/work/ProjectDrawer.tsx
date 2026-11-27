import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { SELECTED_PROJECTS } from '../../data/portfolioData';
import { ProjectVisualMockup } from './ProjectMockups';

interface ProjectDrawerProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function ProjectDrawer({
  project,
  onClose,
  onSelectProject,
}: ProjectDrawerProps) {
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);

  useEffect(() => {
    setSelectedNodeIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = SELECTED_PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(SELECTED_PROJECTS[(idx + 1) % SELECTED_PROJECTS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = SELECTED_PROJECTS.findIndex((p) => p.id === project.id);
        onSelectProject(
          SELECTED_PROJECTS[(idx - 1 + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length]
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onSelectProject]);

  const currentIdx = project
    ? SELECTED_PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? SELECTED_PROJECTS[(currentIdx - 1 + SELECTED_PROJECTS.length) % SELECTED_PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0
      ? SELECTED_PROJECTS[(currentIdx + 1) % SELECTED_PROJECTS.length]
      : null;

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end p-0 sm:p-3"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Soft Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/55 dark:bg-black/75 backdrop-blur-sm"
          />

          {/* Adaptive Light/Dark Case Study Sheet */}
          <motion.div
            initial={{ opacity: 0, x: 48, scale: 0.985 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 48, scale: 0.985 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            data-lenis-prevent
            className="relative z-10 w-full max-w-[800px] h-full bg-surface sm:rounded-3xl border-l sm:border border-line shadow-2xl overflow-y-auto overflow-x-hidden flex flex-col justify-between"
          >
            <div>
              {/* Top Minimal Bar */}
              <div className="sticky top-0 z-20 bg-surface/92 backdrop-blur-xl border-b border-line px-5 sm:px-8 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0 flex-1 text-[14.5px]">
                  <span className="font-mono font-semibold text-accent shrink-0">
                    {project.index}
                  </span>
                  <span className="text-line-strong shrink-0">/</span>
                  <span className="font-bold text-ink truncate">{project.title}</span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {prevProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(prevProject)}
                      title={`Previous: ${prevProject.title}`}
                      aria-label="Previous project"
                      className="p-2.5 rounded-xl bg-surface-muted hover:bg-line border border-line text-ink-secondary hover:text-ink transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  )}
                  {nextProject && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(nextProject)}
                      title={`Next: ${nextProject.title}`}
                      aria-label="Next project"
                      className="p-2.5 rounded-xl bg-surface-muted hover:bg-line border border-line text-ink-secondary hover:text-ink transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close modal"
                    className="ml-1 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-muted hover:bg-line border border-line text-[13.5px] font-semibold text-ink transition-colors cursor-pointer"
                  >
                    <span className="font-mono text-[12px]">ESC</span>
                    <X className="w-4 h-4" strokeWidth={1.85} />
                  </button>
                </div>
              </div>

              {/* Sheet Content */}
              <div className="px-5 sm:px-9 py-8 sm:py-10 space-y-10">
                {/* Header & Source */}
                <header>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <span className="text-[14.5px] font-medium text-ink-muted">{project.role}</span>
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ink text-canvas hover:opacity-90 text-[14px] font-semibold transition-opacity"
                      >
                        <span>View on GitHub</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.85} />
                      </a>
                    )}
                  </div>

                  <h2
                    id="drawer-project-title"
                    className="text-3xl sm:text-4xl font-extrabold tracking-[-0.035em] text-ink"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-[17.5px] font-medium text-ink-secondary">
                    {project.subtitle}
                  </p>

                  {/* Interactive Visual Preview */}
                  <div className="mt-6">
                    <ProjectVisualMockup project={project} />
                  </div>

                  {/* Clean Metric Pills */}
                  <div className="mt-4 grid grid-cols-3 gap-3">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="p-3.5 rounded-2xl bg-surface-muted border border-line"
                      >
                        <div className="text-[12.5px] font-medium text-ink-muted truncate">
                          {metric.label}
                        </div>
                        <div className="mt-1 font-mono text-[14px] sm:text-[15px] font-bold text-ink">
                          {metric.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </header>

                {/* Problem */}
                <section>
                  <h3 className="text-[17px] font-bold text-ink mb-2">The Problem</h3>
                  <p className="text-[16.5px] leading-[1.7] text-ink-secondary">
                    {project.problemStatement}
                  </p>
                </section>

                {/* Interactive System Architecture Layers */}
                <section className="rounded-2xl bg-surface-muted/60 border border-line p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-[17px] font-bold text-ink">System Architecture</h3>
                    <span className="font-mono text-[13px] font-medium text-accent">
                      {project.architecturePattern}
                    </span>
                  </div>

                  <p className="text-[15.5px] leading-[1.68] text-ink-secondary mb-5">
                    {project.architectureOverview}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.architectureNodes.map((node, idx) => {
                      const active = idx === selectedNodeIndex;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setSelectedNodeIndex(idx)}
                          className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'bg-surface border-accent ring-1 ring-accent/30 shadow-sm'
                              : 'bg-surface/70 border-line hover:bg-surface'
                          }`}
                        >
                          <div className="font-mono text-[12px] font-semibold text-accent">
                            L0{idx + 1} · {node.layer.split('·')[0].trim()}
                          </div>
                          <div className="mt-1 text-[15px] font-bold text-ink">{node.title}</div>
                        </button>
                      );
                    })}
                  </div>

                  {project.architectureNodes[selectedNodeIndex] && (
                    <div className="mt-3.5 p-4 rounded-xl bg-surface border border-line-strong">
                      <div className="font-mono text-[12px] font-semibold text-ink-muted">
                        {project.architectureNodes[selectedNodeIndex].layer}
                      </div>
                      <p className="mt-1.5 text-[15px] leading-[1.65] text-ink-secondary">
                        {project.architectureNodes[selectedNodeIndex].detail}
                      </p>
                    </div>
                  )}
                </section>

                {/* Key Engineering Decisions */}
                <section>
                  <h3 className="text-[17px] font-bold text-ink mb-3.5">
                    Key Engineering Decisions
                  </h3>
                  <div className="space-y-3">
                    {project.engineeringDecisions.map((decision) => (
                      <div
                        key={decision.title}
                        className="p-4 sm:p-5 rounded-2xl bg-surface-muted/50 border border-line"
                      >
                        <h4 className="text-[15.5px] font-bold text-ink">{decision.title}</h4>
                        <p className="mt-1.5 text-[15px] leading-[1.65] text-ink-secondary">
                          {decision.rationale}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Tech Stack */}
                <section>
                  <h3 className="text-[17px] font-bold text-ink mb-3">Full Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {[
                      ...project.stack.backend,
                      ...project.stack.frontend,
                      ...project.stack.infrastructure,
                    ].map((item) => (
                      <span
                        key={item}
                        className="px-3 py-1.5 rounded-lg bg-surface-muted border border-line text-[13.5px] font-medium text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </section>
              </div>
            </div>

            {/* Next Project Footer */}
            {nextProject && (
              <div className="border-t border-line bg-surface-muted/60 px-5 sm:px-8 py-4.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-[12.5px] font-medium text-ink-muted">Next Case Study</div>
                  <div className="text-[15.5px] font-bold text-ink truncate">
                    {nextProject.title} — {nextProject.subtitle}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectProject(nextProject)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-ink text-canvas hover:opacity-90 text-[14px] font-semibold transition-opacity cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.85} />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
