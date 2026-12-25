import { createDefaultDocument, DEFAULT_DESIGN, EMPTY_CV_DATA } from '../data/defaultCV';
import type { CVDocument } from '../types';

const STORAGE_KEY = 'cv_studio_document_v1';

export function createId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function loadCVDocument(): CVDocument {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultDocument();
    const parsed = JSON.parse(raw) as Partial<CVDocument>;
    return normalizeDocument(parsed);
  } catch {
    return createDefaultDocument();
  }
}

export function saveCVDocument(doc: CVDocument): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(doc));
  } catch (err) {
    console.warn('No se pudo guardar en localStorage:', err);
  }
}

export function normalizeDocument(parsed: Partial<CVDocument>): CVDocument {
  const data = parsed.data ?? EMPTY_CV_DATA;
  const design = parsed.design ?? DEFAULT_DESIGN;

  return {
    data: {
      personalInfo: {
        ...EMPTY_CV_DATA.personalInfo,
        ...(data.personalInfo ?? {}),
      },
      summary: typeof data.summary === 'string' ? data.summary : '',
      experience: Array.isArray(data.experience) ? data.experience : [],
      education: Array.isArray(data.education) ? data.education : [],
      skills: Array.isArray(data.skills) ? data.skills : [],
      languages: Array.isArray(data.languages) ? data.languages : [],
      projects: Array.isArray(data.projects) ? data.projects : [],
      certifications: Array.isArray(data.certifications) ? data.certifications : [],
      sectionVisibility: {
        ...EMPTY_CV_DATA.sectionVisibility,
        ...(data.sectionVisibility ?? {}),
      },
    },
    design: {
      ...DEFAULT_DESIGN,
      ...design,
    },
    updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
  };
}

export function exportCVToJson(doc: CVDocument): void {
  const slug = (doc.data.personalInfo.fullName || 'mi-cv')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const blob = new Blob([JSON.stringify(doc, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${slug || 'mi-cv'}.cv.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export async function importCVFromJson(file: File): Promise<CVDocument> {
  const text = await file.text();
  const parsed = JSON.parse(text) as Partial<CVDocument>;
  if (!parsed || typeof parsed !== 'object' || !parsed.data) {
    throw new Error('El archivo no tiene el formato válido de una plantilla de CV.');
  }
  return normalizeDocument({
    ...parsed,
    updatedAt: new Date().toISOString(),
  });
}

export function formatUrlForDisplay(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '');
}

export function toHref(url: string): string {
  if (!url) return '#';
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}
