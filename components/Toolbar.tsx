import React, { useRef } from 'react';
import {
  CheckIcon,
  DownloadIcon,
  EditIcon,
  EyeIcon,
  FileTextIcon,
  PrinterIcon,
  RotateCcwIcon,
  TrashIcon,
  UploadIcon,
} from './Icons';

interface ToolbarProps {
  mobileView: 'editor' | 'preview';
  setMobileView: (view: 'editor' | 'preview') => void;
  onExportPdf: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onLoadSample: () => void;
  onClearAll: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  mobileView,
  setMobileView,
  onExportPdf,
  onExportJson,
  onImportJson,
  onLoadSample,
  onClearAll,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="no-print h-14 shrink-0 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-3 z-20">
      {/* Marca */}
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0">
          <FileTextIcon size={18} />
        </div>
        <div className="min-w-0">
          <h1 className="text-sm font-bold text-slate-900 leading-tight truncate">CV Studio</h1>
          <p className="text-[11px] text-slate-500 hidden sm:flex items-center gap-1">
            <CheckIcon size={11} className="text-emerald-600" />
            Guardado automático local
          </p>
        </div>
      </div>

      {/* Cambio de vista en pantallas pequeñas */}
      <div className="flex lg:hidden rounded-lg bg-slate-100 p-0.5 border border-slate-200">
        <button
          type="button"
          onClick={() => setMobileView('editor')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
            mobileView === 'editor' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
          }`}
        >
          <EditIcon size={13} /> Editor
        </button>
        <button
          type="button"
          onClick={() => setMobileView('preview')}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
            mobileView === 'preview' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600'
          }`}
        >
          <EyeIcon size={13} /> Vista
        </button>
      </div>

      {/* Acciones */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={onLoadSample}
          className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          title="Restaurar datos de ejemplo"
        >
          <RotateCcwIcon size={14} />
          <span>Ejemplo</span>
        </button>

        <button
          type="button"
          onClick={onClearAll}
          className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors"
          title="Vaciar todos los campos"
        >
          <TrashIcon size={14} />
          <span>Limpiar</span>
        </button>

        <div className="hidden md:block h-5 w-px bg-slate-200 mx-0.5" />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          title="Importar respaldo JSON"
        >
          <UploadIcon size={14} />
          <span className="hidden sm:inline">Importar</span>
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) onImportJson(file);
            e.target.value = '';
          }}
        />

        <button
          type="button"
          onClick={onExportJson}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
          title="Guardar respaldo JSON"
        >
          <DownloadIcon size={14} />
          <span className="hidden sm:inline">JSON</span>
        </button>

        <button
          type="button"
          onClick={onExportPdf}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
          title="Imprimir o guardar como PDF"
        >
          <PrinterIcon size={14} />
          <span>Exportar PDF</span>
        </button>
      </div>
    </header>
  );
};
