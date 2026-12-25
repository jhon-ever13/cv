import React, { useCallback, useEffect, useState } from 'react';
import { CVPreview } from './components/CVPreview';
import { EditorPanel } from './components/EditorPanel';
import { Toolbar } from './components/Toolbar';
import { EMPTY_CV_DATA, SAMPLE_CV_DATA } from './data/defaultCV';
import type { CVData, CVDesignConfig, CVDocument } from './types';
import {
  exportCVToJson,
  importCVFromJson,
  loadCVDocument,
  saveCVDocument,
} from './utils/storage';

const App: React.FC = () => {
  const [doc, setDoc] = useState<CVDocument>(() => loadCVDocument());
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Guardado automático en localStorage
  useEffect(() => {
    saveCVDocument(doc);
  }, [doc]);

  // Sincronizar título del documento para que al exportar PDF salga con el nombre del usuario
  useEffect(() => {
    const name = doc.data.personalInfo.fullName.trim();
    document.title = name ? `CV - ${name}` : 'CV Studio · Plantillas de Currículum Vitae';
  }, [doc.data.personalInfo.fullName]);

  const handleChangeData = useCallback((updater: (prev: CVData) => CVData) => {
    setDoc((prev) => ({
      ...prev,
      data: updater(prev.data),
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const handleChangeDesign = useCallback((next: Partial<CVDesignConfig>) => {
    setDoc((prev) => ({
      ...prev,
      design: { ...prev.design, ...next },
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const handleExportPdf = useCallback(() => {
    window.print();
  }, []);

  const handleExportJson = useCallback(() => {
    exportCVToJson(doc);
    showToast('Respaldo JSON descargado.');
  }, [doc, showToast]);

  const handleImportJson = useCallback(
    async (file: File) => {
      try {
        const imported = await importCVFromJson(file);
        setDoc(imported);
        showToast('Datos del CV importados correctamente.');
      } catch (err) {
        const message = err instanceof Error ? err.message : 'No se pudo leer el archivo JSON.';
        showToast(message);
      }
    },
    [showToast]
  );

  const handleLoadSample = useCallback(() => {
    if (!window.confirm('¿Cargar los datos de ejemplo? Se reemplazarán los textos actuales.')) return;
    setDoc((prev) => ({
      ...prev,
      data: structuredClone(SAMPLE_CV_DATA),
      updatedAt: new Date().toISOString(),
    }));
    showToast('Datos de ejemplo restaurados.');
  }, [showToast]);

  const handleClearAll = useCallback(() => {
    if (!window.confirm('¿Vaciar todos los campos del currículum?')) return;
    setDoc((prev) => ({
      ...prev,
      data: structuredClone(EMPTY_CV_DATA),
      updatedAt: new Date().toISOString(),
    }));
    showToast('Formulario limpiado.');
  }, [showToast]);

  return (
    <div className="print-root h-screen flex flex-col bg-slate-100 overflow-hidden">
      <Toolbar
        mobileView={mobileView}
        setMobileView={setMobileView}
        onExportPdf={handleExportPdf}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onLoadSample={handleLoadSample}
        onClearAll={handleClearAll}
      />

      <div className="print-root flex-1 flex min-h-0 overflow-hidden">
        <div className={`${mobileView === 'editor' ? 'flex' : 'hidden'} lg:flex w-full lg:w-auto min-h-0`}>
          <EditorPanel
            data={doc.data}
            design={doc.design}
            onChangeData={handleChangeData}
            onChangeDesign={handleChangeDesign}
          />
        </div>

        <div className={`${mobileView === 'preview' ? 'flex' : 'hidden'} lg:flex flex-1 min-w-0 min-h-0 print-root`}>
          <CVPreview data={doc.data} design={doc.design} />
        </div>
      </div>

      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-medium px-4 py-2.5 rounded-lg shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
};

export default App;
