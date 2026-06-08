---
name: Heritage Excellence
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0eded'
  surface-container-high: '#eae7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#42474f'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#737780'
  outline-variant: '#c3c6d1'
  surface-tint: '#346097'
  primary: '#00264c'
  on-primary: '#ffffff'
  primary-container: '#003c71'
  on-primary-container: '#7fa8e3'
  inverse-primary: '#a5c8ff'
  secondary: '#755a24'
  on-secondary: '#ffffff'
  secondary-container: '#fdd896'
  on-secondary-container: '#785d27'
  tertiary: '#242627'
  on-tertiary: '#ffffff'
  tertiary-container: '#3a3c3c'
  on-tertiary-container: '#a5a6a6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d4e3ff'
  primary-fixed-dim: '#a5c8ff'
  on-primary-fixed: '#001c3a'
  on-primary-fixed-variant: '#16487d'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e5c281'
  on-secondary-fixed: '#271900'
  on-secondary-fixed-variant: '#5b430e'
  tertiary-fixed: '#e2e2e2'
  tertiary-fixed-dim: '#c6c6c7'
  on-tertiary-fixed: '#1a1c1c'
  on-tertiary-fixed-variant: '#454747'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 64px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 24px
    fontWeight: '500'
    lineHeight: '1.3'
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Work Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Work Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-sm:
    fontFamily: Work Sans
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
  section-padding: 120px
---

## Brand & Style

This design system embodies the concept of "Mondane Performance"—a fusion of Italian luxury heritage with contemporary engineering precision. The target audience is the discerning high-net-worth individual who values exclusivity, performance, and understated elegance.

The visual style is **Minimalist / Corporate Modern** with an editorial flair. It relies on generous whitespace (macro-spacing) to allow imagery to breathe, reflecting the spaciousness and comfort of a luxury vehicle. The interface should feel like a premium concierge service: silent, responsive, and sophisticated. Key characteristics include razor-sharp alignments, high-contrast typography, and a "light-leaked" photographic style that emphasizes metallic surfaces and leather textures.

## Colors

The palette is anchored in a traditional nautical navy, evoking stability and depth.

- **Primary (Deep Navy):** Used for navigation bars, primary CTAs, and authoritative headings. It represents the brand's core identity.
- **Secondary (Gold):** Used sparingly as an "investment" accent. Reserve this for icon details, subtle dividers, or active states that require a sense of value.
- **Neutral (Slate & Charcoal):** A scale of cool greys provides structure without the harshness of pure black, maintaining a soft, professional atmosphere.
- **Surface (Pure White):** The primary canvas. Use white backgrounds to maximize the "gallery" effect for vehicle photography.

## Typography

The typography strategy utilizes a "High-Contrast Pairing" to balance heritage with modernity. 

**Bodoni Moda** serves as the display typeface. Its high stroke contrast and vertical stress communicate high-fashion and editorial authority. It should be used for all major headlines and section titles.

**Work Sans** is the utilitarian counterpart. It is chosen for its exceptional legibility and neutral character, ensuring that functional information (specs, forms, technical data) remains clear and professional. 

Vertical rhythm is strictly maintained with a 4px baseline grid. Large headlines should use tighter tracking, while labels and captions should use expanded tracking to enhance the premium feel.

## Layout & Spacing

The layout follows a **Fixed Grid** philosophy on desktop to maintain an intentional, curated composition. 

- **Desktop (1440px+):** A 12-column grid with a 1280px max-width container. Section vertical padding is aggressive (120px+) to create a sense of "gallery space."
- **Tablet (768px - 1024px):** 8-column grid with 40px side margins. Elements often transition from side-by-side to stacked tiers.
- **Mobile (Up to 767px):** 4-column grid with 20px side margins. Typography scales down, and primary navigation collapses into a minimal overlay.

Use "Negative Space" as a design element. Elements should never feel crowded; if in doubt, increase the padding.

## Elevation & Depth

This design system avoids heavy drop shadows in favor of **Tonal Layers** and **Soft Ambient Occlusion**.

- **Level 0 (Base):** Pure White (#FFFFFF).
- **Level 1 (Cards/Containers):** Subtle off-white surfaces or extremely thin (0.5px) light grey borders (#E0E0E0).
- **Overlays/Modals:** Use a high-clarity backdrop blur (20px+) with a 10% Deep Navy tint to maintain brand presence even in focused states.
- **Shadows:** When necessary for floating elements (like the "Request Quote" card), use a "Whisper Shadow"—an ultra-diffused, 40px blur at 5% opacity, tinted with the primary navy color.

## Shapes

The shape language is **Soft (0.25rem)**. This subtle rounding provides a human touch and mimics the hand-finished edges of automotive interiors without losing the architectural precision of the grid.

- **Buttons:** Small corner radius (4px) to maintain a sharp, professional look.
- **Input Fields:** Strict 4px corners.
- **Cards:** May use 8px (rounded-lg) for a slightly softer container feel when showcasing consumer-facing lifestyle content.
- **Iconography:** Use "Stroke" based icons with a 1.5pt weight. Avoid filled icons unless they are active state indicators.

## Components

### Buttons
- **Primary:** Deep Navy background, White text, 4px radius. High-contrast hover state (slight lighten or Gold border).
- **Secondary:** Transparent background, Deep Navy 1px border.
- **Tertiary (Action):** Gold text, uppercase, with a 1px Gold underline that expands on hover.

### Input Fields
- Understated design. Use a bottom-border-only approach or a very light grey 4-sided stroke. 
- Focused state uses a 1px Deep Navy border.
- Labels are always `label-sm` (uppercase, tracked out) above the field.

### Cards
- Images should be the hero. 
- Use a "Glass" footer for car names or prices to overlay the imagery without obstructing the vehicle silhouette.

### Progress Indicators (Configurator)
- Use thin, Gold horizontal lines to indicate steps in the vehicle customization process.

### The Trident Brand Mark
- The logo must always have a "Safe Zone" equal to 200% of its width. It should never be crowded by text or UI elements.