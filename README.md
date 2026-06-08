# Maserati Grecale 2026

Landing page de lujo para Maserati Grecale, migrada desde un export de Stitch hacia una arquitectura modular con Astro.

## Arquitectura

```
design/tokens.json          → Design tokens (fuente de verdad)
src/content/site.json       → Contenido desacoplado
src/lib/                    → Dominio (repository, validators, services)
src/components/             → UI en capas (atoms → organisms)
src/islands/                → Interactividad React (form, carrusel, menú)
src/pages/api/lead.ts       → Endpoint de captura de leads
```

## Principios aplicados

- **SRP**: cada componente tiene una responsabilidad única.
- **OCP**: nuevos modelos o testimonios se agregan en `site.json` sin tocar componentes.
- **DIP**: componentes dependen de `IContentRepository` e `ILeadSubmissionService`.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:4321](http://localhost:4321).

## Build

```bash
npm run build
npm run preview
```

## Próximos pasos

- Conectar `/api/lead` a CRM (HubSpot, Salesforce, etc.)
- Imágenes locales en `public/images/` (logo SVG; fotos en resolución completa)
- Añadir tests para validadores y API
