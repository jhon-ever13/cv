import React from 'react';
import { ACCENT_COLORS } from '../data/defaultCV';
import type {
  CVDesignConfig,
  FontFamilyId,
  FontSizeId,
  PaperSizeId,
  SectionVisibility,
  TemplateId,
} from '../types';
import { CheckIcon } from './Icons';

interface DesignPanelProps {
  design: CVDesignConfig;
  visibility: SectionVisibility;
  onChangeDesign: (next: Partial<CVDesignConfig>) => void;
  onChangeVisibility: (key: keyof SectionVisibility, value: boolean) => void;
}

const TEMPLATES: { id: TemplateId; name: string; subtitle: string }[] = [
  { id: 'modern', name: 'Moderno', subtitle: '2 columnas con barra lateral' },
  { id: 'classic', name: 'Clásico ATS', subtitle: '1 columna editorial limpia' },
  { id: 'executive', name: 'Ejecutivo', subtitle: 'Cabecera oscura de impacto' },
  { id: 'minimal', name: 'Minimalista', subtitle: 'Cuadrícula suiza ligera' },
];

const FONTS: { id: FontFamilyId; label: string; sample: string }[] = [
  { id: 'inter', label: 'Inter', sample: 'Moderna Sans' },
  { id: 'jakarta', label: 'Plus Jakarta', sample: 'Geométrica' },
  { id: 'merriweather', label: 'Merriweather', sample: 'Editorial Serif' },
];

const SIZES: { id: FontSizeId; label: string }[] = [
  { id: 'sm', label: 'Compacto' },
  { id: 'md', label: 'Normal' },
  { id: 'lg', label: 'Amplio' },
];

const PAPERS: { id: PaperSizeId; label: string; desc: string }[] = [
  { id: 'a4', label: 'A4', desc: 'Estándar internacional' },
  { id: 'letter', label: 'Carta', desc: 'LATAM / EE.UU.' },
];

const VISIBILITY_ITEMS: { key: keyof SectionVisibility; label: string }[] = [
  { key: 'photo', label: 'Foto de perfil / Iniciales' },
  { key: 'summary', label: 'Perfil profesional' },
  { key: 'experience', label: 'Experiencia laboral' },
  { key: 'education', label: 'Educación' },
  { key: 'skills', label: 'Habilidades' },
  { key: 'projects', label: 'Proyectos' },
  { key: 'languages', label: 'Idiomas' },
  { key: 'certifications', label: 'Certificaciones' },
];

const TemplateMiniPreview: React.FC<{ id: TemplateId; accent: string }> = ({ id, accent }) => {
  if (id === 'modern') {
    return (
      <div className="w-full h-16 rounded border border-slate-200 bg-white overflow-hidden flex">
        <div className="w-1/3 h-full p-1.5 space-y-1" style={{ backgroundColor: accent }}>
          <div className="w-4 h-4 rounded-full bg-white/40 mx-auto" />
          <div className="h-1 bg-white/60 rounded w-4/5" />
          <div className="h-1 bg-white/40 rounded w-3/5" />
        </div>
        <div className="flex-1 p-1.5 space-y-1">
          <div className="h-2 bg-slate-800 rounded w-3/4" />
          <div className="h-1 rounded w-1/2" style={{ backgroundColor: accent }} />
          <div className="h-1 bg-slate-200 rounded w-full mt-2" />
          <div className="h-1 bg-slate-200 rounded w-5/6" />
        </div>
      </div>
    );
  }
  if (id === 'classic') {
    return (
      <div className="w-full h-16 rounded border border-slate-200 bg-white overflow-hidden p-2 space-y-1.5">
        <div className="flex flex-col items-center gap-0.5 pb-1 border-b" style={{ borderColor: accent }}>
          <div className="h-1.5 bg-slate-800 rounded w-1/2" />
          <div className="h-1 bg-slate-300 rounded w-2/3" />
        </div>
        <div className="h-1 rounded w-1/3" style={{ backgroundColor: accent }} />
        <div className="h-1 bg-slate-200 rounded w-full" />
        <div className="h-1 bg-slate-200 rounded w-4/5" />
      </div>
    );
  }
  if (id === 'executive') {
    return (
      <div className="w-full h-16 rounded border border-slate-200 bg-white overflow-hidden flex flex-col">
        <div className="h-6 bg-slate-900 px-2 py-1 border-b-2 space-y-0.5" style={{ borderColor: accent }}>
          <div className="h-1.5 bg-white rounded w-1/2" />
          <div className="h-1 bg-slate-400 rounded w-1/3" />
        </div>
        <div className="p-1.5 grid grid-cols-2 gap-1.5 flex-1">
          <div className="space-y-1">
            <div className="h-1 rounded w-2/3" style={{ backgroundColor: accent }} />
            <div className="h-1 bg-slate-200 rounded w-full" />
            <div className="h-1 bg-slate-200 rounded w-4/5" />
          </div>
          <div className="space-y-1">
            <div className="h-1 bg-slate-300 rounded w-1/2" />
            <div className="flex gap-0.5 flex-wrap">
              <div className="h-1.5 w-3 rounded bg-slate-200" />
              <div className="h-1.5 w-4 rounded bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="w-full h-16 rounded border border-slate-200 bg-white overflow-hidden p-2 space-y-1.5">
      <div className="h-1.5 bg-slate-900 rounded w-1/2" />
      <div className="border-t border-slate-100 pt-1.5 grid grid-cols-4 gap-1.5">
        <div className="h-1 rounded" style={{ backgroundColor: accent }} />
        <div className="col-span-3 space-y-1">
          <div className="h-1 bg-slate-300 rounded w-full" />
          <div className="h-1 bg-slate-200 rounded w-4/5" />
        </div>
      </div>
    </div>
  );
};

export const DesignPanel: React.FC<DesignPanelProps> = ({
  design,
  visibility,
  onChangeDesign,
  onChangeVisibility,
}) => {
  return (
    <div className="space-y-6">
      {/* Selección de plantilla */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Plantilla</h3>
        <div className="grid grid-cols-2 gap-3">
          {TEMPLATES.map((tpl) => {
            const active = design.template === tpl.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => onChangeDesign({ template: tpl.id })}
                className={`text-left p-2.5 rounded-xl border transition-all ${
                  active
                    ? 'border-blue-600 bg-blue-50/50 ring-2 ring-blue-600/20'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <TemplateMiniPreview id={tpl.id} accent={design.accentColor} />
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">{tpl.name}</span>
                  {active && (
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <CheckIcon size={10} />
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{tpl.subtitle}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Color principal */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Color de acento</h3>
        <div className="flex flex-wrap items-center gap-2.5">
          {ACCENT_COLORS.map((color) => {
            const selected = design.accentColor.toLowerCase() === color.value.toLowerCase();
            return (
              <button
                key={color.value}
                type="button"
                onClick={() => onChangeDesign({ accentColor: color.value })}
                title={color.name}
                aria-label={`Color ${color.name}`}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform hover:scale-110 ${
                  selected ? 'ring-2 ring-offset-2 ring-slate-800 scale-105' : ''
                }`}
                style={{ backgroundColor: color.value }}
              >
                {selected && <CheckIcon size={14} className="text-white" />}
              </button>
            );
          })}

          <label
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer text-xs font-medium text-slate-600"
            title="Elegir color personalizado"
          >
            <input
              type="color"
              value={design.accentColor}
              onChange={(e) => onChangeDesign({ accentColor: e.target.value })}
              className="w-4 h-4 rounded border-0 bg-transparent cursor-pointer p-0"
            />
            <span>Personalizado</span>
          </label>
        </div>
      </section>

      {/* Tipografía */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Tipografía</h3>
        <div className="grid grid-cols-3 gap-2">
          {FONTS.map((font) => {
            const active = design.fontFamily === font.id;
            return (
              <button
                key={font.id}
                type="button"
                onClick={() => onChangeDesign({ fontFamily: font.id })}
                className={`p-2.5 rounded-lg border text-left transition-colors ${
                  active
                    ? 'border-blue-600 bg-blue-50/60 text-blue-900'
                    : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                }`}
              >
                <div className="text-xs font-bold">{font.label}</div>
                <div className="text-[11px] text-slate-500">{font.sample}</div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Tamaño de texto y hoja */}
      <div className="grid grid-cols-2 gap-4">
        <section className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Tamaño de letra</h3>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {SIZES.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onChangeDesign({ fontSize: s.id })}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  design.fontSize === s.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Formato de hoja</h3>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
            {PAPERS.map((p) => (
              <button
                key={p.id}
                type="button"
                title={p.desc}
                onClick={() => onChangeDesign({ paperSize: p.id })}
                className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  design.paperSize === p.id
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Visibilidad de secciones */}
      <section className="space-y-2.5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">Secciones visibles</h3>
        <div className="grid grid-cols-2 gap-2">
          {VISIBILITY_ITEMS.map(({ key, label }) => (
            <label
              key={key}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 cursor-pointer text-xs text-slate-700"
            >
              <span className="font-medium">{label}</span>
              <input
                type="checkbox"
                checked={visibility[key]}
                onChange={(e) => onChangeVisibility(key, e.target.checked)}
                className="w-4 h-4 rounded accent-blue-600 cursor-pointer"
              />
            </label>
          ))}
        </div>
      </section>
    </div>
  );
};
