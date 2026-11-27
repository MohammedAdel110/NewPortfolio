import { motion } from 'framer-motion';
import { Globe, MapPin, Phone } from 'lucide-react';
import { CAPABILITIES, EDUCATION, EXPERIENCE, PROFILE } from '../../data/portfolioData';
import { CairoClock } from '../ui/CairoClock';

export function DossierSection() {
  return (
    <section id="dossier" className="py-18 sm:py-26 border-t border-line">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Title */}
        <div className="mb-12 sm:mb-16">
          <div className="text-[14px] font-semibold uppercase tracking-[0.08em] text-accent mb-2">
            Skills, Experience &amp; Education
          </div>
          <h2 className="text-3xl sm:text-[2.75rem] font-extrabold tracking-[-0.035em] leading-[1.1] text-ink">
            Backend engineering rigor &amp; full-stack delivery.
          </h2>
        </div>

        {/* 3-Column Clean Capabilities Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAPABILITIES.map((group, idx) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="studio-card rounded-3xl p-7 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-[20px] font-bold tracking-[-0.02em] text-ink">
                  {group.domain}
                </h3>
                <p className="mt-2.5 text-[15.5px] leading-[1.65] text-ink-secondary">
                  {group.statement}
                </p>
              </div>

              <div className="mt-7 pt-6 border-t border-line space-y-4">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <div className="text-[15.5px] font-semibold text-ink">{item.name}</div>
                    <div className="text-[14px] text-ink-muted leading-snug mt-0.5">
                      {item.context}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Experience, Education & Profile Bento Row */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Experience Card (7 Cols) */}
          <div className="lg:col-span-7 studio-card rounded-3xl p-7 sm:p-8">
            <h3 className="text-[19px] font-bold tracking-[-0.015em] text-ink pb-4 border-b border-line">
              Experience
            </h3>

            <div className="divide-y divide-line">
              {EXPERIENCE.map((exp) => (
                <div key={exp.organization} className="py-6 first:pt-5 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[18px] font-bold text-ink">{exp.role}</h4>
                    <span className="font-mono text-[13.5px] font-semibold text-accent">
                      {exp.period}
                    </span>
                  </div>
                  <div className="mt-1 text-[15.5px] font-semibold text-ink-secondary">
                    {exp.organization} ·{' '}
                    <span className="text-ink-muted font-normal">{exp.location}</span>
                  </div>
                  <ul className="mt-3.5 space-y-2">
                    {exp.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="text-[15.5px] leading-[1.65] text-ink-secondary pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-accent"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Education & Engineer Profile Column (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Prominent Portrait, Full Name, Phone & Languages Card */}
            <div className="studio-card rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-5">
                <img
                  src="/mohamed-adel-hd.png"
                  alt={PROFILE.fullName}
                  className="w-20 h-24 rounded-2xl object-cover object-top border border-line shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[17.5px] font-bold text-ink leading-snug">
                    {PROFILE.fullName}
                  </div>
                  <div className="text-[14.5px] font-medium text-ink-secondary mt-0.5">
                    {PROFILE.role}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2.5 text-[13.5px] text-ink-muted">
                    <span className="inline-flex items-center gap-1 font-medium">
                      <MapPin className="w-3.5 h-3.5 text-accent" />
                      Cairo, EG
                    </span>
                    <span>·</span>
                    <CairoClock showLabel={false} />
                  </div>
                </div>
              </div>

              <div className="pt-3.5 border-t border-line space-y-2 text-[14px] text-ink-secondary">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-accent shrink-0" />
                  <a href={PROFILE.phoneHref} className="hover:text-ink font-medium">
                    {PROFILE.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-accent shrink-0" />
                  <span>{PROFILE.languages}</span>
                </div>
              </div>
            </div>

            {/* Education & Certifications Card */}
            <div className="studio-card rounded-3xl p-7 flex-1">
              <h3 className="text-[19px] font-bold tracking-[-0.015em] text-ink pb-4 border-b border-line">
                Education &amp; Certifications
              </h3>

              <div className="divide-y divide-line">
                {EDUCATION.map((edu) => (
                  <div key={edu.institution} className="py-4.5 first:pt-4 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-[16px] font-bold text-ink">{edu.credential}</h4>
                      <span className="px-2.5 py-0.5 rounded-md bg-surface-muted border border-line text-[12.5px] font-semibold text-ink-secondary">
                        {edu.distinction.includes('3.65') ? edu.distinction : edu.period}
                      </span>
                    </div>
                    <div className="mt-1 text-[14.5px] font-medium text-ink-secondary">
                      {edu.institution}
                    </div>
                    <div className="mt-1 text-[13.5px] text-ink-muted leading-snug">
                      {edu.focus}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
