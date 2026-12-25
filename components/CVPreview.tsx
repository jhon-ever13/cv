import React, { useState } from 'react';
import type { CVData, CVDesignConfig } from '../types';
import { ZoomInIcon, ZoomOutIcon } from './Icons';
import { ClassicTemplate } from './templates/ClassicTemplate';
import { ExecutiveTemplate } from './templates/ExecutiveTemplate';
import { MinimalTemplate } from './templates/MinimalTemplate';
import { ModernTemplate } from './templates/ModernTemplate';

interface CVPreviewProps {
  data: CVData;
  design: CVDesignConfig;
}

const FONT_CLASS_MAP: Record<CVDesignConfig['fontFamily'], string> = {
  inter: 'cv-font-inter',
  merriweather: 'cv-font-merriweather',
  jakarta: 'cv-font-jakarta',
};

const SIZE_CLASS_MAP: Record<CVDesignConfig['fontSize'], string> = {
  sm: 'cv-size-sm',
  md: 'cv-size-md',
  lg: 'cv-size-lg',
};

export const CVPreview: React.FC<CVPreviewProps> = ({ data, design }) => {
  const [zoom, setZoom] = useState<number>(0.78);

  const zoomOut = () => setZoom((z) => Math.max(0.45, Number((z - 0.1).toFixed(2))));
  const zoomIn = () => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))));
  const resetZoom = () => setZoom(0.78);

  const paperClass = design.paperSize === 'a4' ? 'cv-paper-a4' : 'cv-paper-letter';
  const paperWidthMm = design.paperSize === 'a4' ? 210 : 215.9;
  const paperHeightMm = design.paperSize === 'a4' ? 297 : 279.4;

  const renderTemplate = () => {
    switch (design.template) {
      case 'classic':
        return <ClassicTemplate data={data} design={design} />;
      case 'executive':
        return <ExecutiveTemplate data={data} design={design} />;
      case 'minimal':
        return <MinimalTemplate data={data} design={design} />;
      case 'modern':
      default:
        return <ModernTemplate data={data} design={design} />;
    }
  };

  return (
    <div className="print-root relative flex-1 flex flex-col bg-slate-200/80 overflow-hidden">
      {/* Configurar tamaño de hoja exacto para @media print */}
      <style>{`@media print { @page { size: ${design.paperSize === 'a4' ? 'A4' : 'letter'}; margin: 0; } }`}</style>

      {/* Barra flotante de zoom */}
      <div className="no-print flex items-center justify-between px-4 py-2 bg-white/80 backdrop-blur-sm border-b border-slate-200/80 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Vista previa en vivo
          </span>
          <span className="text-slate-400">·</span>
          <span>{design.paperSize === 'a4' ? 'A4 (210 × 297 mm)' : 'Carta (216 × 279 mm)'}</span>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={zoomOut}
            className="p-1.5 rounded-md hover:bg-slate-200/70 text-slate-600 transition-colors"
            title="Reducir zoom"
            aria-label="Reducir zoom"
          >
            <ZoomOutIcon size={15} />
          </button>
          <button
            type="button"
            onClick={resetZoom}
            className="px-2 py-1 rounded-md hover:bg-slate-200/70 font-semibold text-slate-700 min-w-[48px] text-center transition-colors"
            title="Restablecer zoom"
          >
            {Math.round(zoom * 100)}%
          </button>
          <button
            type="button"
            onClick={zoomIn}
            className="p-1.5 rounded-md hover:bg-slate-200/70 text-slate-600 transition-colors"
            title="Aumentar zoom"
            aria-label="Aumentar zoom"
          >
            <ZoomInIcon size={15} />
          </button>
        </div>
      </div>

      {/* Área desplazable con la hoja */}
      <div className="print-root flex-1 overflow-auto editor-scroll p-6 sm:p-8 flex justify-center items-start">
        <div
          className="print-zoom-wrapper origin-top transition-transform duration-150"
          style={{
            width: `${paperWidthMm * zoom}mm`,
            minHeight: `${paperHeightMm * zoom}mm`,
          }}
        >
          <div
            className={`cv-sheet ${paperClass} ${FONT_CLASS_MAP[design.fontFamily]} ${SIZE_CLASS_MAP[design.fontSize]} bg-white shadow-2xl ring-1 ring-slate-900/10 rounded-[2px] overflow-hidden origin-top-left`}
            style={{
              transform: `scale(${zoom})`,
            }}
          >
            {renderTemplate()}
          </div>
        </div>
      </div>
    </div>
  );
};
