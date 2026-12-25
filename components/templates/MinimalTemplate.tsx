import React from 'react';
import type { CVData, CVDesignConfig } from '../../types';
import { formatUrlForDisplay, toHref } from '../../utils/storage';

interface TemplateProps {
  data: CVData;
  design: CVDesignConfig;
}

export const MinimalTemplate: React.FC<TemplateProps> = ({ data, design }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications, sectionVisibility } =
    data;
  const accent = design.accentColor;

  const links = [
    personalInfo.email ? { label: personalInfo.email, href: `mailto:${personalInfo.email}` } : null,
    personalInfo.phone ? { label: personalInfo.phone, href: `tel:${personalInfo.phone}` } : null,
    personalInfo.location ? { label: personalInfo.location, href: '' } : null,
    personalInfo.website
      ? { label: formatUrlForDisplay(personalInfo.website), href: toHref(personalInfo.website) }
      : null,
    personalInfo.linkedin
      ? { label: formatUrlForDisplay(personalInfo.linkedin), href: toHref(personalInfo.linkedin) }
      : null,
    personalInfo.github
      ? { label: formatUrlForDisplay(personalInfo.github), href: toHref(personalInfo.github) }
      : null,
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <div className="min-h-[inherit] bg-white text-slate-800 px-10 py-10 space-y-7 leading-relaxed">
      {/* Encabezado minimalista */}
      <header className="flex items-start justify-between gap-6 pb-6 border-b border-slate-200">
        <div className="space-y-1.5">
          <h1 className="text-[2.25em] font-semibold tracking-tight text-slate-950 leading-none">
            {personalInfo.fullName || 'Tu Nombre Completo'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[1.05em] font-normal" style={{ color: accent }}>
              {personalInfo.jobTitle}
            </p>
          )}
          {links.length > 0 && (
            <div className="flex flex-wrap gap-x-4 gap-y-1 pt-2 text-[0.86em] text-slate-500">
              {links.map((item, idx) =>
                item.href ? (
                  <a key={idx} href={item.href} target="_blank" rel="noreferrer" className="hover:text-slate-900">
                    {item.label}
                  </a>
                ) : (
                  <span key={idx}>{item.label}</span>
                )
              )}
            </div>
          )}
        </div>
        {sectionVisibility.photo && personalInfo.photoUrl && (
          <img
            src={personalInfo.photoUrl}
            alt={personalInfo.fullName || 'Foto'}
            className="w-20 h-20 rounded-full object-cover grayscale-[15%] shrink-0"
          />
        )}
      </header>

      {/* Perfil */}
      {sectionVisibility.summary && summary.trim() && (
        <section className="grid grid-cols-12 gap-5">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Perfil
            </h2>
          </div>
          <div className="col-span-9">
            <p className="text-[0.94em] text-slate-600 whitespace-pre-line">{summary}</p>
          </div>
        </section>
      )}

      {/* Experiencia */}
      {sectionVisibility.experience && experience.length > 0 && (
        <section className="grid grid-cols-12 gap-5 pt-2 border-t border-slate-100">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Experiencia
            </h2>
          </div>
          <div className="col-span-9 space-y-5">
            {experience.map((exp) => (
              <article key={exp.id} className="cv-avoid-break space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-950 text-[1.02em]">{exp.role || 'Cargo'}</h3>
                  <span className="text-[0.84em] text-slate-400">
                    {[exp.startDate, exp.current ? 'Actualidad' : exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                <p className="text-[0.89em] text-slate-500">
                  {[exp.company, exp.location].filter(Boolean).join(' · ')}
                </p>
                {exp.highlights.filter((h) => h.trim()).length > 0 && (
                  <ul className="space-y-1 text-[0.92em] text-slate-600 pt-1">
                    {exp.highlights
                      .filter((h) => h.trim())
                      .map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span style={{ color: accent }}>—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Educación */}
      {sectionVisibility.education && education.length > 0 && (
        <section className="grid grid-cols-12 gap-5 pt-2 border-t border-slate-100">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Educación
            </h2>
          </div>
          <div className="col-span-9 space-y-3">
            {education.map((edu) => (
              <article key={edu.id} className="cv-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-950 text-[0.98em]">{edu.degree}</h3>
                  <span className="text-[0.84em] text-slate-400">
                    {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                <p className="text-[0.89em] text-slate-500">
                  {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                </p>
                {edu.details && <p className="text-[0.88em] text-slate-500 mt-0.5">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Habilidades */}
      {sectionVisibility.skills && skills.length > 0 && (
        <section className="grid grid-cols-12 gap-5 pt-2 border-t border-slate-100 cv-avoid-break">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Habilidades
            </h2>
          </div>
          <div className="col-span-9 flex flex-wrap gap-x-4 gap-y-1.5 text-[0.92em] text-slate-700">
            {skills.map((skill) => (
              <span key={skill.id} className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: accent }} />
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Proyectos */}
      {sectionVisibility.projects && projects.length > 0 && (
        <section className="grid grid-cols-12 gap-5 pt-2 border-t border-slate-100">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Proyectos
            </h2>
          </div>
          <div className="col-span-9 space-y-3">
            {projects.map((proj) => (
              <article key={proj.id} className="cv-avoid-break space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold text-slate-950 text-[0.96em]">{proj.name}</h3>
                  {proj.link && (
                    <a
                      href={toHref(proj.link)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[0.84em] hover:underline"
                      style={{ color: accent }}
                    >
                      {formatUrlForDisplay(proj.link)}
                    </a>
                  )}
                </div>
                {proj.description && <p className="text-[0.91em] text-slate-600">{proj.description}</p>}
                {proj.technologies && <p className="text-[0.83em] text-slate-400">{proj.technologies}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Idiomas & Certificaciones */}
      {((sectionVisibility.languages && languages.length > 0) ||
        (sectionVisibility.certifications && certifications.length > 0)) && (
        <section className="grid grid-cols-12 gap-5 pt-2 border-t border-slate-100 cv-avoid-break">
          <div className="col-span-3">
            <h2 className="text-[0.76em] font-semibold uppercase tracking-[0.18em]" style={{ color: accent }}>
              Adicional
            </h2>
          </div>
          <div className="col-span-9 grid grid-cols-2 gap-6">
            {sectionVisibility.languages && languages.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[0.82em] font-semibold text-slate-900 uppercase tracking-wider">Idiomas</h3>
                <ul className="space-y-1 text-[0.9em] text-slate-600">
                  {languages.map((lang) => (
                    <li key={lang.id}>
                      <span className="font-medium text-slate-800">{lang.name}</span> — {lang.level}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {sectionVisibility.certifications && certifications.length > 0 && (
              <div className="space-y-1.5">
                <h3 className="text-[0.82em] font-semibold text-slate-900 uppercase tracking-wider">
                  Certificaciones
                </h3>
                <ul className="space-y-1 text-[0.9em] text-slate-600">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <span className="font-medium text-slate-800">{cert.name}</span>
                      {(cert.issuer || cert.date) && (
                        <span className="text-slate-400">
                          {' '}
                          · {[cert.issuer, cert.date].filter(Boolean).join(', ')}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
};
