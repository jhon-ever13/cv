import React from 'react';
import type { CVData, CVDesignConfig } from '../../types';
import { formatUrlForDisplay, toHref } from '../../utils/storage';

interface TemplateProps {
  data: CVData;
  design: CVDesignConfig;
}

export const ClassicTemplate: React.FC<TemplateProps> = ({ data, design }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications, sectionVisibility } =
    data;
  const accent = design.accentColor;

  const contactItems = [
    personalInfo.location,
    personalInfo.phone,
    personalInfo.email,
    personalInfo.linkedin ? formatUrlForDisplay(personalInfo.linkedin) : '',
    personalInfo.github ? formatUrlForDisplay(personalInfo.github) : '',
    personalInfo.website ? formatUrlForDisplay(personalInfo.website) : '',
  ].filter(Boolean);

  // Agrupar habilidades por categoría para formato ATS compacto
  const skillsByCategory = skills.reduce<Record<string, string[]>>((acc, item) => {
    const key = item.category?.trim() || 'Competencias';
    if (!acc[key]) acc[key] = [];
    acc[key].push(item.name);
    return acc;
  }, {});

  return (
    <div className="min-h-[inherit] bg-white text-slate-900 px-10 py-9 space-y-5 leading-relaxed">
      {/* Encabezado clásico centrado */}
      <header className="text-center border-b-2 pb-4 space-y-1.5" style={{ borderColor: accent }}>
        {sectionVisibility.photo && personalInfo.photoUrl && (
          <div className="flex justify-center mb-2">
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || 'Foto'}
              className="w-20 h-20 rounded-full object-cover border-2"
              style={{ borderColor: accent }}
            />
          </div>
        )}
        <h1 className="text-[2em] font-bold tracking-tight text-slate-900">
          {personalInfo.fullName || 'Tu Nombre Completo'}
        </h1>
        {personalInfo.jobTitle && (
          <p className="text-[1.06em] font-medium" style={{ color: accent }}>
            {personalInfo.jobTitle}
          </p>
        )}
        {contactItems.length > 0 && (
          <p className="text-[0.86em] text-slate-600 flex flex-wrap justify-center gap-x-2 gap-y-0.5 pt-1">
            {contactItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span className="text-slate-300">•</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </p>
        )}
      </header>

      {/* Perfil profesional */}
      {sectionVisibility.summary && summary.trim() && (
        <section className="space-y-1.5">
          <h2
            className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
            style={{ color: accent }}
          >
            Perfil Profesional
          </h2>
          <p className="text-[0.94em] text-slate-700 whitespace-pre-line">{summary}</p>
        </section>
      )}

      {/* Experiencia */}
      {sectionVisibility.experience && experience.length > 0 && (
        <section className="space-y-3">
          <h2
            className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
            style={{ color: accent }}
          >
            Experiencia Profesional
          </h2>
          <div className="space-y-3.5">
            {experience.map((exp) => (
              <article key={exp.id} className="cv-avoid-break space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-[1.02em]">
                    {exp.role || 'Cargo'}
                    {exp.company && <span className="font-normal text-slate-700"> — {exp.company}</span>}
                  </h3>
                  <span className="text-[0.86em] font-medium text-slate-600">
                    {[exp.startDate, exp.current ? 'Actualidad' : exp.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                {exp.location && <p className="text-[0.86em] italic text-slate-500">{exp.location}</p>}
                {exp.highlights.filter((h) => h.trim()).length > 0 && (
                  <ul className="list-disc pl-5 space-y-0.5 text-[0.93em] text-slate-700">
                    {exp.highlights
                      .filter((h) => h.trim())
                      .map((item, idx) => (
                        <li key={idx}>{item}</li>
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
        <section className="space-y-2.5">
          <h2
            className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
            style={{ color: accent }}
          >
            Formación Académica
          </h2>
          <div className="space-y-2.5">
            {education.map((edu) => (
              <article key={edu.id} className="cv-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-[0.98em]">{edu.degree}</h3>
                  <span className="text-[0.86em] text-slate-600">
                    {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                  </span>
                </div>
                <p className="text-[0.9em] text-slate-700">
                  {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                </p>
                {edu.details && <p className="text-[0.88em] text-slate-600 mt-0.5">{edu.details}</p>}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Habilidades */}
      {sectionVisibility.skills && skills.length > 0 && (
        <section className="space-y-2 cv-avoid-break">
          <h2
            className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
            style={{ color: accent }}
          >
            Habilidades Técnicas y Competencias
          </h2>
          <div className="space-y-1 text-[0.92em] text-slate-700">
            {Object.entries(skillsByCategory).map(([category, names]) => (
              <p key={category}>
                <span className="font-bold text-slate-900">{category}:</span> {names.join(', ')}
              </p>
            ))}
          </div>
        </section>
      )}

      {/* Proyectos */}
      {sectionVisibility.projects && projects.length > 0 && (
        <section className="space-y-2.5">
          <h2
            className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
            style={{ color: accent }}
          >
            Proyectos
          </h2>
          <div className="space-y-2.5">
            {projects.map((proj) => (
              <article key={proj.id} className="cv-avoid-break space-y-0.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-[0.96em]">
                    {proj.name}
                    {proj.role && <span className="font-normal text-slate-600"> ({proj.role})</span>}
                  </h3>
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
                {proj.description && <p className="text-[0.92em] text-slate-700">{proj.description}</p>}
                {proj.technologies && (
                  <p className="text-[0.85em] text-slate-500">Stack: {proj.technologies}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Idiomas y Certificaciones en fila */}
      {((sectionVisibility.languages && languages.length > 0) ||
        (sectionVisibility.certifications && certifications.length > 0)) && (
        <div className="grid grid-cols-2 gap-6 pt-1 cv-avoid-break">
          {sectionVisibility.languages && languages.length > 0 && (
            <section className="space-y-1.5">
              <h2
                className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
                style={{ color: accent }}
              >
                Idiomas
              </h2>
              <ul className="space-y-1 text-[0.92em] text-slate-700">
                {languages.map((lang) => (
                  <li key={lang.id} className="flex justify-between">
                    <span className="font-semibold text-slate-900">{lang.name}</span>
                    <span>{lang.level}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {sectionVisibility.certifications && certifications.length > 0 && (
            <section className="space-y-1.5">
              <h2
                className="text-[0.86em] font-bold uppercase tracking-[0.14em] border-b border-slate-200 pb-1"
                style={{ color: accent }}
              >
                Certificaciones
              </h2>
              <ul className="space-y-1 text-[0.9em] text-slate-700">
                {certifications.map((cert) => (
                  <li key={cert.id}>
                    <span className="font-semibold text-slate-900">{cert.name}</span>
                    {(cert.issuer || cert.date) && (
                      <span className="text-slate-600">
                        {' '}
                        — {[cert.issuer, cert.date].filter(Boolean).join(', ')}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
};
