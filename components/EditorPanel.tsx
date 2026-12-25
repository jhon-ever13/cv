import React, { useRef, useState } from 'react';
import type {
  CertificationItem,
  CVData,
  CVDesignConfig,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  SectionVisibility,
  SkillItem,
} from '../types';
import { createId } from '../utils/storage';
import { DesignPanel } from './DesignPanel';
import {
  BriefcaseIcon,
  CameraIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  GraduationCapIcon,
  LayersIcon,
  PaletteIcon,
  PlusIcon,
  TrashIcon,
  UserIcon,
  WrenchIcon,
} from './Icons';

type EditorTab = 'design' | 'personal' | 'experience' | 'education' | 'skills' | 'extras';

interface EditorPanelProps {
  data: CVData;
  design: CVDesignConfig;
  onChangeData: (updater: (prev: CVData) => CVData) => void;
  onChangeDesign: (next: Partial<CVDesignConfig>) => void;
}

const TABS: { id: EditorTab; label: string; icon: React.ReactNode }[] = [
  { id: 'design', label: 'Diseño', icon: <PaletteIcon size={15} /> },
  { id: 'personal', label: 'Datos', icon: <UserIcon size={15} /> },
  { id: 'experience', label: 'Experiencia', icon: <BriefcaseIcon size={15} /> },
  { id: 'education', label: 'Educación', icon: <GraduationCapIcon size={15} /> },
  { id: 'skills', label: 'Habilidades', icon: <WrenchIcon size={15} /> },
  { id: 'extras', label: 'Extras', icon: <LayersIcon size={15} /> },
];

const inputClass =
  'w-full px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition-colors';
const labelClass = 'block text-xs font-semibold text-slate-600 mb-1';

function moveItem<T>(list: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= list.length) return list;
  const copy = [...list];
  [copy[index], copy[target]] = [copy[target], copy[index]];
  return copy;
}

export const EditorPanel: React.FC<EditorPanelProps> = ({
  data,
  design,
  onChangeData,
  onChangeDesign,
}) => {
  const [activeTab, setActiveTab] = useState<EditorTab>('design');
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState(4);
  const photoInputRef = useRef<HTMLInputElement>(null);

  const handleVisibilityChange = (key: keyof SectionVisibility, value: boolean) => {
    onChangeData((prev) => ({
      ...prev,
      sectionVisibility: { ...prev.sectionVisibility, [key]: value },
    }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        // Redimensionar a máx 360px para mantener ligero localStorage y exportación JSON
        const maxSize = 360;
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          onChangeData((prev) => ({
            ...prev,
            personalInfo: { ...prev.personalInfo, photoUrl: dataUrl },
            sectionVisibility: { ...prev.sectionVisibility, photo: true },
          }));
        }
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  // --- Experiencia ---
  const addExperience = () => {
    const item: ExperienceItem = {
      id: createId('exp'),
      role: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      highlights: [''],
    };
    onChangeData((prev) => ({ ...prev, experience: [item, ...prev.experience] }));
  };

  const updateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    onChangeData((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  // --- Educación ---
  const addEducation = () => {
    const item: EducationItem = {
      id: createId('edu'),
      degree: '',
      institution: '',
      location: '',
      startDate: '',
      endDate: '',
      details: '',
    };
    onChangeData((prev) => ({ ...prev, education: [item, ...prev.education] }));
  };

  const updateEducation = (id: string, patch: Partial<EducationItem>) => {
    onChangeData((prev) => ({
      ...prev,
      education: prev.education.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  // --- Habilidades ---
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    const item: SkillItem = {
      id: createId('sk'),
      name: trimmed,
      category: newSkillCategory.trim(),
      level: newSkillLevel,
    };
    onChangeData((prev) => ({ ...prev, skills: [...prev.skills, item] }));
    setNewSkillName('');
  };

  // --- Idiomas ---
  const addLanguage = () => {
    const item: LanguageItem = { id: createId('lang'), name: '', level: 'Intermedio' };
    onChangeData((prev) => ({ ...prev, languages: [...prev.languages, item] }));
  };

  // --- Proyectos ---
  const addProject = () => {
    const item: ProjectItem = {
      id: createId('proj'),
      name: '',
      role: '',
      link: '',
      description: '',
      technologies: '',
    };
    onChangeData((prev) => ({ ...prev, projects: [item, ...prev.projects] }));
  };

  // --- Certificaciones ---
  const addCertification = () => {
    const item: CertificationItem = { id: createId('cert'), name: '', issuer: '', date: '' };
    onChangeData((prev) => ({ ...prev, certifications: [item, ...prev.certifications] }));
  };

  return (
    <aside className="no-print w-full lg:w-[460px] xl:w-[500px] shrink-0 bg-white border-r border-slate-200 flex flex-col h-full overflow-hidden">
      {/* Navegación por pestañas */}
      <nav className="grid grid-cols-6 border-b border-slate-200 bg-slate-50/70 px-1.5 pt-1.5 gap-1">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 py-2 px-1 rounded-t-lg text-[11px] font-semibold transition-colors border-b-2 ${
                active
                  ? 'bg-white text-blue-600 border-blue-600'
                  : 'text-slate-500 border-transparent hover:text-slate-800 hover:bg-slate-100/80'
              }`}
            >
              {tab.icon}
              <span className="truncate max-w-full">{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Contenido desplazable */}
      <div className="flex-1 overflow-y-auto editor-scroll p-5 space-y-6">
        {activeTab === 'design' && (
          <DesignPanel
            design={design}
            visibility={data.sectionVisibility}
            onChangeDesign={onChangeDesign}
            onChangeVisibility={handleVisibilityChange}
          />
        )}

        {activeTab === 'personal' && (
          <div className="space-y-5">
            {/* Foto de perfil */}
            <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center gap-4">
              {data.personalInfo.photoUrl ? (
                <img
                  src={data.personalInfo.photoUrl}
                  alt="Foto"
                  className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center shrink-0">
                  <CameraIcon size={20} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-700">Foto de perfil (opcional)</p>
                <p className="text-[11px] text-slate-500 mb-2">Se guarda localmente en tu navegador.</p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="px-2.5 py-1 text-xs font-semibold rounded-md bg-white border border-slate-300 text-slate-700 hover:bg-slate-100"
                  >
                    {data.personalInfo.photoUrl ? 'Cambiar foto' : 'Subir imagen'}
                  </button>
                  {data.personalInfo.photoUrl && (
                    <button
                      type="button"
                      onClick={() =>
                        onChangeData((prev) => ({
                          ...prev,
                          personalInfo: { ...prev.personalInfo, photoUrl: '' },
                          sectionVisibility: { ...prev.sectionVisibility, photo: false },
                        }))
                      }
                      className="px-2.5 py-1 text-xs font-semibold rounded-md text-rose-600 hover:bg-rose-50"
                    >
                      Quitar
                    </button>
                  )}
                </div>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2">
                <label className={labelClass}>Nombre completo</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Ej. Valeria Mendoza Ríos"
                  value={data.personalInfo.fullName}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, fullName: e.target.value },
                    }))
                  }
                />
              </div>

              <div className="sm:col-span-2">
                <label className={labelClass}>Título profesional</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Ej. Ingeniera de Software Full-Stack"
                  value={data.personalInfo.jobTitle}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, jobTitle: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Correo electrónico</label>
                <input
                  type="email"
                  className={inputClass}
                  placeholder="nombre@correo.com"
                  value={data.personalInfo.email}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, email: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Teléfono</label>
                <input
                  type="tel"
                  className={inputClass}
                  placeholder="+57 300 000 0000"
                  value={data.personalInfo.phone}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, phone: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Ubicación</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="Ciudad, País"
                  value={data.personalInfo.location}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, location: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>Sitio web / Portafolio</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="tuportafolio.dev"
                  value={data.personalInfo.website}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, website: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>LinkedIn</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="linkedin.com/in/usuario"
                  value={data.personalInfo.linkedin}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, linkedin: e.target.value },
                    }))
                  }
                />
              </div>

              <div>
                <label className={labelClass}>GitHub</label>
                <input
                  type="text"
                  className={inputClass}
                  placeholder="github.com/usuario"
                  value={data.personalInfo.github}
                  onChange={(e) =>
                    onChangeData((prev) => ({
                      ...prev,
                      personalInfo: { ...prev.personalInfo, github: e.target.value },
                    }))
                  }
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Perfil profesional</label>
              <textarea
                rows={4}
                className={inputClass}
                placeholder="Resume tu experiencia, especialidad y propuesta de valor en 3 o 4 líneas..."
                value={data.summary}
                onChange={(e) => onChangeData((prev) => ({ ...prev, summary: e.target.value }))}
              />
            </div>
          </div>
        )}

        {activeTab === 'experience' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Experiencia laboral</h3>
                <p className="text-xs text-slate-500">Agrega tus roles más recientes y logros medibles.</p>
              </div>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
              >
                <PlusIcon size={14} /> Añadir
              </button>
            </div>

            {data.experience.length === 0 && (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
                No hay experiencias aún. Pulsa «Añadir» para crear la primera.
              </div>
            )}

            {data.experience.map((exp, idx) => (
              <div key={exp.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 truncate">
                    {exp.role || exp.company || `Experiencia #${idx + 1}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        onChangeData((prev) => ({ ...prev, experience: moveItem(prev.experience, idx, -1) }))
                      }
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30"
                      title="Subir"
                    >
                      <ChevronUpIcon size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.experience.length - 1}
                      onClick={() =>
                        onChangeData((prev) => ({ ...prev, experience: moveItem(prev.experience, idx, 1) }))
                      }
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30"
                      title="Bajar"
                    >
                      <ChevronDownIcon size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeData((prev) => ({
                          ...prev,
                          experience: prev.experience.filter((item) => item.id !== exp.id),
                        }))
                      }
                      className="p-1 rounded hover:bg-rose-100 text-rose-500"
                      title="Eliminar"
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="col-span-2">
                    <label className={labelClass}>Cargo / Puesto</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Desarrolladora Frontend"
                      value={exp.role}
                      onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Empresa</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Nombre de la empresa"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Ubicación / Modalidad</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Remoto / Ciudad"
                      value={exp.location}
                      onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Inicio</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Ene 2022"
                      value={exp.startDate}
                      onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Fin</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Dic 2024"
                      disabled={exp.current}
                      value={exp.current ? 'Actualidad' : exp.endDate}
                      onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={exp.current}
                    onChange={(e) => updateExperience(exp.id, { current: e.target.checked })}
                    className="rounded accent-blue-600"
                  />
                  Trabajo aquí actualmente
                </label>

                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-slate-600">Logros y responsabilidades</label>
                    <button
                      type="button"
                      onClick={() => updateExperience(exp.id, { highlights: [...exp.highlights, ''] })}
                      className="text-xs font-semibold text-blue-600 hover:underline inline-flex items-center gap-1"
                    >
                      <PlusIcon size={12} /> Punto
                    </button>
                  </div>
                  {exp.highlights.map((bullet, bIdx) => (
                    <div key={bIdx} className="flex gap-1.5 items-start">
                      <textarea
                        rows={2}
                        className={`${inputClass} text-xs py-1.5`}
                        placeholder="Describe un logro o responsabilidad concreta..."
                        value={bullet}
                        onChange={(e) => {
                          const next = [...exp.highlights];
                          next[bIdx] = e.target.value;
                          updateExperience(exp.id, { highlights: next });
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = exp.highlights.filter((_, i) => i !== bIdx);
                          updateExperience(exp.id, { highlights: next.length ? next : [''] });
                        }}
                        className="p-1.5 mt-0.5 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-500"
                        title="Quitar punto"
                      >
                        <TrashIcon size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'education' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Formación académica</h3>
                <p className="text-xs text-slate-500">Títulos universitarios, diplomados o formación técnica.</p>
              </div>
              <button
                type="button"
                onClick={addEducation}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 transition-colors"
              >
                <PlusIcon size={14} /> Añadir
              </button>
            </div>

            {data.education.length === 0 && (
              <div className="text-center py-8 px-4 rounded-xl border border-dashed border-slate-300 text-xs text-slate-500">
                No hay estudios registrados todavía.
              </div>
            )}

            {data.education.map((edu, idx) => (
              <div key={edu.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-700 truncate">
                    {edu.degree || edu.institution || `Estudio #${idx + 1}`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() =>
                        onChangeData((prev) => ({ ...prev, education: moveItem(prev.education, idx, -1) }))
                      }
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30"
                    >
                      <ChevronUpIcon size={14} />
                    </button>
                    <button
                      type="button"
                      disabled={idx === data.education.length - 1}
                      onClick={() =>
                        onChangeData((prev) => ({ ...prev, education: moveItem(prev.education, idx, 1) }))
                      }
                      className="p-1 rounded hover:bg-slate-200 text-slate-500 disabled:opacity-30"
                    >
                      <ChevronDownIcon size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChangeData((prev) => ({
                          ...prev,
                          education: prev.education.filter((item) => item.id !== edu.id),
                        }))
                      }
                      className="p-1 rounded hover:bg-rose-100 text-rose-500"
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="col-span-2">
                    <label className={labelClass}>Título / Programa</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Ingeniería de Sistemas"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Institución</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Universidad o instituto"
                      value={edu.institution}
                      onChange={(e) => updateEducation(edu.id, { institution: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Ubicación</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ciudad, País"
                      value={edu.location}
                      onChange={(e) => updateEducation(edu.id, { location: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Año inicio</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2018"
                      value={edu.startDate}
                      onChange={(e) => updateEducation(edu.id, { startDate: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Año fin</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="2023"
                      value={edu.endDate}
                      onChange={(e) => updateEducation(edu.id, { endDate: e.target.value })}
                    />
                  </div>
                  <div className="col-span-2">
                    <label className={labelClass}>Detalles adicionales (opcional)</label>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Mención honorífica, tesis, énfasis..."
                      value={edu.details}
                      onChange={(e) => updateEducation(edu.id, { details: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'skills' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Habilidades</h3>
              <p className="text-xs text-slate-500">Agrega competencias técnicas o blandas y su nivel.</p>
            </div>

            <form
              onSubmit={handleAddSkill}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2.5"
            >
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className={labelClass}>Habilidad</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Ej. React, Excel, Liderazgo"
                    value={newSkillName}
                    onChange={(e) => setNewSkillName(e.target.value)}
                  />
                </div>
                <div>
                  <label className={labelClass}>Categoría (opcional)</label>
                  <input
                    type="text"
                    className={inputClass}
                    placeholder="Ej. Frontend, Herramientas"
                    value={newSkillCategory}
                    onChange={(e) => setNewSkillCategory(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <span className="font-semibold">Nivel:</span>
                  <input
                    type="range"
                    min={1}
                    max={5}
                    value={newSkillLevel}
                    onChange={(e) => setNewSkillLevel(Number(e.target.value))}
                    className="w-24 accent-blue-600"
                  />
                  <span className="font-bold text-slate-800">{newSkillLevel}/5</span>
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
                >
                  <PlusIcon size={14} /> Agregar
                </button>
              </div>
            </form>

            <div className="space-y-2">
              {data.skills.map((skill) => (
                <div
                  key={skill.id}
                  className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 bg-white"
                >
                  <input
                    type="text"
                    className="flex-1 min-w-0 text-sm font-medium text-slate-800 bg-transparent focus:outline-none"
                    value={skill.name}
                    onChange={(e) =>
                      onChangeData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((s) =>
                          s.id === skill.id ? { ...s, name: e.target.value } : s
                        ),
                      }))
                    }
                  />
                  <input
                    type="text"
                    placeholder="Categoría"
                    className="w-24 text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded px-2 py-1 focus:outline-none focus:border-blue-500"
                    value={skill.category}
                    onChange={(e) =>
                      onChangeData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((s) =>
                          s.id === skill.id ? { ...s, category: e.target.value } : s
                        ),
                      }))
                    }
                  />
                  <select
                    value={skill.level}
                    onChange={(e) =>
                      onChangeData((prev) => ({
                        ...prev,
                        skills: prev.skills.map((s) =>
                          s.id === skill.id ? { ...s, level: Number(e.target.value) } : s
                        ),
                      }))
                    }
                    className="text-xs border border-slate-200 rounded px-1.5 py-1 bg-white text-slate-700"
                    aria-label="Nivel"
                  >
                    <option value={1}>1/5</option>
                    <option value={2}>2/5</option>
                    <option value={3}>3/5</option>
                    <option value={4}>4/5</option>
                    <option value={5}>5/5</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onChangeData((prev) => ({
                        ...prev,
                        skills: prev.skills.filter((s) => s.id !== skill.id),
                      }))
                    }
                    className="p-1 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-500"
                    title="Eliminar"
                  >
                    <TrashIcon size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'extras' && (
          <div className="space-y-7">
            {/* Idiomas */}
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Idiomas</h3>
                <button
                  type="button"
                  onClick={addLanguage}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  <PlusIcon size={13} /> Idioma
                </button>
              </div>
              <div className="space-y-2">
                {data.languages.map((lang) => (
                  <div key={lang.id} className="flex gap-2 items-center">
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. Inglés"
                      value={lang.name}
                      onChange={(e) =>
                        onChangeData((prev) => ({
                          ...prev,
                          languages: prev.languages.map((l) =>
                            l.id === lang.id ? { ...l, name: e.target.value } : l
                          ),
                        }))
                      }
                    />
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Ej. B2 / Nativo"
                      value={lang.level}
                      onChange={(e) =>
                        onChangeData((prev) => ({
                          ...prev,
                          languages: prev.languages.map((l) =>
                            l.id === lang.id ? { ...l, level: e.target.value } : l
                          ),
                        }))
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onChangeData((prev) => ({
                          ...prev,
                          languages: prev.languages.filter((l) => l.id !== lang.id),
                        }))
                      }
                      className="p-2 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-500"
                    >
                      <TrashIcon size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* Proyectos */}
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Proyectos destacados</h3>
                <button
                  type="button"
                  onClick={addProject}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  <PlusIcon size={13} /> Proyecto
                </button>
              </div>
              <div className="space-y-3">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold text-slate-700">{proj.name || 'Nuevo proyecto'}</span>
                      <button
                        type="button"
                        onClick={() =>
                          onChangeData((prev) => ({
                            ...prev,
                            projects: prev.projects.filter((p) => p.id !== proj.id),
                          }))
                        }
                        className="p-1 rounded hover:bg-rose-100 text-rose-500"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Nombre del proyecto"
                        value={proj.name}
                        onChange={(e) =>
                          onChangeData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id ? { ...p, name: e.target.value } : p
                            ),
                          }))
                        }
                      />
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Rol (opcional)"
                        value={proj.role}
                        onChange={(e) =>
                          onChangeData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === proj.id ? { ...p, role: e.target.value } : p
                            ),
                          }))
                        }
                      />
                    </div>
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Enlace (github.com/...)"
                      value={proj.link}
                      onChange={(e) =>
                        onChangeData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id ? { ...p, link: e.target.value } : p
                          ),
                        }))
                      }
                    />
                    <textarea
                      rows={2}
                      className={inputClass}
                      placeholder="Descripción breve e impacto..."
                      value={proj.description}
                      onChange={(e) =>
                        onChangeData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id ? { ...p, description: e.target.value } : p
                          ),
                        }))
                      }
                    />
                    <input
                      type="text"
                      className={inputClass}
                      placeholder="Tecnologías (Ej. React, Node.js, SQL)"
                      value={proj.technologies}
                      onChange={(e) =>
                        onChangeData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === proj.id ? { ...p, technologies: e.target.value } : p
                          ),
                        }))
                      }
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Certificaciones */}
            <section className="space-y-3 pt-4 border-t border-slate-200">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-800">Certificaciones</h3>
                <button
                  type="button"
                  onClick={addCertification}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
                >
                  <PlusIcon size={13} /> Certificación
                </button>
              </div>
              <div className="space-y-2.5">
                {data.certifications.map((cert) => (
                  <div key={cert.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2">
                    <div className="flex gap-2 items-center">
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Nombre del certificado"
                        value={cert.name}
                        onChange={(e) =>
                          onChangeData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.map((c) =>
                              c.id === cert.id ? { ...c, name: e.target.value } : c
                            ),
                          }))
                        }
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onChangeData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.filter((c) => c.id !== cert.id),
                          }))
                        }
                        className="p-2 rounded hover:bg-rose-100 text-slate-400 hover:text-rose-500"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="text"
                        className={`${inputClass} col-span-2`}
                        placeholder="Entidad emisora"
                        value={cert.issuer}
                        onChange={(e) =>
                          onChangeData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.map((c) =>
                              c.id === cert.id ? { ...c, issuer: e.target.value } : c
                            ),
                          }))
                        }
                      />
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Año"
                        value={cert.date}
                        onChange={(e) =>
                          onChangeData((prev) => ({
                            ...prev,
                            certifications: prev.certifications.map((c) =>
                              c.id === cert.id ? { ...c, date: e.target.value } : c
                            ),
                          }))
                        }
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </div>
    </aside>
  );
};
