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

export const ExecutiveTemplate: React.FC<TemplateProps> = ({ data, design }) => {
  const { personalInfo, summary, experience, education, skills, languages, projects, certifications, sectionVisibility } =
    data;
  const accent = design.accentColor;

  return (
    <div className="min-h-[inherit] bg-white text-slate-800 leading-relaxed flex flex-col">
      {/* Cabecera ejecutiva */}
      <header className="bg-slate-900 text-white px-9 py-7 border-b-4" style={{ borderColor: accent }}>
        <div className="flex items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h1 className="text-[2.15em] font-bold tracking-tight leading-tight">
              {personalInfo.fullName || 'Tu Nombre Completo'}
            </h1>
            {personalInfo.jobTitle && (
              <p className="text-[1.08em] font-medium text-slate-300">{personalInfo.jobTitle}</p>
            )}
          </div>
          {sectionVisibility.photo && personalInfo.photoUrl && (
            <img
              src={personalInfo.photoUrl}
              alt={personalInfo.fullName || 'Foto'}
              className="w-20 h-20 rounded-xl object-cover border-2 border-white/25 shrink-0"
            />
          )}
        </div>

        <div className="mt-4 pt-3.5 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.85em] text-slate-200">
          {personalInfo.email && (
            <span className="inline-flex items-center gap-1.5">
              <MailIcon size={13} className="text-slate-400" />
              {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span className="inline-flex items-center gap-1.5">
              <PhoneIcon size={13} className="text-slate-400" />
              {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon size={13} className="text-slate-400" />
              {personalInfo.location}
            </span>
          )}
          {personalInfo.linkedin && (
            <a
              href={toHref(personalInfo.linkedin)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <LinkedinIcon size={13} className="text-slate-400" />
              {formatUrlForDisplay(personalInfo.linkedin)}
            </a>
          )}
          {personalInfo.github && (
            <a
              href={toHref(personalInfo.github)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <GithubIcon size={13} className="text-slate-400" />
              {formatUrlForDisplay(personalInfo.github)}
            </a>
          )}
          {personalInfo.website && (
            <a
              href={toHref(personalInfo.website)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:underline"
            >
              <GlobeIcon size={13} className="text-slate-400" />
              {formatUrlForDisplay(personalInfo.website)}
            </a>
          )}
        </div>
      </header>

      {/* Cuerpo */}
      <div className="px-9 py-7 space-y-6 flex-1">
        {sectionVisibility.summary && summary.trim() && (
          <section
            className="bg-slate-50 border-l-4 px-5 py-3.5 rounded-r-lg"
            style={{ borderColor: accent }}
          >
            <h2 className="text-[0.78em] font-bold uppercase tracking-[0.15em] text-slate-500 mb-1">
              Resumen Ejecutivo
            </h2>
            <p className="text-[0.94em] text-slate-700 whitespace-pre-line">{summary}</p>
          </section>
        )}

        {/* Experiencia */}
        {sectionVisibility.experience && experience.length > 0 && (
          <section className="space-y-3.5">
            <h2
              className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
              style={{ color: accent }}
            >
              <span>Trayectoria Profesional</span>
              <span className="h-px flex-1 bg-slate-200" />
            </h2>
            <div className="space-y-4">
              {experience.map((exp) => (
                <article key={exp.id} className="cv-avoid-break space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-slate-900 text-[1.03em]">{exp.role || 'Cargo'}</h3>
                      <p className="text-[0.9em] font-semibold" style={{ color: accent }}>
                        {[exp.company, exp.location].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <span className="text-[0.84em] font-semibold bg-slate-100 text-slate-700 px-2.5 py-0.5 rounded-full">
                      {[exp.startDate, exp.current ? 'Actualidad' : exp.endDate].filter(Boolean).join(' – ')}
                    </span>
                  </div>
                  {exp.highlights.filter((h) => h.trim()).length > 0 && (
                    <ul className="list-disc pl-5 space-y-1 text-[0.92em] text-slate-600 pt-1">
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

        {/* Cuadrícula inferior de 2 columnas */}
        <div className="grid grid-cols-12 gap-7">
          <div className="col-span-7 space-y-5">
            {sectionVisibility.education && education.length > 0 && (
              <section className="space-y-2.5">
                <h2
                  className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
                  style={{ color: accent }}
                >
                  <span>Educación</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </h2>
                <div className="space-y-2.5">
                  {education.map((edu) => (
                    <article key={edu.id} className="cv-avoid-break">
                      <div className="flex justify-between gap-2 items-baseline">
                        <h3 className="font-bold text-slate-900 text-[0.96em]">{edu.degree}</h3>
                        <span className="text-[0.82em] text-slate-500 shrink-0">
                          {[edu.startDate, edu.endDate].filter(Boolean).join(' – ')}
                        </span>
                      </div>
                      <p className="text-[0.89em] text-slate-600">
                        {[edu.institution, edu.location].filter(Boolean).join(' · ')}
                      </p>
                      {edu.details && <p className="text-[0.86em] text-slate-500 mt-0.5">{edu.details}</p>}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {sectionVisibility.projects && projects.length > 0 && (
              <section className="space-y-2.5">
                <h2
                  className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
                  style={{ color: accent }}
                >
                  <span>Proyectos Clave</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </h2>
                <div className="space-y-2.5">
                  {projects.map((proj) => (
                    <article key={proj.id} className="cv-avoid-break space-y-0.5">
                      <h3 className="font-bold text-slate-900 text-[0.95em]">
                        {proj.name}
                        {proj.role && <span className="font-normal text-slate-500"> · {proj.role}</span>}
                      </h3>
                      {proj.description && <p className="text-[0.9em] text-slate-600">{proj.description}</p>}
                      {proj.technologies && (
                        <p className="text-[0.82em] text-slate-500">{proj.technologies}</p>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>

          <div className="col-span-5 space-y-5">
            {sectionVisibility.skills && skills.length > 0 && (
              <section className="space-y-2.5 cv-avoid-break">
                <h2
                  className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
                  style={{ color: accent }}
                >
                  <span>Competencias</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="text-[0.84em] font-medium px-2.5 py-1 rounded-md border"
                      style={{
                        borderColor: `${accent}35`,
                        backgroundColor: `${accent}0d`,
                        color: '#1e293b',
                      }}
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {sectionVisibility.languages && languages.length > 0 && (
              <section className="space-y-2 cv-avoid-break">
                <h2
                  className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
                  style={{ color: accent }}
                >
                  <span>Idiomas</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </h2>
                <ul className="space-y-1 text-[0.9em]">
                  {languages.map((lang) => (
                    <li key={lang.id} className="flex justify-between">
                      <span className="font-semibold text-slate-800">{lang.name}</span>
                      <span className="text-slate-500">{lang.level}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {sectionVisibility.certifications && certifications.length > 0 && (
              <section className="space-y-2 cv-avoid-break">
                <h2
                  className="text-[0.84em] font-bold uppercase tracking-[0.15em] flex items-center gap-2.5"
                  style={{ color: accent }}
                >
                  <span>Certificaciones</span>
                  <span className="h-px flex-1 bg-slate-200" />
                </h2>
                <ul className="space-y-1.5 text-[0.88em]">
                  {certifications.map((cert) => (
                    <li key={cert.id}>
                      <p className="font-semibold text-slate-800 leading-snug">{cert.name}</p>
                      <p className="text-slate-500 text-[0.9em]">
                        {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
