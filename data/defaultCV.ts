import type { CVData, CVDesignConfig, CVDocument } from '../types';

export const ACCENT_COLORS = [
  { name: 'Índigo', value: '#2563eb' },
  { name: 'Pizarra', value: '#1e293b' },
  { name: 'Esmeralda', value: '#059669' },
  { name: 'Petróleo', value: '#0f766e' },
  { name: 'Borgoña', value: '#9f1239' },
  { name: 'Terracota', value: '#c2410c' },
  { name: 'Violeta', value: '#6d28d9' },
] as const;

export const DEFAULT_DESIGN: CVDesignConfig = {
  template: 'modern',
  accentColor: '#2563eb',
  fontFamily: 'inter',
  fontSize: 'md',
  paperSize: 'a4',
};

export const SAMPLE_CV_DATA: CVData = {
  personalInfo: {
    fullName: 'Valeria Mendoza Ríos',
    jobTitle: 'Ingeniera de Software Full-Stack',
    email: 'valeria.mendoza@correo.com',
    phone: '+57 310 555 0194',
    location: 'Bogotá, Colombia',
    website: 'valeriamendoza.dev',
    linkedin: 'linkedin.com/in/valeriamendoza',
    github: 'github.com/valeriamendoza',
    photoUrl: '',
  },
  summary:
    'Ingeniera de software con más de 5 años de experiencia diseñando y desarrollando aplicaciones web escalables con React, TypeScript y Node.js. Enfocada en arquitectura limpia, rendimiento y experiencia de usuario, con historial comprobado liderando entregas técnicas de alto impacto en equipos ágiles multidisciplinarios.',
  experience: [
    {
      id: 'exp-1',
      role: 'Desarrolladora Full-Stack Senior',
      company: 'NubeTech Soluciones',
      location: 'Bogotá · Remoto',
      startDate: 'Mar 2023',
      endDate: 'Actualidad',
      current: true,
      highlights: [
        'Lideré la migración del panel principal a React 19 y TypeScript, reduciendo el tiempo de carga inicial en un 42%.',
        'Diseñé e implementé un sistema de componentes reutilizables adoptado por 4 equipos de producto.',
        'Optimicé consultas SQL críticas en PostgreSQL disminuyendo la latencia promedio de API de 620 ms a 140 ms.',
      ],
    },
    {
      id: 'exp-2',
      role: 'Desarrolladora Frontend',
      company: 'FinanzApp Digital',
      location: 'Medellín · Híbrido',
      startDate: 'Ene 2021',
      endDate: 'Feb 2023',
      current: false,
      highlights: [
        'Construí el flujo de registro y verificación digital utilizado por más de 85.000 usuarios activos mensuales.',
        'Implementé pruebas automatizadas con Vitest y Playwright, elevando la cobertura crítica del 35% al 84%.',
        'Colaboré con diseño UX para mejorar la accesibilidad (WCAG 2.1 AA) en toda la plataforma.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Ingeniería de Sistemas y Computación',
      institution: 'Universidad Nacional de Colombia',
      location: 'Bogotá, Colombia',
      startDate: '2016',
      endDate: '2020',
      details: 'Énfasis en ingeniería de software y arquitectura de sistemas distribuidos.',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript', category: 'Lenguajes', level: 5 },
    { id: 'sk-2', name: 'React / Next.js', category: 'Frontend', level: 5 },
    { id: 'sk-3', name: 'Node.js / Express', category: 'Backend', level: 4 },
    { id: 'sk-4', name: 'PostgreSQL', category: 'Bases de datos', level: 4 },
    { id: 'sk-5', name: 'Tailwind CSS', category: 'Frontend', level: 5 },
    { id: 'sk-6', name: 'Docker & CI/CD', category: 'DevOps', level: 4 },
    { id: 'sk-7', name: 'Arquitectura REST / GraphQL', category: 'Backend', level: 4 },
    { id: 'sk-8', name: 'Liderazgo Técnico', category: 'Blandas', level: 4 },
  ],
  languages: [
    { id: 'lang-1', name: 'Español', level: 'Nativo' },
    { id: 'lang-2', name: 'Inglés', level: 'C1 Avanzado' },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'PulseMetrics Dashboard',
      role: 'Creadora y mantenedora',
      link: 'github.com/valeriamendoza/pulsemetrics',
      description:
        'Plataforma open-source de monitoreo de rendimiento web en tiempo real con alertas configurables y exportación de reportes.',
      technologies: 'React, TypeScript, Tailwind CSS, Node.js',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Developer – Associate',
      issuer: 'Amazon Web Services',
      date: '2024',
    },
    {
      id: 'cert-2',
      name: 'Professional Scrum Developer I',
      issuer: 'Scrum.org',
      date: '2022',
    },
  ],
  sectionVisibility: {
    photo: false,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    languages: true,
    projects: true,
    certifications: true,
  },
};

export const EMPTY_CV_DATA: CVData = {
  personalInfo: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    linkedin: '',
    github: '',
    photoUrl: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  languages: [],
  projects: [],
  certifications: [],
  sectionVisibility: {
    photo: false,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    languages: true,
    projects: true,
    certifications: true,
  },
};

export const createDefaultDocument = (): CVDocument => ({
  data: structuredClone(SAMPLE_CV_DATA),
  design: { ...DEFAULT_DESIGN },
  updatedAt: new Date().toISOString(),
});
