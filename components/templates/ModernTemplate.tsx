import React from 'react';
import type { CVData, CVDesignConfig } from '../../types';
import { formatUrlForDisplay, toHref } from '../../utils/storage';
import {
  GithubIcon,
  GlobeIcon,
  LinkedinIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../Icons';

interface TemplateProps {
  data: CVData;
  design: CVDesignConfig;
}

export const ModernTemplate: React.FC<TemplateProps> = ({ data, design }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications, sectionVisibility } =
    data;
  const accent = design.accentColor;

  const initials = (personalInfo.fullName || 'CV')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');

  return (
    <div className="grid grid-cols-12 min-h-[inherit] bg-white text-slate-800 leading-relaxed">
      {/* Barra lateral izquierda */}
      <aside
        className="col-span-4 text-white p-7 flex flex-col gap-6"
        style={{ backgroundColor: accent }}
      >
        {sectionVisibility.photo && (
          <div className="flex justify-center pt-1">
            {personalInfo.photoUrl ? (
              <img
                src={personalInfo.photoUrl}
                alt={personalInfo.fullName || 'Foto de perfil'}
                className="w-28 h-28 rounded-full object-cover border-4 border-white/30 shadow-md"
              />
            ) : (
              <div className="w-28 h-28 rounded-full bg-white/15 border-4 border-white/25 flex items-center justify-center text-2xl font-bold tracking-wider">
                {initials}
              </div>
            )}
          </div>
        )}

        {/* Contacto */}
        <section className="space-y-2.5">
          <h2 className="text-[0.78em] font-bold uppercase tracking-[0.16em] text-white/75 border-b border-white/20 pb-1.5">
            Contacto
          </h2>
          <ul className="space-y-2 text-[0.88em] text-white/95">
            {personalInfo.email && (
              <li className="flex items-start gap-2.5 break-all">
                <MailIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <span>{personalInfo.email}</span>
              </li>
            )}
            {personalInfo.phone && (
              <li className="flex items-start gap-2.5">
                <PhoneIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <span>{personalInfo.phone}</span>
              </li>
            )}
            {personalInfo.location && (
              <li className="flex items-start gap-2.5">
                <MapPinIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <span>{personalInfo.location}</span>
              </li>
            )}
            {personalInfo.website && (
              <li className="flex items-start gap-2.5 break-all">
                <GlobeIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <a href={toHref(personalInfo.website)} target="_blank" rel="noreferrer" className="hover:underline">
                  {formatUrlForDisplay(personalInfo.website)}
                </a>
              </li>
            )}
            {personalInfo.linkedin && (
              <li className="flex items-start gap-2.5 break-all">
                <LinkedinIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <a href={toHref(personalInfo.linkedin)} target="_blank" rel="noreferrer" className="hover:underline">
                  {formatUrlForDisplay(personalInfo.linkedin)}
                </a>
              </li>
            )}
            {personalInfo.github && (
              <li className="flex items-start gap-2.5 break-all">
                <GithubIcon size={14} className="shrink-0 mt-0.5 text-white/80" />
                <a href={toHref(personalInfo.github)} target="_blank" rel="noreferrer" className="hover:underline">
                  {formatUrlForDisplay(personalInfo.github)}
                </a>
              </li>
            )}
          </ul>
        </section>

        {/* Habilidades */}
        {sectionVisibility.skills && skills.length > 0 && (
          <section className="space-y-3 cv-avoid-break">
            <h2 className="text-[0.78em] font-bold uppercase tracking-[0.16em] text-white/75 border-b border-white/20 pb-1.5">
              Habilidades
            </h2>
            <div className="space-y-2.5">
              {skills.map((skill) => (
                <div key={skill.id} className="space-y-1">
                  <div className="flex justify-between text-[0.86em] font-medium">
                    <span>{skill.name}</span>
                    {skill.category && <span className="text-[0.82em] text-white/65">{skill.category}</span>}
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-white/20 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-white"
                      style={{ width: `${Math.min(5, Math.max(1, skill.level)) * 20}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Idiomas */}
        {sectionVisibility.languages && languages.length > 0 && (
          <section className="space-y-2.5 cv-avoid-break">
            <h2 className="text-[0.78em] font-bold uppercase tracking-[0.16em] text-white/75 border-b border-white/20 pb-1.5">
              Idiomas
            </h2>
            <ul className="space-y-1.5 text-[0.88em]">
              {languages.map((lang) => (
                <li key={lang.id} className="flex justify-between gap-2">
                  <span className="font-medium">{lang.name}</span>
                  <span className="text-white/75">{lang.level}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Certificaciones */}
        {sectionVisibility.certifications && certifications.length > 0 && (
          <section className="space-y-2.5 cv-avoid-break">
            <h2 className="text-[0.78em] font-bold uppercase tracking-[0.16em] text-white/75 border-b border-white/20 pb-1.5">
              Certificaciones
            </h2>
            <ul className="space-y-2 text-[0.86em]">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <p className="font-semibold leading-snug">{cert.name}</p>
                  <p className="text-white/75 text-[0.9em]">
                    {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>

      {/* Columna principal derecha */}
      <main className="col-span-8 p-8 space-y-6">
        <header className="border-b-2 pb-4" style={{ borderColor: accent }}>
          <h1 className="text-[2.1em] font-bold tracking-tight text-slate-900 leading-tight">
            {personalInfo.fullName || 'Tu Nombre Completo'}
          </h1>
          {personalInfo.jobTitle && (
            <p className="text-[1.12em] font-medium mt-1" style={{ color: accent }}>
              {personalInfo.jobTitle}
            </p>
          )}
        </header>

        {/* Perfil profesional */}
        {sectionVisibility.summary && summary.trim() && (
          <section className="space-y-2">
            <h2
              className="text-[0.82em] font-bold uppercase tracking-[0.15em]"
              style={{ color: accent }}
            >
              Perfil Profesional
            </h2>
            <p className="text-slate-600 text-[0.95em] whitespace-pre-line">{summary}</p>
          </section>
        )}

        {/* Experiencia */}
        {sectionVisibility.experience && experience.length > 0 && (
          <section className="space-y-4">
            <h2
              className="text-[0.82em] font-bold uppercase tracking-[0.15em]"
              style={{ color: accent }}
            >
              Experiencia Laboral
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <article
                  key={exp.id}
                  className="cv-avoid-break pl-3.5 border-l-2 space-y-1.5"
                  style={{ borderColor: `${accent}45` }}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <h3 className="font-bold text-slate-900 text-[1.03em]">{exp.role || 'Cargo'}</h3>
                    <span className="text-[0.85em] font-medium text-slate-500">
                      {[exp.startDate, exp.current ? 'Actualidad' : exp.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  <p className="text-[0.9em] font-medium text-slate-600">
                    {[exp.company, exp.location].filter(Boolean).join(' · ')}
                  </p>
                  {exp.highlights.filter((h) => h.trim()).length > 0 && (
                    <ul className="list-disc pl-4 space-y-1 text-[0.92em] text-slate-600">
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

        {/* Proyectos */}
        {sectionVisibility.projects && projects.length > 0 && (
          <section className="space-y-3">
            <h2
              className="text-[0.82em] font-bold uppercase tracking-[0.15em]"
              style={{ color: accent }}
            >
              Proyectos Destacados
            </h2>
            <div className="space-y-3">
              {projects.map((proj) => (
                <article key={proj.id} className="cv-avoid-break space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-[0.98em]">
                      {proj.name}
                      {proj.role && <span className="font-normal text-slate-500"> · {proj.role}</span>}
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
                  {proj.description && <p className="text-[0.92em] text-slate-600">{proj.description}</p>}
                  {proj.technologies && (
                    <p className="text-[0.84em] text-slate-500">
                      <span className="font-semibold text-slate-700">Tecnologías:</span> {proj.technologies}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Educación */}
        {sectionVisibility.education && education.length > 0 && (
          <section className="space-y-3">
            <h2
              className="text-[0.82em] font-bold uppercase tracking-[0.15em]"
              style={{ color: accent }}
            >
              Educación
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <article key={edu.id} className="cv-avoid-break">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-bold text-slate-900 text-[0.98em]">{edu.degree}</h3>
                    <span className="text-[0.85em] text-slate-500">
                      {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  <p className="text-[0.9em] text-slate-600 font-medium">
                    {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                  </p>
                  {edu.details && <p className="text-[0.88em] text-slate-500 mt-0.5">{edu.details}</p>}
                </article>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
};
