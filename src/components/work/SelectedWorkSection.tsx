import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';
import { SELECTED_PROJECTS } from '../../data/portfolioData';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { ProjectVisualMockup } from './ProjectMockups';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export function SelectedWorkSection({ onSelectProject }: SelectedWorkSectionProps) {
  return (
    <section id="work" className="py-18 sm:py-26">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Bold, High-Legibility Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 sm:mb-16">
          <div>
            <div className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent mb-2">
              Selected Work
            </div>
            <h2 className="text-3xl sm:text-[2.75rem] font-extrabold tracking-[-0.035em] leading-[1.1] text-ink">
              Products engineered end-to-end.
            </h2>
          </div>
          <p className="text-[16.5px] sm:text-[17.5px] leading-[1.6] text-ink-secondary max-w-[42ch]">
            Interact with the live UI previews below, or open any case study for its full .NET
            system architecture.
          </p>
        </div>

        {/* Visual Product Showcases */}
        <div className="space-y-9 sm:space-y-12">
          {SELECTED_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="studio-card-interactive rounded-3xl p-6 sm:p-9 lg:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
                {/* Product Narrative & Actions (5 Columns) */}
                <div
                  className={`lg:col-span-5 flex flex-col justify-between ${
                    index % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 text-[14px] font-semibold text-ink-muted mb-3">
                      <span className="font-mono text-accent">{project.index}</span>
                      <span>·</span>
                      <span>{project.category.split('·')[0].trim()}</span>
                    </div>

                    <h3 className="text-[1.75rem] sm:text-[2.1rem] font-bold tracking-[-0.03em] leading-[1.15] text-ink">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-[16.5px] sm:text-[17.5px] text-ink-secondary font-medium">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.68] text-ink-secondary">
                      {project.summary}
                    </p>

                    {/* Clean Readable Stack Pills */}
                    <div className="mt-6 flex flex-wrap gap-2">
                      {[
                        ...project.stack.backend.slice(0, 3),
                        ...project.stack.frontend.slice(0, 2),
                      ].map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 rounded-lg bg-surface-muted border border-line text-[13.5px] font-medium text-ink-secondary"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Clean Action Triggers */}
                  <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-ink text-canvas hover:opacity-90 text-[14.5px] font-semibold transition-opacity cursor-pointer"
                    >
                      <Layers className="w-4 h-4" strokeWidth={2} />
                      <span>System Architecture</span>
                    </button>

                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-muted hover:bg-line border border-line text-[14.5px] font-medium text-ink-secondary hover:text-ink transition-colors"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Interactive Live App UI Mockup (7 Columns) */}
                <div
                  className={`lg:col-span-7 ${
                    index % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <ProjectVisualMockup project={project} />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
