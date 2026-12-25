# CV Studio · Generador de Plantillas de Currículum Vitae

Aplicación web 100% local (sin necesidad de API keys ni backend) para crear, personalizar y exportar currículums profesionales en PDF.

## Características

- **4 plantillas listas para usar**:
  - **Moderno**: diseño de 2 columnas con barra lateral de color, barras de nivel y línea temporal.
  - **Clásico ATS**: diseño editorial de 1 columna optimizado para lectura rápida y filtros ATS.
  - **Ejecutivo**: cabecera oscura destacada con resumen ejecutivo y cuadrícula balanceada.
  - **Minimalista**: diseño limpio con cuadrícula suiza y jerarquía tipográfica clara.
- **Personalización en vivo**: paleta de colores + color personalizado, 3 tipografías (`Inter`, `Plus Jakarta Sans`, `Merriweather`), 3 tamaños de letra, formato **A4** o **Carta**, y visibilidad por sección.
- **Editor completo**: datos personales con foto opcional, perfil profesional, experiencia con logros y reordenamiento, educación, habilidades con categorías y nivel, idiomas, proyectos y certificaciones.
- **Guardado automático y respaldo**: persiste los cambios en `localStorage` y permite **exportar/importar en JSON**.
- **Exportación a PDF nítida**: estilos `@media print` optimizados para generar PDFs con texto vectorial seleccionable y colores exactos.

## Ejecutar en local

**Requisitos:** Node.js 18+

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Compilar para producción

```bash
npm run build
npm run preview
```
